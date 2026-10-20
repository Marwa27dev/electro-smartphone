import { z } from 'zod'

export const languages = ['fr', 'en', 'ar', 'darija', 'darija-latin'] as const
export type ChatLanguage = (typeof languages)[number]

export const diagnosticSchema = z.object({
  area: z.enum(['screen', 'battery', 'camera', 'charging', 'other']).nullable(),
  symptomId: z.string().max(60),
  description: z.string().max(500),
  brand: z.string().max(60),
  model: z.string().max(80),
  unknownBrand: z.boolean(),
  unknownModel: z.boolean(),
}).strict()

export const requestSchema = z.object({
  message: z.string().trim().min(1).max(1500),
  conversation: z.string().max(28000).optional(),
  diagnostic: diagnosticSchema.optional(),
}).strict()

export const modelAnswerSchema = z.object({
  answer: z.string().trim().min(1).max(3000),
  productIds: z.array(z.string().max(80)).max(3),
  linkIds: z.array(z.enum(['collection', 'repair', 'diagnostic', 'contact'])).max(3),
  handoff: z.boolean(),
}).strict()

export const modelAnswerFormat = {
  type: 'json_schema', name: 'store_assistance', strict: true,
  schema: {
    type: 'object', additionalProperties: false,
    properties: {
      answer: { type: 'string' },
      productIds: { type: 'array', items: { type: 'string' } },
      linkIds: { type: 'array', items: { type: 'string', enum: ['collection', 'repair', 'diagnostic', 'contact'] } },
      handoff: { type: 'boolean' },
    },
    required: ['answer', 'productIds', 'linkIds', 'handoff'],
  },
} as const

export type ChatRequest = z.infer<typeof requestSchema>
export type DiagnosticContext = z.infer<typeof diagnosticSchema>
export type ModelAnswer = z.infer<typeof modelAnswerSchema>
export type ChatProduct = { id: string; name: string; brand: string; category: string; description: string; image: string; url: string }
export type ChatLink = { id: string; label: string; url: string }
export type ChatHandoff = { url: string; message: string; kind: 'whatsapp' | 'contact'; label: string }
export type ChatReply = {
  text: string
  language: ChatLanguage
  mode: 'live' | 'limited'
  notice?: 'unconfigured' | 'provider-error' | 'policy-filter'
  products: ChatProduct[]
  links: ChatLink[]
  handoff?: ChatHandoff
  conversation: string
}
