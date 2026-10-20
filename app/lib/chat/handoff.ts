import { business } from '../business'
import { whatsappUrl } from '../business'
import { copy, pick } from './language'
import type { ChatHandoff, ChatLanguage, ChatProduct, DiagnosticContext } from './contracts'
import type { ConversationState } from './session'
import { diagnosticData } from './knowledge'

export function verifiedSiteOrigin(value = process.env.SITE_URL) {
  if (!value) return ''
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password && url.pathname === '/' ? url.origin : ''
  } catch { return '' }
}

export function contactAction(message: string, language: ChatLanguage, number: string = business.whatsappNumber): ChatHandoff {
  const clean = message.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u202a-\u202e]/g, '').trim().slice(0, 2400)
  const normalized = number.replace(/[\s()+-]/g, '')
  const url = /^[1-9]\d{7,14}$/.test(normalized) ? whatsappUrl(clean, normalized) : '#contact'
  return { url: url === '#contact' ? '/#contact' : url, message: clean, kind: url === '#contact' ? 'contact' : 'whatsapp', label: pick(language, url === '#contact' ? copy.contact : copy.handoff) }
}

export function prepareHandoff(message: string, state: ConversationState, items: ChatProduct[], context?: DiagnosticContext) {
  const diagnostic = diagnosticData(context)
  const prior = state.history.filter(turn => turn.role === 'user').slice(-2).map(turn => turn.content)
  // Only visitor text and verified catalog/context fields. Never model-generated
  // quantities, budgets, model names or contact details.
  const lines = ['Bonjour Electro Smartphone,', ...items.slice(0, 2).map(product => `Produit : ${product.name}${verifiedSiteOrigin() ? ` — ${verifiedSiteOrigin()}${product.url}` : ''}`)]
  if (diagnostic) {
    // Commercial details are excluded from model data, but the visitor's own
    // diagnostic text belongs in the message they review for the store.
    const device = [context?.unknownBrand ? '' : context?.brand.trim(), context?.unknownModel ? '' : context?.model.trim()].filter(Boolean).join(' ')
    if (device) lines.push(`Appareil : ${device}`)
    const symptom = diagnostic.symptom || context?.description.trim() || diagnostic.area
    if (symptom) lines.push(`Symptôme : ${symptom}`)
  }
  if (prior.length) lines.push(`Contexte fourni : ${prior.join(' / ').slice(0, 650)}`)
  lines.push(`Ma question : ${message}`)
  return contactAction(lines.join('\n'), state.language)
}
