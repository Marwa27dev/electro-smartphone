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

type Statistic = { value: string; label: string }
type TranslatedTestimonial = { id: number; name: string; date: string; text: string }
type RepairInformation = { title: string; description: string }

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
      openNow: 'Appeler le magasin',
      whatsappMessage:
        'Bonjour, je souhaite obtenir des informations concernant la réparation de mon téléphone.',
      whatsappTooltip: "Besoin d'aide ?",
    },
    hero: {},
    services: {
      titleLine1: 'Nos Services',
      titleLine2Highlight: 'de Réparation',
      subtitle:
        'Décrivez la panne et indiquez le modèle de votre appareil pour demander un devis.',
      items: [
        {
          id: 1,
          title: "Changement d'Écran",
          description:
            "Écran fissuré ou problème tactile ? Indiquez le modèle de votre téléphone pour demander un devis.",
          features: [] as string[],
        },
        {
          id: 2,
          title: 'Changement de Batterie',
          description:
            "Autonomie réduite ou arrêts inattendus ? Décrivez les symptômes au magasin.",
          features: [] as string[],
        },
        {
          id: 3,
          title: 'Réparation Caméra',
          description: 'Caméra floue, autofocus défectueux ou lentille endommagée ?',
          features: [] as string[],
        },
        {
          id: 4,
          title: 'Nettoyage & Connectique',
          description:
            'Un problème de charge ou de connexion ? Décrivez la panne et indiquez le modèle de votre appareil.',
          features: [] as string[],
        },
      ],
    },
    about: {
      titlePrefix: 'Votre demande',
      titleHighlight: 'de réparation',
      titleSuffix: '',
      subtitle: 'Indiquez le modèle de votre appareil et décrivez la panne pour demander un devis.',
      features: [] as RepairInformation[],
      stats: [] as Statistic[],
    },
    testimonials: {
      titlePrefix: 'Ce que nos',
      titleHighlight: 'clients',
      titleSuffix: 'disent',
      items: [] as TranslatedTestimonial[],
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
        hoursValue: 'Horaires à confirmer par téléphone',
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
        successTitle: 'Votre message est prêt pour WhatsApp.',
        successSubtitle1: 'Merci de votre confiance.',
        successSubtitle2:
          'Confirmez l’envoi dans WhatsApp pour transmettre votre demande.',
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
      description: 'Smartphones, accessoires, ordinateurs et réparation à Casablanca.',
      openNow: 'Appeler le magasin',
      quickLinks: 'Liens rapides',
      servicesLink: 'Services',
      testimonialsLink: 'Avis',
      contactLink: 'Contact',
      contactTitle: 'Contact',
      hours: 'Horaires à confirmer par téléphone',
      helpTitle: "Besoin d'aide ?",
      helpSubtitle: 'Décrivez votre panne pour demander un devis.',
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
      openNow: 'Call the shop',
      whatsappMessage: 'Hello, I would like information about repairing my phone.',
      whatsappTooltip: 'Need help?',
    },
    hero: {},
    services: {
      titleLine1: 'Our Repair',
      titleLine2Highlight: 'Services',
      subtitle: 'Describe the issue and provide your device model to request a quote.',
      items: [
        {
          id: 1,
          title: 'Screen Replacement',
          description:
            'Cracked screen or a touch issue? Provide your phone model to request a quote.',
          features: [] as string[],
        },
        {
          id: 2,
          title: 'Battery Replacement',
          description: 'Short battery life or unexpected shutdowns? Describe the symptoms to the shop.',
          features: [] as string[],
        },
        {
          id: 3,
          title: 'Camera Repair',
          description: 'Blurry camera, faulty autofocus, or damaged lens?',
          features: [] as string[],
        },
        {
          id: 4,
          title: 'Cleaning & Connectors',
          description: 'Charging or connection issue? Describe the fault and provide your device model.',
          features: [] as string[],
        },
      ],
    },
    about: {
      titlePrefix: 'Your',
      titleHighlight: 'repair enquiry',
      titleSuffix: '',
      subtitle: 'Provide your device model and describe the issue to request a quote.',
      features: [] as RepairInformation[],
      stats: [] as Statistic[],
    },
    testimonials: {
      titlePrefix: 'What our',
      titleHighlight: 'customers',
      titleSuffix: 'say',
      items: [] as TranslatedTestimonial[],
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
        hoursValue: 'Please call to confirm opening hours',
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
        successTitle: 'Your message is ready for WhatsApp.',
        successSubtitle1: 'Thank you for your trust.',
        successSubtitle2: 'Confirm sending in WhatsApp to submit your enquiry.',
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
      description: 'Smartphones, accessories, computers and repairs in Casablanca.',
      openNow: 'Call the shop',
      quickLinks: 'Quick Links',
      servicesLink: 'Services',
      testimonialsLink: 'Reviews',
      contactLink: 'Contact',
      contactTitle: 'Contact',
      hours: 'Please call to confirm opening hours',
      helpTitle: 'Need help?',
      helpSubtitle: 'Describe the issue to request a quote.',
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
      openNow: 'اتصل بالمتجر',
      whatsappMessage: 'السلام عليكم، أرغب في الحصول على معلومات بخصوص إصلاح هاتفي.',
      whatsappTooltip: 'تحتاج مساعدة؟',
    },
    hero: {},
    services: {
      titleLine1: 'خدماتنا',
      titleLine2Highlight: 'في الإصلاح',
      subtitle: 'صف العطل واذكر طراز جهازك لطلب عرض سعر.',
      items: [
        {
          id: 1,
          title: 'تغيير الشاشة',
          description: 'شاشة مكسورة أو مشكلة في اللمس؟ اذكر طراز هاتفك لطلب عرض سعر.',
          features: [] as string[],
        },
        {
          id: 2,
          title: 'تغيير البطارية',
          description: 'نفاد سريع للبطارية أو توقف مفاجئ؟ صف الأعراض للمتجر.',
          features: [] as string[],
        },
        {
          id: 3,
          title: 'إصلاح الكاميرا',
          description: 'كاميرا غير واضحة، تركيز تلقائي معطل أو عدسة متضررة؟',
          features: [] as string[],
        },
        {
          id: 4,
          title: 'تنظيف ومنافذ الشحن',
          description: 'مشكلة في الشحن أو الاتصال؟ صف العطل واذكر طراز جهازك.',
          features: [] as string[],
        },
      ],
    },
    about: {
      titlePrefix: 'طلب',
      titleHighlight: 'إصلاح جهازك',
      titleSuffix: '',
      subtitle: 'اذكر طراز جهازك وصف العطل لطلب عرض سعر.',
      features: [] as RepairInformation[],
      stats: [] as Statistic[],
    },
    testimonials: {
      titlePrefix: 'ما يقوله',
      titleHighlight: 'عملاؤنا',
      titleSuffix: '',
      items: [] as TranslatedTestimonial[],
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
        hoursValue: 'يرجى الاتصال لتأكيد ساعات العمل',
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
        successTitle: 'رسالتك جاهزة لواتساب.',
        successSubtitle1: 'شكرًا لثقتك.',
        successSubtitle2: 'أكد الإرسال في واتساب لإرسال طلبك.',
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
      description: 'هواتف ذكية وإكسسوارات وحواسيب وإصلاح في الدار البيضاء.',
      openNow: 'اتصل بالمتجر',
      quickLinks: 'روابط سريعة',
      servicesLink: 'الخدمات',
      testimonialsLink: 'التقييمات',
      contactLink: 'اتصل بنا',
      contactTitle: 'اتصل بنا',
      hours: 'يرجى الاتصال لتأكيد ساعات العمل',
      helpTitle: 'تحتاج مساعدة؟',
      helpSubtitle: 'صف العطل لطلب عرض سعر.',
      helpCta: 'إرسال رسالة',
      rights: 'جميع الحقوق محفوظة.',
    },
  },
} as const

export type Translations = typeof translations.fr