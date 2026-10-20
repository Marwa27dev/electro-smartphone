import { createHash } from 'node:crypto'
import { chatConfig } from './config'

const buckets = new Map<string, { count: number; reset: number }>()
const windowMs = 60_000
const script = `local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n`

function memoryCount(key: string, ttl: number, now: number) {
  if (buckets.size >= 2000) for (const [id, entry] of buckets) if (entry.reset <= now) buckets.delete(id)
  if (buckets.size >= 2000 && !buckets.has(key)) return Infinity
  const entry = buckets.get(key)
  if (!entry || entry.reset <= now) { buckets.set(key, { count: 1, reset: now + ttl }); return 1 }
  entry.count++
  return entry.count
}

export async function rateLimit(request: Request, scope = 'chat') {
  // Forwarded headers are trusted only behind a configured proxy that overwrites
  // them. Otherwise use a shared anonymous bucket rather than a spoofable IP.
  const ip = process.env.VERCEL ? request.headers.get('x-vercel-forwarded-for')
    : process.env.CHAT_TRUST_PROXY === 'true' ? request.headers.get('x-forwarded-for') : 'anonymous'
  const identity = createHash('sha256').update((ip || 'anonymous').split(',')[0].trim().slice(0, 100)).digest('hex').slice(0, 24)
  const now = Date.now()
  const keys = [
    { key: `chat:${scope}:${identity}:${Math.floor(now / windowMs)}`, ttl: 60, max: scope === 'handoff' ? 20 : 12 },
    { key: `chat:daily:${identity}:${Math.floor(now / 86_400_000)}`, ttl: 86400, max: 150 },
    { key: `chat:global:${Math.floor(now / 86_400_000)}`, ttl: 86400, max: 1000 },
  ]
  const config = chatConfig()
  if (config.redisUrl && config.redisToken) {
    const url = new URL(config.redisUrl)
    if (url.protocol !== 'https:' || url.username || url.password) throw new Error('RATE_LIMIT_UNAVAILABLE')
    for (const item of keys) {
      const response = await fetch(url, { method: 'POST', signal: AbortSignal.timeout(2500), cache: 'no-store',
        headers: { Authorization: `Bearer ${config.redisToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(['EVAL', script, '1', item.key, String(item.ttl)]) })
      if (!response.ok) throw new Error('RATE_LIMIT_UNAVAILABLE')
      const body = await response.json() as { result?: unknown; error?: unknown }
      if (typeof body.result !== 'number' || body.error) throw new Error('RATE_LIMIT_UNAVAILABLE')
      if (body.result > item.max) return false
    }
    return true
  }
  return keys.every(item => memoryCount(item.key, item.ttl * 1000, now) <= item.max)
}
