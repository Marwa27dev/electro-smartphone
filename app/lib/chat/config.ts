import { createHash, randomBytes } from 'node:crypto'

const runtimeState = globalThis as typeof globalThis & { electroChatDevelopmentSecret?: string }
const developmentSecret = runtimeState.electroChatDevelopmentSecret ||= randomBytes(32).toString('hex')
export function chatConfig(env: NodeJS.ProcessEnv = process.env) {
  const production = env.NODE_ENV === 'production'
  const sharedLimit = !!(env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN)
  const limitConfigured = !production || sharedLimit || env.CHAT_RATE_LIMIT_MODE === 'single-instance'
  const secretConfigured = !!env.CHAT_SESSION_SECRET && env.CHAT_SESSION_SECRET.length >= 32
  return {
    apiKey: env.OPENAI_API_KEY?.trim() || '',
    model: env.CHAT_MODEL?.trim() || 'gpt-4.1-mini',
    live: !!env.OPENAI_API_KEY?.trim() && (!production || secretConfigured) && limitConfigured,
    sessionKey: createHash('sha256').update(secretConfigured ? env.CHAT_SESSION_SECRET! : developmentSecret).digest(),
    redisUrl: env.UPSTASH_REDIS_REST_URL || '', redisToken: env.UPSTASH_REDIS_REST_TOKEN || '',
  }
}
