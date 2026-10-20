import type { ChatLanguage } from './contracts'

export function normalize(text: string) {
  return text.normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').toLowerCase()
}

export function detectLanguage(text: string, previous: ChatLanguage = 'fr'): ChatLanguage {
  const value = normalize(text)
  if (/[\u0600-\u06ff]/.test(value)) return /بشحال|واش|بغيت|كاين|عافاك|ديال|شنو|بزاف|كيخدم/.test(value) ? 'darija' : 'ar'
  if (/\b(wach|wa[cs]h|kayn|kayen|bch[7h]al|b[cs]h[7h]al|ch[7h]al|chno|chnou|bghit|3afak|dyal|salam|kh[ds]am)\b/.test(value)) return 'darija-latin'
  if (/\b(hello|hi|how|what|which|does|do|you|are|is|where|can|need|my|with|price|stock|available|units|cheapest|thanks|english|compatible with)\b/.test(value)) return 'en'
  if (/\b(bonjour|salut|comment|quel|quelle|je|mon|avec|prix|combien|disponible|merci|francais|horaires|reparer)\b/.test(value)) return 'fr'
  return previous
}

export function pick<T>(language: ChatLanguage, variants: Record<ChatLanguage, T>): T { return variants[language] }

export const copy = {
  commercial: {
    fr: 'Le magasin confirme directement les prix, quantités et disponibilités. Vous pouvez lui transmettre votre demande sur WhatsApp ; je peux continuer à vous aider sur les aspects techniques.',
    en: 'The store confirms prices, quantities and availability directly. Send your question on WhatsApp; I can keep helping with the technical details.',
    ar: 'يؤكد المتجر الأسعار والكميات والتوفر مباشرة. يمكنك إرسال سؤالك عبر واتساب، ويمكنني مواصلة مساعدتك في الجوانب التقنية.',
    darija: 'المحل هو اللي كيأكد الثمن والكمية والتوفر. تقدر تصيفط ليه السؤال فواتساب، ونقدر نكمل نعاونك فالمعلومات التقنية.',
    'darija-latin': 'Lma7al kay2akked taman, lkammiya w wach kayn. T9der tsift sou2alek f WhatsApp, w n9der nkemmel n3awnek f lma3loumat technique.',
  },
  safety: {
    fr: 'Arrêtez d’utiliser et de charger l’appareil. Ne l’ouvrez pas, ne percez pas la batterie et n’appuyez pas dessus. Éloignez-vous si de la fumée ou des flammes apparaissent et contactez les secours locaux. Faites intervenir un professionnel avant toute réutilisation.',
    en: 'Stop using and charging the device. Do not open it, puncture or press the battery. Move away if there is smoke or fire and contact local emergency services. Seek professional help before using it again.',
    ar: 'توقف عن استخدام الجهاز وشحنه. لا تفتحه ولا تثقب البطارية أو تضغط عليها. ابتعد عند ظهور دخان أو نار واتصل بالطوارئ المحلية. اطلب مساعدة مختص قبل استخدامه مجدداً.',
    darija: 'حبس استعمال الجهاز والشحن ديالو. ما تحلوش وما تثقبش البطارية وما تضغطش عليها. إلا كان دخان ولا عافية بعد عليه واتصل بالطوارئ المحلية. خاص يشوفو مختص قبل ما تعاود تستعملو.',
    'darija-latin': '7bes tsta3mel w tcharchi l appareil. Ma t7ellouch, ma tte9bech l batterie w ma tdeghtech 3liha. Ila kayn dkhan wla l3afya b3ed 3lih w 3ayet l tawari2 lma7alliya. Khass ychoufo professionnel.',
  },
  uncertain: {
    fr: 'Je ne peux pas le confirmer avec les informations vérifiées du site. Le magasin peut vérifier ce point avec vous.',
    en: 'I cannot confirm that from the verified information on this site. The store can check it with you.',
    ar: 'لا يمكنني تأكيد ذلك من معلومات الموقع الموثقة. يمكن للمتجر التحقق معك.',
    darija: 'ما نقدرش نأكد هاد المعلومة من معطيات الموقع. المحل يقدر يتأكد معاك.',
    'darija-latin': 'Ma n9derch n2akked had lma3louma men lma3tiyat dyal site. Lma7al y9der yt2akked m3ak.',
  },
  handoff: { fr: 'Demander sur WhatsApp', en: 'Ask on WhatsApp', ar: 'اسأل عبر واتساب', darija: 'سول فواتساب', 'darija-latin': 'Swel f WhatsApp' },
  contact: { fr: 'Contacter le magasin', en: 'Contact the store', ar: 'اتصل بالمتجر', darija: 'تاصل بالمحل', 'darija-latin': 'Twasel m3a lma7al' },
  human: {
    fr: 'Voici comment joindre le magasin. Relisez votre message avant de l’envoyer. Je reste disponible si vous avez une autre question.',
    en: 'Here is how to reach the store. Review your message before sending it. I can still help with other questions.',
    ar: 'إليك طريقة التواصل مع المتجر. راجع رسالتك قبل إرسالها. يمكنني مساعدتك في أسئلة أخرى.',
    darija: 'ها كيفاش تتاصل بالمحل. قرا الرسالة قبل ما تصيفطها. نقدر نبقى نعاونك إلا عندك سؤال آخر.',
    'darija-latin': 'Haka t9der twasel m3a lma7al. 9ra lmessage 9bel ma tsifto. N9der nb9a n3awnek ila 3andek sou2al akhor.',
  },
} satisfies Record<string, Record<ChatLanguage, string>>
