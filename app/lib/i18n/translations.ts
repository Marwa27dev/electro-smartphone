export type Locale = 'fr' | 'en' | 'ar'

export const locales: Locale[] = ['fr', 'en', 'ar']

export const localeNames: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
  ar: 'العربية',
}

export const localeFlags: Record<Locale, string> = {
  fr: '🇫🇷',
  en: '🇬🇧',
  ar: '🇲🇦',
}

// Direction de lecture par langue (utilisé pour le RTL automatique)
export const localeDir: Record<Locale, 'ltr' | 'rtl'> = {
  fr: 'ltr',
  en: 'ltr',
  ar: 'rtl',
}

export const translations = {
  fr: {
    nav: {
      home: 'Accueil',
      services: 'Services',
      testimonials: 'Avis',
      contact: 'Contact',
    },
    common: {
      callCta: '+212 664-671918',
      openNow: 'Ouvert maintenant',
      whatsappMessage:
        'Bonjour, je souhaite obtenir des informations concernant la réparation de mon téléphone.',
      whatsappTooltip: "💬 Besoin d'aide ?",
    },
    hero: {
      // Réservé si vous ajoutez du texte sur le Hero plus tard
    },
    services: {
      titleLine1: 'Nos Services',
      titleLine2Highlight: 'de Réparation',
      subtitle:
        'Des réparations professionnelles avec des pièces certifiées et une garantie.',
      items: [
        {
          id: 1,
          title: "Changement d'Écran",
          description:
            "Écran fissuré ou tactile défectueux ? Remplacement avec une qualité proche de l'original.",
          features: ['Garantie 6 mois', 'Pièces certifiées', 'Réparation rapide'],
        },
        {
          id: 2,
          title: 'Changement de Batterie',
          description:
            "Retrouvez l'autonomie d'origine avec une batterie neuve et certifiée.",
          features: ['Garantie 6 mois', 'Batterie certifiée', 'Performance optimale'],
        },
        {
          id: 3,
          title: 'Réparation Caméra',
          description: 'Caméra floue, autofocus défectueux ou lentille endommagée ?',
          features: ['Diagnostic gratuit', "Pièces d'origine", 'Tests complets'],
        },
        {
          id: 4,
          title: 'Nettoyage & Connectique',
          description:
            'Résolution des problèmes de charge et nettoyage professionnel des connecteurs.',
          features: ['Nettoyage ultrason', 'Réparation connecteur', 'Garantie service'],
        },
      ],
    },
    about: {
      titlePrefix: 'Pourquoi',
      titleHighlight: 'nous choisir',
      titleSuffix: '?',
      subtitle:
        "L'excellence dans chaque réparation, la satisfaction de chaque client.",
      features: [
        {
          title: 'Pièces Certifiées',
          description:
            "Nous utilisons uniquement des pièces originales ou certifiées de qualité équivalente à l'Apple.",
        },
        {
          title: 'Réparation Express',
          description:
            "La plupart des réparations sont effectuées en moins d'une heure, sur place.",
        },
        {
          title: 'Garantie 6 Mois',
          description: "Toutes nos réparations sont garanties 6 mois pièces et main d'œuvre.",
        },
        {
          title: '500+ Clients Satisfaits',
          description: 'Plus de 500 clients nous ont fait confiance à Casablanca.',
        },
        {
          title: 'Diagnostic Gratuit',
          description: 'Nous diagnostiquons votre iPhone gratuitement avant toute réparation.',
        },
        {
          title: 'Techniciens Experts',
          description: 'Notre équipe est formée et certifiée pour la réparation iPhone.',
        },
      ],
      stats: [
        { value: '500+', label: 'iPhones Réparés' },
        { value: '4.9/5', label: 'Note Google' },
        { value: '6 mois', label: 'Garantie' },
        { value: '1h', label: 'Temps Moyen' },
      ],
    },
    testimonials: {
      titlePrefix: 'Ce que nos',
      titleHighlight: 'clients',
      titleSuffix: 'disent',
      items: [
        {
          id: 1,
          name: 'Karim B.',
          date: '15 janvier 2026',
          text: "Écran de mon iPhone 12 cassé, réparé en 45 minutes ! Prix très correct et travail soigné. Je recommande vivement.",
        },
        {
          id: 2,
          name: 'Sofia L.',
          date: '3 février 2026',
          text: 'Service impeccable, diagnostic offert et explications claires. Ma batterie tient beaucoup mieux maintenant.',
        },
        {
          id: 3,
          name: 'Mohamed R.',
          date: '20 janvier 2026',
          text: 'Après une chute, mon iPhone ne chargeait plus. Ils ont tout nettoyé et réparé en 1h. Parfait !',
        },
      ],
    },
    contact: {
      titlePrefix: 'Contactez-',
      titleHighlight: 'nous',
      subtitle: 'Une question ? Un problème avec votre iPhone ? Nous sommes là pour vous aider.',
      infoTitle: 'Informations de contact',
      formTitle: 'Envoyez-nous un message',
      info: {
        addressLabel: 'Adresse',
        addressValue: '7 Rue de Tunisie, Casablanca 20250, Maroc',
        phoneLabel: 'Téléphone',
        phoneValue: '+212 664-671918',
        emailLabel: 'Email',
        emailValue: 'contact.electrosmartphone@gmail.com',
        hoursLabel: 'Horaires',
        hoursValue: 'Lun-Dim: 9h00 - 19h00',
      },
      map: {
        expand: 'Agrandir',
      },
      form: {
        nameLabel: 'Nom complet',
        namePlaceholder: 'Votre nom',
        phoneLabel: 'Téléphone',
        phonePlaceholder: '+212 6XX XX XX XX',
        emailLabel: 'Email',
        emailPlaceholder: 'votre@email.com',
        modelLabel: "Modèle d'iPhone",
        modelPlaceholder: 'Sélectionnez un modèle',
        modelOther: 'Autre modèle',
        messageLabel: 'Message',
        messagePlaceholder: 'Décrivez votre problème...',
        submit: 'Envoyer le message',
        requiredAlert: 'Veuillez remplir tous les champs obligatoires',
        successTitle: 'Votre demande a été transmise.',
        successSubtitle1: 'Merci de votre confiance.',
        successSubtitle2:
          'Nous analysons votre demande et reviendrons vers vous dans les plus brefs délais.',
        notSpecified: 'Non spécifié',
        notProvided: 'Non renseigné',
      },
      whatsappTemplate: {
        title: 'NOUVELLE DEMANDE DE REPARATION',
        nameField: 'Nom',
        emailField: 'Email',
        phoneField: 'Telephone',
        serviceField: 'Service demande',
        messageField: 'Message',
        footer: 'Envoye depuis le site Electro Smartphone',
        dateField: 'Date',
      },
    },
    footer: {
      description: 'Expert en réparation iPhone à Casablanca. Diagnostic offert, pièces certifiées.',
      openNow: 'Ouvert maintenant',
      quickLinks: 'Liens rapides',
      servicesLink: 'Services',
      testimonialsLink: 'Avis',
      contactLink: 'Contact',
      contactTitle: 'Contact',
      hours: 'Lun-Dim 9h-19h',
      helpTitle: "Besoin d'aide ?",
      helpSubtitle: 'Contactez-nous pour un diagnostic gratuit.',
      helpCta: 'Envoyer un message',
      rights: 'Tous droits réservés.',
    },
  },

  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      testimonials: 'Reviews',
      contact: 'Contact',
    },
    common: {
      callCta: '+212 664-671918',
      openNow: 'Open now',
      whatsappMessage: 'Hello, I would like information about repairing my phone.',
      whatsappTooltip: '💬 Need help?',
    },
    hero: {},
    services: {
      titleLine1: 'Our Repair',
      titleLine2Highlight: 'Services',
      subtitle: 'Professional repairs with certified parts and a warranty.',
      items: [
        {
          id: 1,
          title: 'Screen Replacement',
          description:
            'Cracked screen or faulty touch response? Replacement with near-original quality.',
          features: ['6-month warranty', 'Certified parts', 'Fast repair'],
        },
        {
          id: 2,
          title: 'Battery Replacement',
          description: 'Get back your original battery life with a new, certified battery.',
          features: ['6-month warranty', 'Certified battery', 'Optimal performance'],
        },
        {
          id: 3,
          title: 'Camera Repair',
          description: 'Blurry camera, faulty autofocus, or damaged lens?',
          features: ['Free diagnostic', 'Original parts', 'Full testing'],
        },
        {
          id: 4,
          title: 'Cleaning & Connectors',
          description: 'Fixing charging issues and professional cleaning of connectors.',
          features: ['Ultrasonic cleaning', 'Connector repair', 'Service warranty'],
        },
      ],
    },
    about: {
      titlePrefix: 'Why',
      titleHighlight: 'choose us',
      titleSuffix: '?',
      subtitle: 'Excellence in every repair, satisfaction for every customer.',
      features: [
        {
          title: 'Certified Parts',
          description:
            'We only use original parts or parts certified to be equivalent in quality to Apple.',
        },
        {
          title: 'Express Repair',
          description: 'Most repairs are completed on-site in under an hour.',
        },
        {
          title: '6-Month Warranty',
          description: 'All our repairs are guaranteed for 6 months, parts and labor.',
        },
        {
          title: '500+ Happy Customers',
          description: 'Over 500 customers have trusted us in Casablanca.',
        },
        {
          title: 'Free Diagnostic',
          description: 'We diagnose your iPhone for free before any repair.',
        },
        {
          title: 'Expert Technicians',
          description: 'Our team is trained and certified in iPhone repair.',
        },
      ],
      stats: [
        { value: '500+', label: 'iPhones Repaired' },
        { value: '4.9/5', label: 'Google Rating' },
        { value: '6 months', label: 'Warranty' },
        { value: '1h', label: 'Average Time' },
      ],
    },
    testimonials: {
      titlePrefix: 'What our',
      titleHighlight: 'customers',
      titleSuffix: 'say',
      items: [
        {
          id: 1,
          name: 'Karim B.',
          date: 'January 15, 2026',
          text: 'My iPhone 12 screen was cracked, fixed in 45 minutes! Fair price and careful work. Highly recommend.',
        },
        {
          id: 2,
          name: 'Sofia L.',
          date: 'February 3, 2026',
          text: 'Impeccable service, free diagnostic and clear explanations. My battery lasts much longer now.',
        },
        {
          id: 3,
          name: 'Mohamed R.',
          date: 'January 20, 2026',
          text: 'After a fall, my iPhone stopped charging. They cleaned and fixed everything in 1 hour. Perfect!',
        },
      ],
    },
    contact: {
      titlePrefix: 'Contact ',
      titleHighlight: 'Us',
      subtitle: 'A question? A problem with your iPhone? We are here to help.',
      infoTitle: 'Contact Information',
      formTitle: 'Send us a message',
      info: {
        addressLabel: 'Address',
        addressValue: '7 Rue de Tunisie, Casablanca 20250, Morocco',
        phoneLabel: 'Phone',
        phoneValue: '+212 664-671918',
        emailLabel: 'Email',
        emailValue: 'contact.electrosmartphone@gmail.com',
        hoursLabel: 'Hours',
        hoursValue: 'Mon-Sun: 9:00 AM - 7:00 PM',
      },
      map: {
        expand: 'Expand',
      },
      form: {
        nameLabel: 'Full name',
        namePlaceholder: 'Your name',
        phoneLabel: 'Phone',
        phonePlaceholder: '+212 6XX XX XX XX',
        emailLabel: 'Email',
        emailPlaceholder: 'your@email.com',
        modelLabel: 'iPhone model',
        modelPlaceholder: 'Select a model',
        modelOther: 'Other model',
        messageLabel: 'Message',
        messagePlaceholder: 'Describe your issue...',
        submit: 'Send message',
        requiredAlert: 'Please fill in all required fields',
        successTitle: 'Your request has been sent.',
        successSubtitle1: 'Thank you for your trust.',
        successSubtitle2: 'We are reviewing your request and will get back to you shortly.',
        notSpecified: 'Not specified',
        notProvided: 'Not provided',
      },
      whatsappTemplate: {
        title: 'NEW REPAIR REQUEST',
        nameField: 'Name',
        emailField: 'Email',
        phoneField: 'Phone',
        serviceField: 'Requested service',
        messageField: 'Message',
        footer: 'Sent from the Electro Smartphone website',
        dateField: 'Date',
      },
    },
    footer: {
      description: 'iPhone repair expert in Casablanca. Free diagnostic, certified parts.',
      openNow: 'Open now',
      quickLinks: 'Quick Links',
      servicesLink: 'Services',
      testimonialsLink: 'Reviews',
      contactLink: 'Contact',
      contactTitle: 'Contact',
      hours: 'Mon-Sun 9am-7pm',
      helpTitle: 'Need help?',
      helpSubtitle: 'Contact us for a free diagnostic.',
      helpCta: 'Send a message',
      rights: 'All rights reserved.',
    },
  },

  ar: {
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      testimonials: 'التقييمات',
      contact: 'اتصل بنا',
    },
    common: {
      callCta: '+212 664-671918',
      openNow: 'مفتوح الآن',
      whatsappMessage: 'السلام عليكم، أرغب في الحصول على معلومات بخصوص إصلاح هاتفي.',
      whatsappTooltip: '💬 تحتاج مساعدة؟',
    },
    hero: {},
    services: {
      titleLine1: 'خدماتنا',
      titleLine2Highlight: 'في الإصلاح',
      subtitle: 'إصلاحات محترفة بقطع غيار معتمدة وضمان حقيقي.',
      items: [
        {
          id: 1,
          title: 'تغيير الشاشة',
          description: 'شاشة مكسورة أو لمس معطل؟ تغيير بجودة قريبة من الأصلية.',
          features: ['ضمان 6 أشهر', 'قطع غيار معتمدة', 'إصلاح سريع'],
        },
        {
          id: 2,
          title: 'تغيير البطارية',
          description: 'استرجع عمر البطارية الأصلي ببطارية جديدة ومعتمدة.',
          features: ['ضمان 6 أشهر', 'بطارية معتمدة', 'أداء مثالي'],
        },
        {
          id: 3,
          title: 'إصلاح الكاميرا',
          description: 'كاميرا غير واضحة، تركيز تلقائي معطل أو عدسة متضررة؟',
          features: ['تشخيص مجاني', 'قطع غيار أصلية', 'اختبارات شاملة'],
        },
        {
          id: 4,
          title: 'تنظيف ومنافذ الشحن',
          description: 'حل مشاكل الشحن وتنظيف محترف لمنافذ الشحن.',
          features: ['تنظيف بالموجات فوق الصوتية', 'إصلاح المنفذ', 'ضمان الخدمة'],
        },
      ],
    },
    about: {
      titlePrefix: 'لماذا',
      titleHighlight: 'تختارنا',
      titleSuffix: '؟',
      subtitle: 'التميز في كل إصلاح، ورضا كل عميل.',
      features: [
        {
          title: 'قطع غيار معتمدة',
          description: 'نستخدم فقط قطع غيار أصلية أو معتمدة بجودة مماثلة لشركة Apple.',
        },
        {
          title: 'إصلاح سريع',
          description: 'تتم معظم الإصلاحات في أقل من ساعة، في المكان.',
        },
        {
          title: 'ضمان 6 أشهر',
          description: 'جميع إصلاحاتنا مضمونة لمدة 6 أشهر، قطع وأيدي عاملة.',
        },
        {
          title: '+500 عميل راضٍ',
          description: 'أكثر من 500 عميل وضعوا ثقتهم فينا في الدار البيضاء.',
        },
        {
          title: 'تشخيص مجاني',
          description: 'نشخص هاتفك مجانًا قبل أي إصلاح.',
        },
        {
          title: 'تقنيون خبراء',
          description: 'فريقنا مدرب ومعتمد لإصلاح هواتف آيفون.',
        },
      ],
      stats: [
        { value: '+500', label: 'هاتف تم إصلاحه' },
        { value: '4.9/5', label: 'تقييم Google' },
        { value: '6 أشهر', label: 'ضمان' },
        { value: 'ساعة واحدة', label: 'الوقت المتوسط' },
      ],
    },
    testimonials: {
      titlePrefix: 'ما يقوله',
      titleHighlight: 'عملاؤنا',
      titleSuffix: '',
      items: [
        {
          id: 1,
          name: 'كريم ب.',
          date: '15 يناير 2026',
          text: 'شاشة هاتفي آيفون 12 كانت مكسورة، تم إصلاحها في 45 دقيقة! سعر مناسب جدًا وعمل دقيق. أنصح بشدة.',
        },
        {
          id: 2,
          name: 'صوفيا ل.',
          date: '3 فبراير 2026',
          text: 'خدمة لا تشوبها شائبة، تشخيص مجاني وتوضيحات واضحة. بطاريتي تدوم أفضل بكثير الآن.',
        },
        {
          id: 3,
          name: 'محمد ر.',
          date: '20 يناير 2026',
          text: 'بعد سقوط، توقف هاتفي عن الشحن. قاموا بتنظيفه وإصلاحه بالكامل في ساعة واحدة. ممتاز!',
        },
      ],
    },
    contact: {
      titlePrefix: 'اتصل ',
      titleHighlight: 'بنا',
      subtitle: 'لديك سؤال؟ مشكلة في هاتفك آيفون؟ نحن هنا لمساعدتك.',
      infoTitle: 'معلومات الاتصال',
      formTitle: 'أرسل لنا رسالة',
      info: {
        addressLabel: 'العنوان',
        addressValue: '7 شارع تونس، الدار البيضاء 20250، المغرب',
        phoneLabel: 'الهاتف',
        phoneValue: '+212 664-671918',
        emailLabel: 'البريد الإلكتروني',
        emailValue: 'contact.electrosmartphone@gmail.com',
        hoursLabel: 'ساعات العمل',
        hoursValue: 'من الإثنين إلى الأحد: 9:00 - 19:00',
      },
      map: {
        expand: 'تكبير',
      },
      form: {
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'اسمك',
        phoneLabel: 'الهاتف',
        phonePlaceholder: '+212 6XX XX XX XX',
        emailLabel: 'البريد الإلكتروني',
        emailPlaceholder: 'بريدك@الإلكتروني.com',
        modelLabel: 'موديل الآيفون',
        modelPlaceholder: 'اختر موديلاً',
        modelOther: 'موديل آخر',
        messageLabel: 'الرسالة',
        messagePlaceholder: 'صف مشكلتك...',
        submit: 'إرسال الرسالة',
        requiredAlert: 'يرجى ملء جميع الحقول المطلوبة',
        successTitle: 'تم إرسال طلبك.',
        successSubtitle1: 'شكرًا لثقتك.',
        successSubtitle2: 'نحن نراجع طلبك وسنعود إليك في أقرب وقت ممكن.',
        notSpecified: 'غير محدد',
        notProvided: 'غير محدد',
      },
      whatsappTemplate: {
        title: 'طلب إصلاح جديد',
        nameField: 'الاسم',
        emailField: 'البريد الإلكتروني',
        phoneField: 'الهاتف',
        serviceField: 'الخدمة المطلوبة',
        messageField: 'الرسالة',
        footer: 'تم الإرسال من موقع Electro Smartphone',
        dateField: 'التاريخ',
      },
    },
    footer: {
      description: 'خبير في إصلاح آيفون بالدار البيضاء. تشخيص مجاني، قطع غيار معتمدة.',
      openNow: 'مفتوح الآن',
      quickLinks: 'روابط سريعة',
      servicesLink: 'الخدمات',
      testimonialsLink: 'التقييمات',
      contactLink: 'اتصل بنا',
      contactTitle: 'اتصل بنا',
      hours: 'الإثنين-الأحد 9ص-7م',
      helpTitle: 'تحتاج مساعدة؟',
      helpSubtitle: 'تواصل معنا للحصول على تشخيص مجاني.',
      helpCta: 'إرسال رسالة',
      rights: 'جميع الحقوق محفوظة.',
    },
  },
} as const

export type Translations = typeof translations.fr