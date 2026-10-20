import { requestSchema, type ChatReply, type ChatRequest } from './contracts'
import { chatConfig } from './config'
import { readConversation, sealConversation } from './session'
import { commercialIntent, humanIntent, safetyIntent, safeModelAnswer, storeFactIntent, technicalPartOfCommercialQuestion } from './policy'
import { approvedLinks, catalog, diagnosticData, getStoreInfo, getStorePolicies, getRepairServices } from './knowledge'
import { copy, detectLanguage, pick } from './language'
import { prepareHandoff } from './handoff'
import { faqReply } from './faq'
import { askModel } from './provider'

export async function replyToChat(raw: ChatRequest, options: { env?: NodeJS.ProcessEnv; fetcher?: typeof fetch; signal?: AbortSignal } = {}): Promise<ChatReply> {
  const input = requestSchema.parse(raw)
  const config = chatConfig(options.env)
  const state = readConversation(input.conversation, config.sessionKey)
  state.language = detectLanguage(input.message, state.language)
  if (input.diagnostic) state.diagnostic = input.diagnostic
  const userHistory = state.history.filter(turn => turn.role === 'user').map(turn => turn.content)
  const commercial = commercialIntent(input.message, userHistory) || !!(input.diagnostic?.description && commercialIntent(input.diagnostic.description))
  const human = humanIntent(input.message)
  const diagnostic = diagnosticData(state.diagnostic)
  const dangerous = safetyIntent(input.message) || !!diagnostic?.safety
  const local = faqReply(input.message, state.language, state.diagnostic, userHistory)
  let answer = local
  let mode: ChatReply['mode'] = config.live ? 'live' : 'limited'
  let notice: ChatReply['notice'] = config.live ? undefined : 'unconfigured'

  if (dangerous) {
    answer = { answer: pick(state.language, copy.safety), productIds: [], linkIds: ['repair'], handoff: true }
  } else if (human) {
    answer = { answer: pick(state.language, copy.human), productIds: [], linkIds: ['contact'], handoff: true }
  } else if (commercial && !technicalPartOfCommercialQuestion(input.message)) {
    answer = { answer: '', productIds: [], linkIds: [], handoff: true }
  } else if (config.live && !storeFactIntent(input.message)) {
    try {
      answer = await askModel({ apiKey: config.apiKey, model: config.model,
        history: [...state.history, { role: 'user', content: input.message }],
        context: { language: state.language, commercialHandoffRequired: commercial, diagnostic,
          catalog: catalog(), store: getStoreInfo(), policies: getStorePolicies(), services: getRepairServices() },
        signal: options.signal, fetcher: options.fetcher })
      if (!safeModelAnswer(answer.answer, commercial)) {
        answer = local
        mode = 'limited'; notice = 'policy-filter'
      }
    } catch {
      answer = local
      mode = 'limited'; notice = 'provider-error'
    }
  }
  const namedProducts = catalog().filter(product => userHistory.concat(input.message).some(text => text.toLowerCase().includes(product.name.toLowerCase())))
  const cards = catalog().filter(product => answer.productIds.includes(product.id)).slice(0, 3)
  if (!cards.length && mode === 'limited' && !dangerous && !human && !commercial) cards.push(...namedProducts.slice(0, 3))
  // The model can suggest a handoff but cannot suppress a server-detected one.
  const handoff = commercial || human || dangerous || answer.handoff
    ? prepareHandoff(input.message, state, namedProducts, state.diagnostic) : undefined
  const text = [answer.answer, commercial ? pick(state.language, copy.commercial) : ''].filter(Boolean).join('\n\n')
  state.history.push({ role: 'user', content: input.message }, { role: 'assistant', content: text })
  return { text, language: state.language, mode, notice, products: cards,
    links: approvedLinks(answer.linkIds, state.language), handoff, conversation: sealConversation(state, config.sessionKey) }
}
