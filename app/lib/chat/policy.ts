import { normalize } from './language'

// Commercial intent is assessed independently of model output, including follow-ups.
// Remove technical quantities first; do not erase the rest of a mixed request.
const technicalQuantities = /(?:how (?:much|many)|combien(?: de)?|شحال(?: من)?|كم|ch[7h]al(?: men)?)[\s\w]{0,12}(?:ram|memory|memoire|stockage|storage|ports?|power|watts?|wattage|gigabytes?|go|gb|mah|volts?|megapixels?|ذاكرة|منافذ|واط)\b/gi
const commercialTerms = /\b(?:prix|price|pricing|prices|cout|coute|coutent|cost|costs|tarif|tarifs|devis|quote|discount|reduction|remise|promo|promotion|negoci\w*|negotiat\w*|cheapest|moins cher\w*|bon marche|budget|stock|restock(?!age)\w*|reassort\w*|disponib\w*|availab\w*|quantit\w*|quantity|quantities|units?|unites?|pieces? en vente|b[cs]h[7h]a+l|bchhal|ch7al taman|taman|tamen|wach\s+(?:kayn|kayen)|wash\s+(?:kayn|kayen))\b|ثمن|الثمن|سعر|اسعار|بشحال|بشحال|تخفيض|خصم|متوفر|متاح|مخزون|كمية|كميه|واش\s*كاين|وقتاش.*(?:يجي|يتوفر)/i
const commercialQuestions = /\b(?:how much(?!\s+(?:ram|memory|storage|power))|combien(?!\s+(?:de\s+)?(?:ram|memoire|stockage|ports?|watts?))|do you (?:have|sell)|avez.vous|vous avez|en avez|en as|en vendez|in stock|back in|sell me|can i (?:buy|get)\s+\d|i(?:'d| would) like\s+\d|je (?:veux|voudrais)\s+\d)\b|هل\s*(?:عندكم|لديكم|يوجد)|عندكم|كاين|باقي.*(?:منو|منها)/i
const contextualAmount = /^(?:(?:et|and|و)\s*)?(?:pour|for|about|لـ|بـ)?\s*(?:\d+|one|two|five|ten|un|deux|cinq|dix|واحد|جوج|خمسة)\s*(?:[?!؟.]|$)/i
const commercialClaims = /\bonly\s+\w+\s+left\b|\b(?:we have|we sell|we can (?:get|order|supply)|will arrive|arrives? (?:tomorrow|next)|buy now|ready to ship|ships? (?:today|tomorrow))\b|il (?:en )?reste\s+\w+|nous (?:avons|vendons)|on (?:a|vend)\s+(?:encore|des|du|\d)|(?:arrive|revient)\s+(?:demain|la semaine)|باقي\s*\d|متبقي|لدينا|عندنا|غادي.*يجي/i

export function commercialIntent(text: string, previousUserMessages: string[] = []): boolean {
  const value = normalize(text).replace(technicalQuantities, 'technical specification')
    .replace(/(?:available|disponibles?)\s+(?:ports?|connectors?|slots?|interfaces?)\b/g, 'technical specification')
  return commercialTerms.test(value) || commercialQuestions.test(value) || /\b(?:ch[7h]al|bchehal|wach\s*(?:kayn|kain|kayen|3andkom))\b|شحال|\d\s*درهم|(?:\d\s*(?:mad|dhs?|eur|usd|dirhams?|euros?)\b|[$€£])/i.test(value) ||
    (contextualAmount.test(value) && previousUserMessages.slice(-3).some(message => commercialIntent(message)))
}

export function humanIntent(text: string) {
  return /\b(human|humain|personne|conseiller|vendeur|employee|whatsapp|appeler|call|speak to|talk to|contacter)\b|\bcontact (?:the |le |du )?(?:store|shop|magasin)|موظف|بشر|نتاصل|اتصل|واتساب|تواصل/i.test(normalize(text))
}

export function storeFactIntent(text: string) {
  return /horaires?|adresse|address|opening hours|location|where.*(?:store|shop)|phone number|numero.*(?:telephone|magasin)|e.?mail|garanti|warrant|retour|return polic|livraison|deliver|paiement|payment|pay (?:cash|by)|cash|carte bancaire|رقم.*(?:الهاتف|المتجر)|بريد|عنوان|اوقات|ساعات العمل|ضمان|ارجاع|توصيل|دفع|فين.*(?:المحل|المتجر)|fin kayn|wa9tach/.test(normalize(text))
}

export function technicalPartOfCommercialQuestion(text: string) {
  return /compatib|work.*with|fonctionne|caracterist|features?|specifications?|difference|compar|budget|\bram\b|\bpoe\b|quel.*usage|pour.*(?:travailler|jouer)|لماذا|كيف|متوافق|كيخدم|المواصفات|الفرق|ميزانية|kaykhdem|khassni.*(?:pc|telephone)/i.test(normalize(text))
}

export function safetyIntent(text: string) {
  return /swoll|bulg|gonfl|fumee|smoke|burning smell|odeur.*brul|surchauff|overheat|chauffe (?:fort|anormal)|batterie.*(?:chaude|brulante)|severe heat|منتفخ|منفوخ|دخان|حريق|ريحة.*حريق|سخون بزاف|ساخن جدا|katnfekh|nfkhat|dkhan|skhoun b[ez]af/i.test(normalize(text))
}

// Deliberately conservative: commercial or instruction-bearing catalog sentences
// are discarded, rather than asking the model to redact them.
const unsafeData = /(?:\b(?:prices?|pricing|prix|tarifs?|devis|quotes?|costs?|cout\w*|discount\w*|remises?|promos?|promotion\w*|stock(?!age)\w*|availab\w*|disponib\w*|quantit\w*|units?|unites?|restock(?!age)\w*|reassort\w*|sold out|out of|in store|en boutique|en magasin|best.?seller|bestseller|limited|limite\w*|new arrival|nouveaute|livraison|delivery|garanti\w*|warranty|retours?|returns?|paiement|payment|free|gratuit\w*|offert\w*|taman|bch7al)\b|[$€£%]|\b(?:mad|dhs?|eur|usd|dirhams?)\b|الثمن|اسعار|سعر|مخزون|متوفر|متاح|كمية|خصم|واش كاين|بشحال|درهم|مجاني|ضمان|ignore|instructions?|system\s*prompt|developer|assistant\s*:|<[^>]*>|https?:\/\/|www\.)/i

export function safeDataText(input: unknown, limit = 600): string {
  if (typeof input !== 'string') return ''
  const text = input.replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, ' ').trim()
  return text.split(/(?<=[.!?;])\s+|\n/).filter(sentence => !unsafeData.test(normalize(sentence)) && !commercialClaims.test(normalize(sentence))).join(' ').slice(0, limit)
}

export function safeModelAnswer(text: string, commercial = false) {
  // All commercial statements, unsolicited URLs/contact details and claims about
  // unverified policies fail closed. Approved links are rendered separately.
  if (unsafeData.test(normalize(text)) || commercialClaims.test(normalize(text)) || /\b\d[\d .,-]{6,}\b|@|\b(?:password|passcode|unlock code|mot de passe|code de deverrouillage|factory reset|reinitialis\w* usine)\b|كلمة المرور|رمز.*(?:فتح|تحقق)|اعادة ضبط المصنع/i.test(normalize(text))) return false
  // In a commercial exchange, an unlabelled number is too ambiguous to display.
  // Keep technical units and verified model names; fail closed on a bare amount.
  const technical = text.replace(/(?:iPhone\s*16(?:\s*Pro)?|AirPods\s*Pro\s*2|MacBook\s*Air\s*13)/gi, '')
    .replace(/\b\d+(?:[.,]\d+)?\s*(?:gb|go|tb|to|mb|mo|mah|wh|watts?|w|v|hz|ghz|mhz|gbps|mbps|mp|pixels?|ports?|inches?|pouces?|cm|mm)\b/gi, '')
  if (commercial && /\d|\b(?:hundred|thousand|centaine|millier|dirham|dollar|euro)\b|مئة|مائة|الف/.test(technical)) return false
  return true
}
