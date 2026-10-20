import { z } from 'zod'
import { products } from '../../data/products'
import { services } from '../../data/services'
import { problems, getTroubleshootingResult } from '../../data/troubleshooting'
import { business } from '../business'
import { safeDataText } from './policy'
import { normalize, pick } from './language'
import type { ChatLanguage, ChatProduct, DiagnosticContext } from './contracts'

// No object spread: new source fields (including future prices/stock) never enter
// the model context. Free text is filtered as well as structured fields.
export function sanitizeProduct(source: Record<string, unknown>): ChatProduct | null {
  const id = typeof source.id === 'string' && /^[a-z0-9-]{1,80}$/.test(source.id) ? source.id : ''
  const name = safeDataText(source.name, 100)
  const brand = safeDataText(source.brand, 80)
  const category = safeDataText(source.category, 80)
  const image = typeof source.image === 'string' && /^\/images\/[a-zA-Z0-9/_.-]+$/.test(source.image) ? source.image : ''
  if (!id || !name || !brand || !category || !image) return null
  return { id, name, brand, category, image, description: safeDataText(source.description), url: `/#product-${id}` }
}

export function catalog() { return products.map(product => sanitizeProduct(product)).filter((product): product is ChatProduct => product !== null) }

export const verifiedKnowledge = {
  // Unknown business information stays null; fill in only after owner validation.
  openingHours: null as string | null,
  policies: { warranty: null, returns: null, delivery: null, payment: null } as Record<string, string | null>,
}

export function getStoreInfo() {
  return { name: 'Electro Smartphone', address: business.address, phone: business.phone, email: business.email, openingHours: safeDataText(verifiedKnowledge.openingHours) || null, contactUrl: '/#contact' }
}
export function getStorePolicies() {
  // This curated config must describe verified terms; use the same commercial
  // sanitizer so fees, discounts and availability promises are never disclosed.
  return Object.fromEntries(Object.entries(verifiedKnowledge.policies).map(([key, value]) => [key, safeDataText(value) || null]))
}
export function getRepairServices() {
  return services.map(service => ({ id: service.id, title: safeDataText(service.title), description: safeDataText(service.description), url: '/#reparation' }))
}

export function searchProducts(query: string) {
  const words = normalize(query).split(/\s+/).filter(word => word.length > 2).slice(0, 12)
  return catalog().map(product => ({ product, score: words.filter(word => normalize(`${product.name} ${product.brand} ${product.category} ${product.description}`).includes(word)).length }))
    .filter(item => !words.length || item.score > 0).sort((a, b) => b.score - a.score).slice(0, 3).map(item => item.product)
}

export function diagnosticData(context?: DiagnosticContext) {
  if (!context) return null
  const problem = problems.find(item => item.id === context.area)
  const symptom = problem?.symptoms.find(item => item.id === context.symptomId)
  return {
    brand: context.unknownBrand ? '' : safeDataText(context.brand, 60),
    model: context.unknownModel ? '' : safeDataText(context.model, 80),
    area: problem?.label || '', symptom: symptom?.label || '',
    description: safeDataText(context.description, 500),
    guidance: getTroubleshootingResult(context).guidance,
    safety: symptom?.safety || false,
  }
}

export const linkLabels = {
  collection: { fr: 'Voir la sélection', en: 'Browse products', ar: 'تصفح المنتجات', darija: 'شوف المنتجات', 'darija-latin': 'Chouf les produits' },
  repair: { fr: 'Services de réparation', en: 'Repair services', ar: 'خدمات الإصلاح', darija: 'خدمات التصليح', 'darija-latin': 'Khadamat tassli7' },
  diagnostic: { fr: 'Guide de dépannage', en: 'Troubleshooting guide', ar: 'دليل الأعطال', darija: 'دليل الأعطال', 'darija-latin': 'Guide dyal l2a3tab' },
  contact: { fr: 'Coordonnées du magasin', en: 'Store contact details', ar: 'معلومات الاتصال', darija: 'معلومات المحل', 'darija-latin': 'Ma3loumat lma7al' },
} as const
const linkPaths = { collection: '/#collection', repair: '/#reparation', diagnostic: '/#diagnostic', contact: '/#contact' }
export function approvedLinks(ids: (keyof typeof linkPaths)[], language: ChatLanguage) { return [...new Set(ids)].map(id => ({ id, label: pick(language, linkLabels[id]), url: linkPaths[id] })) }

const noArgs = z.object({}).strict()
export const toolSchemas = {
  searchProducts: z.object({ query: z.string().max(200) }).strict(),
  getProductDetails: z.object({ id: z.string().max(80) }).strict(),
  getStoreInfo: noArgs, getStorePolicies: noArgs, getRepairServices: noArgs,
}
export const modelTools = Object.entries(toolSchemas).map(([name, schema]) => ({
  type: 'function' as const, name, strict: true,
  description: ({ searchProducts: 'Search the verified catalog by name, category or use; unknown specifications are not provided.', getProductDetails: 'Read permitted catalog fields for one product ID.', getStoreInfo: 'Read verified store address and contacts; null means unknown.', getStorePolicies: 'Read verified terms; null means unknown, never infer terms.', getRepairServices: 'Read repair service descriptions; no diagnosis, quote or commitments.' } as Record<string, string>)[name],
  parameters: z.toJSONSchema(schema, { target: 'draft-7' }),
}))
export function executeTool(name: string, args: unknown) {
  const schema = toolSchemas[name as keyof typeof toolSchemas]
  if (!schema) throw new Error('Unknown tool')
  const input = schema.parse(args) as { query?: string; id?: string }
  switch (name) {
    case 'searchProducts': return searchProducts(input.query || '')
    case 'getProductDetails': return catalog().find(product => product.id === input.id) || null
    case 'getStoreInfo': return getStoreInfo()
    case 'getStorePolicies': return getStorePolicies()
    case 'getRepairServices': return getRepairServices()
  }
}
