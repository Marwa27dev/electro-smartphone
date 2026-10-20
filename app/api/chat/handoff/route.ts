import { z } from 'zod'
import { languages } from '../../../lib/chat/contracts'
import { contactAction } from '../../../lib/chat/handoff'
import { ChatHttpError, jsonResponse, readLimitedJson, sameOrigin } from '../../../lib/chat/http'
import { rateLimit } from '../../../lib/chat/rate-limit'

export const runtime = 'nodejs'
const inputSchema = z.object({ message: z.string().trim().min(1).max(2400), language: z.enum(languages) }).strict()
export async function POST(request: Request) {
  try {
    sameOrigin(request)
    if (!await rateLimit(request, 'handoff')) return jsonResponse({ error: 'RATE_LIMITED' }, 429)
    const input = inputSchema.safeParse(await readLimitedJson(request, 12_000))
    if (!input.success) return jsonResponse({ error: 'INVALID_REQUEST' }, 400)
    return jsonResponse(contactAction(input.data.message, input.data.language))
  } catch (error) {
    return jsonResponse({ error: error instanceof ChatHttpError ? error.message : 'TEMPORARILY_UNAVAILABLE' }, error instanceof ChatHttpError ? error.status : 503)
  }
}
