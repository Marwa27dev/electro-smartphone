import { business } from '../business'
import { diagnosticData, getStorePolicies, verifiedKnowledge } from './knowledge'
import { copy, normalize, pick } from './language'
import type { ChatLanguage, DiagnosticContext, ModelAnswer } from './contracts'

export function faqReply(message: string, language: ChatLanguage, diagnostic?: DiagnosticContext, history: string[] = []): ModelAnswer {
  const value = normalize(message)
  const visitorContext = normalize([...history, message].join(' '))
  const hasDevice = !!diagnostic?.model || /\b(?:iphone\s*\d|galaxy\s*[a-z0-9]|macbook|pixel\s*\d|redmi\s*\w)/.test(visitorContext)
  const answer = (variants: Record<ChatLanguage, string>, linkIds: ModelAnswer['linkIds'] = [], handoff = false): ModelAnswer => ({ answer: pick(language, variants), productIds: [], linkIds, handoff })
  if (/phone number|numero.*(?:telephone|magasin)|e.?mail|رقم.*(?:الهاتف|المتجر)|بريد/.test(value)) return answer({
    fr: `Téléphone : ${business.phoneLabel}. E-mail : ${business.email}. Les coordonnées et l’itinéraire sont dans la section Contact.`,
    en: `Phone: ${business.phoneLabel}. Email: ${business.email}. The Contact section includes the verified address and directions.`,
    ar: `الهاتف: ${business.phoneLabel}. البريد الإلكتروني: ${business.email}. معلومات الاتصال والاتجاهات موجودة في قسم التواصل.`,
    darija: `التليفون: ${business.phoneLabel}. الإيميل: ${business.email}. العنوان والطريق فبلاصة التواصل فالموقع.`,
    'darija-latin': `Telephone: ${business.phoneLabel}. Email: ${business.email}. L3onwan w tri9 f section Contact.`,
  }, ['contact'])
  if (/horaires?|adresse|address|hours|location|where|فين|عنوان|اوقات|ساعات|fin kayn|wa9tach/.test(value)) {
    const hours = verifiedKnowledge.openingHours
    return answer({
      fr: `Le magasin se trouve au ${business.address}. ${hours || 'Les horaires précis ne sont pas renseignés. Appelez le magasin avant votre visite.'}`,
      en: `The store is at ${business.address}. ${hours || 'Exact opening hours are not provided. Please call before visiting.'}`,
      ar: `عنوان المتجر: ${business.address}. ${hours || 'ساعات العمل غير موثقة. اتصل بالمتجر قبل الزيارة.'}`,
      darija: `عنوان المحل: ${business.address}. ${hours || 'التوقيت ما متأكدش فالموقع. عيط للمحل قبل ما تمشي.'}`,
      'darija-latin': `Lma7al f ${business.address}. ${hours || 'Taw9it ma m2akkedch f site. 3ayet lma7al 9bel ma tmchi.'}`,
    }, ['contact'])
  }
  if (/garanti|warrant|retour|return|livraison|deliver|paiement|payment|pay (?:cash|by)|cash|carte bancaire|ضمان|ارجاع|توصيل|دفع|khalass/.test(value)) {
    const policies = Object.values(getStorePolicies()).filter(Boolean)
    return { answer: policies.length ? policies.join('\n') : pick(language, copy.uncertain), productIds: [], linkIds: ['contact'], handoff: true }
  }
  if (/compatib|fonctionne.*avec|work.*with|cable|chargeur|charger|usb|كيخدم|متوافق|شاحن|kh[ds]am|kaykhdem/.test(value)) {
    return answer({
      fr: `La forme du connecteur ne suffit pas : le protocole de charge, la puissance et la fonction du câble comptent aussi. ${hasDevice ? 'Quelle est la référence exacte de l’accessoire ?' : 'Quel est le modèle exact de votre appareil ?'}`,
      en: `A matching connector alone is not enough: the charging protocol, power and cable capabilities also matter. ${hasDevice ? 'What is the exact accessory reference?' : 'What is the exact device model?'}`,
      ar: `تطابق المنفذ وحده لا يكفي؛ بروتوكول الشحن والقدرة ووظائف الكابل مهمة أيضاً. ${hasDevice ? 'ما مرجع الملحق بالتحديد؟' : 'ما طراز جهازك بالتحديد؟'}`,
      darija: `نفس راس الكابل ما كافيش؛ خاص حتى بروتوكول الشحن والقوة ووظيفة الكابل يتوافقو. ${hasDevice ? 'شنو مرجع الاكسيسوار بالضبط؟' : 'شنو موديل الجهاز بالضبط؟'}`,
      'darija-latin': `Nefs connecteur ma kafich: protocole, puissance w fonctions dyal cable kayhemmou. ${hasDevice ? 'Chno reference exacte dyal accessoire?' : 'Chno lmodele exact dyal appareil?'}`,
    }, ['collection'])
  }
  if (/\bram\b|memoire vive|memory|ذاكرة/.test(value)) return answer({
    fr: 'La RAM est la mémoire de travail : elle aide à garder plusieurs applications ouvertes. Le besoin dépend des logiciels et du multitâche ; elle ne remplace pas le stockage. Quels logiciels utilisez-vous ?',
    en: 'RAM is working memory: it helps keep several applications open. Needs depend on your software and multitasking; it is different from storage. Which applications do you use?',
    ar: 'ذاكرة RAM هي ذاكرة العمل وتشغيل التطبيقات معاً، وهي مختلفة عن التخزين. الحاجة إليها تعتمد على البرامج وتعدد المهام. ما البرامج التي تستخدمها؟',
    darija: 'RAM هي ذاكرة الخدمة وكتعاون تشغل تطبيقات مع بعضياتها، ماشي هي التخزين. الحاجة ليها كتبدل حسب البرامج. شنو البرامج اللي كتستعمل؟',
    'darija-latin': 'RAM hiya memoire dyal lkhedma, kat3awen t7ell plusieurs applications. Machi hiya stockage. Chno les logiciels li katsta3mel?',
  })
  if (/\bssd\b|stockage|storage|تخزين/.test(value)) return answer({
    fr: 'Le stockage conserve vos fichiers et applications. Un SSD et la RAM ont des rôles différents. Pour une mise à niveau, le format, l’interface et la compatibilité du modèle doivent être vérifiés. Quel ordinateur utilisez-vous ?',
    en: 'Storage keeps files and applications. An SSD and RAM have different jobs. For an upgrade, the format, interface and model compatibility must be checked. Which computer do you use?',
    ar: 'التخزين يحتفظ بالملفات والتطبيقات ويختلف عن RAM. قبل الترقية يجب التحقق من الشكل والواجهة وتوافق الطراز. ما حاسوبك؟',
    darija: 'التخزين كيحتافظ بالملفات والتطبيقات وماشي بحال RAM. قبل التبديل خاص نتأكدو من الفورما والواجهة والتوافق. شنو الحاسوب ديالك؟',
    'darija-latin': 'Stockage kay7fed fichiers w applications, machi b7al RAM. 9bel upgrade khass format, interface w compatibilite ytverifiw. Chno PC dyalek?',
  })
  if (/switch|reseau|network|ethernet|router|routeur|poe|شبكة|سويتش|راوتر/.test(value)) return answer({
    fr: 'Un switch relie les appareils d’un réseau local. Pour le choisir, vérifiez le nombre de ports, leur vitesse, le besoin de PoE et les fonctions de gestion. Combien d’appareils souhaitez-vous relier ?',
    en: 'A switch connects devices on a local network. Check port count, speed, PoE needs and management features. How many devices will you connect?',
    ar: 'السويتش يربط أجهزة الشبكة المحلية. تحقق من عدد المنافذ وسرعتها والحاجة إلى PoE ووظائف الإدارة. كم جهازاً تريد ربطه؟',
    darija: 'السويتش كيربط الأجهزة فالشبكة المحلية. خاص نعرفو عدد المنافذ والسرعة وواش محتاج PoE ولا التسيير. شحال من جهاز باغي تربط؟',
    'darija-latin': 'Switch kayrbet appareils f reseau local. Chouf ports, vitesse, PoE w gestion. Ch7al men appareil bghiti trbet?',
  }, ['contact'])
  const context = diagnosticData(diagnostic)
  if ((context && /diagnostic|poursuiv|continue|chute|fall|liquide|liquid|sans evenement|طيحة|ti7a/.test(value)) || /repar|repair|panne|ecran|batter|casse|allume|depann|phone.*broken|تصليح|اصلاح|بطارية|شاشة|tassli7/.test(value)) {
    const device = context ? [context.brand, context.model].filter(Boolean).join(' ') : ''
    return answer({
      fr: `${device ? `J’ai repris votre diagnostic pour ${device}. ` : ''}${context?.symptom ? `Symptôme : ${context.symptom}. ` : ''}${context ? context.guidance : 'Le magasin décrit des interventions sur l’écran, la batterie, la caméra et la connectique. Une vérification en atelier reste nécessaire pour identifier la cause.'} ${context ? 'Le problème a-t-il commencé après une chute, un contact avec un liquide ou sans événement particulier ?' : 'Quel symptôme remarquez-vous sur votre appareil ?'}`,
      en: `${device ? `I have your diagnostic details for ${device}. ` : ''}Screen, battery, camera and charging-connection repairs are described on this site. Several causes may explain a fault; an inspection is needed. ${context ? 'Did this start after a fall, liquid contact or without a particular event?' : 'What symptom do you notice?'}`,
      ar: `${device ? `استلمت معلومات فحصك الأولي لجهاز ${device}. ` : ''}يصف الموقع إصلاح الشاشة والبطارية والكاميرا والتوصيلات. قد تكون هناك أسباب متعددة ويلزم فحص مختص. ${context ? 'هل بدأ العطل بعد سقوط أو ملامسة سائل أم دون حدث معين؟' : 'ما العارض الذي تلاحظه؟'}`,
      darija: `${device ? `خديت معلومات التشخيص الأولي ديال ${device}. ` : ''}الموقع كيذكر تصليح الشاشة والبطارية والكاميرا والكونيكسيون. كاينين أسباب محتملة وخص فحص عند مختص. ${context ? 'المشكل بدا من بعد طيحة ولا الما ولا بلا سبب واضح؟' : 'شنو المشكل اللي لاحظتي؟'}`,
      'darija-latin': `${device ? `Khdit diagnostic dyal ${device}. ` : ''}Site kaydker tassli7 ecran, batterie, camera w connectique. Momkin plusieurs causes, khass examen 3and professionnel. ${context ? 'Lmochkil bda men be3d ti7a, lma, wla bla sabab wad7?' : 'Chno lmochkil li la7edti?'}`,
    }, ['repair', 'diagnostic'])
  }
  if (/choisir|choose|compar|product|produit|ordinateur|laptop|smartphone|iphone|macbook|airpods|telephone|pc\b|حاسوب|هاتف|منتج|bghit/.test(value)) return answer({
    fr: 'Pour vous orienter, on peut comparer l’usage, le système, le format, la connectique et les besoins en mémoire. Le site ne précise pas toutes les configurations. Quel sera votre usage principal ?',
    en: 'We can compare intended use, operating system, size, connectors and memory needs. This site does not list every configuration. What will you mainly use it for?',
    ar: 'يمكن المقارنة حسب الاستخدام والنظام والحجم والتوصيلات واحتياجات الذاكرة. لا يوضح الموقع كل التهيئات. ما استخدامك الأساسي؟',
    darija: 'نقدرو نقارنو الاستعمال والسيستيم والحجم والكونيكسيون والذاكرة. الموقع ما موضحش جميع المواصفات. فاش غادي تستعمل الجهاز غالباً؟',
    'darija-latin': 'N9dro n9arno usage, systeme, taille, connectique w memoire. Site ma mwadde7ch ga3 configurations. Chno usage principal dyalek?',
  }, ['collection'])
  return answer({
    fr: 'En mode FAQ, je peux expliquer la RAM, le stockage, la compatibilité, les réseaux et les services du magasin. Pour une question précise non documentée, le magasin peut vous aider. Quel sujet souhaitez-vous aborder ?',
    en: 'In FAQ mode I can help with RAM, storage, compatibility, networking and store services. The store can help with specific questions not documented here. What would you like help with?',
    ar: 'في وضع الأسئلة الشائعة أساعدك في الذاكرة والتخزين والتوافق والشبكات وخدمات المتجر. للأسئلة غير الموثقة يمكن التواصل مع المتجر. ما الموضوع الذي تحتاج مساعدة فيه؟',
    darija: 'فوضع الأسئلة الشائعة نقدر نعاونك فالذاكرة والتخزين والتوافق والشبكات وخدمات المحل. السؤال اللي ما موثقش يقدر المحل يجاوبك عليه. فاش نعاونك؟',
    'darija-latin': 'F mode FAQ n9der n3awnek f RAM, stockage, compatibilite, reseau w khadamat lma7al. Sou2al ma mwatte9ch y9der lma7al yjawbek 3lih. F ach n3awnek?',
  })
}
