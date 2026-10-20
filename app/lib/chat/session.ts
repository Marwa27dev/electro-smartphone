import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto'
import { z } from 'zod'
import { diagnosticSchema, languages } from './contracts'
import { chatConfig } from './config'

const stateSchema = z.object({
  expires: z.number(), language: z.enum(languages),
  history: z.array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().max(4000) }).strict()).max(12),
  diagnostic: diagnosticSchema.optional(),
}).strict()
export type ConversationState = z.infer<typeof stateSchema>

export function readConversation(token?: string, key = chatConfig().sessionKey): ConversationState {
  if (!token) return { expires: Date.now() + 30 * 60_000, language: 'fr', history: [] }
  try {
    const [iv, tag, ciphertext, extra] = token.split('.')
    if (extra || !iv || !tag || !ciphertext) throw new Error()
    const decipher = createDecipheriv('aes-256-gcm', key, Buffer.from(iv, 'base64url'))
    decipher.setAuthTag(Buffer.from(tag, 'base64url'))
    const raw = Buffer.concat([decipher.update(Buffer.from(ciphertext, 'base64url')), decipher.final()]).toString('utf8')
    const state = stateSchema.parse(JSON.parse(raw))
    if (state.expires < Date.now()) throw new Error()
    return state
  } catch { throw new Error('CONVERSATION_EXPIRED') }
}

export function sealConversation(state: ConversationState, key = chatConfig().sessionKey) {
  // Session state is held only in the widget's memory as an authenticated,
  // encrypted token; no database, cookies, localStorage or transcript logging.
  const bounded = stateSchema.parse({ ...state, expires: Date.now() + 30 * 60_000, history: state.history.slice(-10).map(turn => ({ ...turn, content: turn.content.slice(0, 1800) })) })
  while (Buffer.byteLength(JSON.stringify(bounded), 'utf8') > 16_000 && bounded.history.length > 2) bounded.history.splice(0, 2)
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  const ciphertext = Buffer.concat([cipher.update(JSON.stringify(bounded), 'utf8'), cipher.final()])
  return `${iv.toString('base64url')}.${cipher.getAuthTag().toString('base64url')}.${ciphertext.toString('base64url')}`
}
