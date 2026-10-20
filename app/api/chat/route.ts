import { requestSchema } from '../../lib/chat/contracts'
import { chatConfig } from '../../lib/chat/config'
import { replyToChat } from '../../lib/chat/orchestrator'
import { ChatHttpError, jsonResponse, readLimitedJson, sameOrigin } from '../../lib/chat/http'
import { rateLimit } from '../../lib/chat/rate-limit'

export const runtime = 'nodejs'
export const maxDuration = 30
let activeRequests = 0

export function GET() {
  return jsonResponse({ mode: chatConfig().live ? 'live' : 'limited' })
}

export async function POST(request: Request) {
  let active = false
  try {
    sameOrigin(request)
    if (!await rateLimit(request)) return jsonResponse({ error: 'RATE_LIMITED' }, 429)
    if (activeRequests >= 8) return jsonResponse({ error: 'BUSY' }, 503)
    activeRequests++; active = true
    const input = requestSchema.safeParse(await readLimitedJson(request))
    if (!input.success) return jsonResponse({ error: 'INVALID_REQUEST' }, 400)
    return jsonResponse(await replyToChat(input.data, { signal: request.signal }))
  } catch (error) {
    if (error instanceof ChatHttpError) return jsonResponse({ error: error.message }, error.status)
    if (error instanceof Error && error.message === 'CONVERSATION_EXPIRED') return jsonResponse({ error: 'CONVERSATION_EXPIRED' }, 409)
    // No transcripts, provider payloads, keys or raw exception messages in logs.
    return jsonResponse({ error: 'TEMPORARILY_UNAVAILABLE' }, 503)
  } finally { if (active) activeRequests-- }
}
