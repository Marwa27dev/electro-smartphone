'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { AnimatedSection } from '../ui/AnimatedSection'
import { Button } from '../ui/Button'
import { useLanguage } from '@/app/lib/i18n/LanguageContext'
// J'ai retiré Facebook et Instagram de l'import
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'

// Liste des modèles d'iPhone
const iphoneModels = [
  { value: 'iphone-17-pro-max', label: 'iPhone 17 Pro Max' },
  { value: 'iphone-17-pro', label: 'iPhone 17 Pro' },
  { value: 'iphone-17-plus', label: 'iPhone 17 Plus' },
  { value: 'iphone-17', label: 'iPhone 17' },
  { value: 'iphone-16-pro-max', label: 'iPhone 16 Pro Max' },
  { value: 'iphone-16-pro', label: 'iPhone 16 Pro' },
  { value: 'iphone-16-plus', label: 'iPhone 16 Plus' },
  { value: 'iphone-16', label: 'iPhone 16' },
  { value: 'iphone-15-pro-max', label: 'iPhone 15 Pro Max' },
  { value: 'iphone-15-pro', label: 'iPhone 15 Pro' },
  { value: 'iphone-15-plus', label: 'iPhone 15 Plus' },
  { value: 'iphone-15', label: 'iPhone 15' },
  { value: 'iphone-14-pro-max', label: 'iPhone 14 Pro Max' },
  { value: 'iphone-14-pro', label: 'iPhone 14 Pro' },
  { value: 'iphone-14-plus', label: 'iPhone 14 Plus' },
  { value: 'iphone-14', label: 'iPhone 14' },
  { value: 'iphone-13-pro-max', label: 'iPhone 13 Pro Max' },
  { value: 'iphone-13-pro', label: 'iPhone 13 Pro' },
  { value: 'iphone-13-mini', label: 'iPhone 13 mini' },
  { value: 'iphone-13', label: 'iPhone 13' },
  { value: 'iphone-12-pro-max', label: 'iPhone 12 Pro Max' },
  { value: 'iphone-12-pro', label: 'iPhone 12 Pro' },
  { value: 'iphone-12-mini', label: 'iPhone 12 mini' },
  { value: 'iphone-12', label: 'iPhone 12' },
  { value: 'iphone-11-pro-max', label: 'iPhone 11 Pro Max' },
  { value: 'iphone-11-pro', label: 'iPhone 11 Pro' },
  { value: 'iphone-11', label: 'iPhone 11' },
  { value: 'iphone-xs-max', label: 'iPhone XS Max' },
  { value: 'iphone-xs', label: 'iPhone XS' },
  { value: 'iphone-xr', label: 'iPhone XR' },
  { value: 'iphone-x', label: 'iPhone X' },
  { value: 'iphone-8-plus', label: 'iPhone 8 Plus' },
  { value: 'iphone-8', label: 'iPhone 8' },
  { value: 'iphone-7-plus', label: 'iPhone 7 Plus' },
  { value: 'iphone-7', label: 'iPhone 7' },
  { value: 'iphone-6s-plus', label: 'iPhone 6s Plus' },
  { value: 'iphone-6s', label: 'iPhone 6s' },
  { value: 'iphone-6-plus', label: 'iPhone 6 Plus' },
  { value: 'iphone-6', label: 'iPhone 6' },
  { value: 'iphone-se-3', label: 'iPhone SE (3e génération)' },
  { value: 'iphone-se-2', label: 'iPhone SE (2e génération)' },
  { value: 'iphone-se', label: 'iPhone SE (1re génération)' },
]

export function Contact() {
  const { t, locale } = useLanguage()

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    iphoneModel: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.phone || !formData.message) {
      alert(t.contact.form.requiredAlert)
      return
    }

    const phoneNumber = "212664671918"

    const localeMap = { fr: 'fr-FR', en: 'en-US', ar: 'ar-MA' } as const
    const now = new Date()
    const date = now.toLocaleDateString(localeMap[locale], {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })

    const service = formData.iphoneModel
      ? (iphoneModels.find(m => m.value === formData.iphoneModel)?.label || formData.iphoneModel)
      : t.contact.form.notSpecified

    const wt = t.contact.whatsappTemplate

    const message = `${wt.title}
----------------------------------------

${wt.nameField} : ${formData.name}

${wt.emailField} : ${formData.email || t.contact.form.notProvided}

${wt.phoneField} : ${formData.phone}

${wt.serviceField} : ${service}

${wt.messageField} :
${formData.message}

----------------------------------------
${wt.footer}
${wt.dateField} : ${date}`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank')

    setFormData({
      name: '',
      phone: '',
      email: '',
      message: '',
      iphoneModel: ''
    })

    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: t.contact.info.addressLabel,
      value: t.contact.info.addressValue,
      color: "text-blue-400",
      link: "https://maps.app.goo.gl/W7qn6iGJUTkNc2EK6"
    },
    {
      icon: Phone,
      title: t.contact.info.phoneLabel,
      value: t.contact.info.phoneValue,
      color: "text-green-400"
    },
    {
      icon: Mail,
      title: t.contact.info.emailLabel,
      value: t.contact.info.emailValue,
      color: "text-purple-400"
    },
    {
      icon: Clock,
      title: t.contact.info.hoursLabel,
      value: t.contact.info.hoursValue,
      color: "text-orange-400"
    }
  ]

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-primary-light/20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-40 left-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-accent-light/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto relative z-10">
        <AnimatedSection type="fade-up" className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            {t.contact.titlePrefix}<span className="gradient-text">{t.contact.titleHighlight}</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <AnimatedSection type="fade-right" delay={0.2}>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-6">{t.contact.infoTitle}</h3>

              {contactInfo.map((info, index) => {
                const IconComponent = info.icon
                return (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, x: 10 }}
                    className="glass rounded-2xl p-6 border border-white/5 hover:border-accent/30 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-xl bg-white/5 ${info.color}`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{info.title}</h4>
                        <p className="text-text-secondary text-sm">{info.value}</p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}

              {/* Map */}
              <div className="glass rounded-2xl p-6 border border-white/5 overflow-hidden">
                <div className="aspect-video rounded-xl overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.486945825387!2d-7.6340222!3d33.592667899999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d370b24808cd%3A0x106206e309181b54!2sPERFECT%20DATA!5e0!3m2!1sfr!2sma!4v1781994414145!5m2!1sfr!2sma"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-xl"
                    title={t.contact.info.addressValue}
                  />
                </div>
                <div className="flex justify-between items-center mt-3 px-1">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span className="text-sm text-text-secondary">{t.contact.info.addressValue}</span>
                  </div>
                  <a
                    href="https://maps.app.goo.gl/W7qn6iGJUTkNc2EK6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-accent hover:text-accent-light transition-colors"
                  >
                    {t.contact.map.expand}
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection type="fade-left" delay={0.4}>
            <div className="glass rounded-2xl p-8 border border-white/5">
              <h3 className="text-2xl font-bold mb-6">{t.contact.formTitle}</h3>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                  <h4 className="text-xl font-semibold mb-2">{t.contact.form.successTitle}</h4>
                  <p className="text-text-secondary">{t.contact.form.successSubtitle1}</p>
                  <p className="text-text-secondary mt-2">{t.contact.form.successSubtitle2}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">{t.contact.form.nameLabel}</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-accent focus:outline-none transition-colors text-white placeholder-text-secondary"
                      placeholder={t.contact.form.namePlaceholder}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">{t.contact.form.phoneLabel}</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-accent focus:outline-none transition-colors text-white placeholder-text-secondary"
                        placeholder={t.contact.form.phonePlaceholder}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">{t.contact.form.emailLabel}</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-accent focus:outline-none transition-colors text-white placeholder-text-secondary"
                        placeholder={t.contact.form.emailPlaceholder}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">{t.contact.form.modelLabel}</label>
                    <div className="relative">
                      <select
                        name="iphoneModel"
                        value={formData.iphoneModel}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-white/10 focus:border-accent focus:outline-none transition-colors appearance-none cursor-pointer"
                        style={{
                          backgroundColor: '#1a1a2e',
                          color: '#ffffff'
                        }}
                      >
                        <option value="" style={{ backgroundColor: '#1a1a2e', color: '#888888' }}>
                          {t.contact.form.modelPlaceholder}
                        </option>

                        {iphoneModels.map((model) => (
                          <option
                            key={model.value}
                            value={model.value}
                            style={{ backgroundColor: '#1a1a2e', color: '#ffffff' }}
                          >
                            {model.label}
                          </option>
                        ))}

                        <option value="autre" style={{ backgroundColor: '#1a1a2e', color: '#ffffff' }}>
                          {t.contact.form.modelOther}
                        </option>
                      </select>
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">{t.contact.form.messageLabel}</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-accent focus:outline-none transition-colors text-white placeholder-text-secondary resize-none"
                      placeholder={t.contact.form.messagePlaceholder}
                    />
                  </div>

                  <button type="submit" className="w-full">
                    <Button variant="primary" size="lg" className="w-full" icon={<Send className="w-5 h-5" />}>
                      {t.contact.form.submit}
                    </Button>
                  </button>

                  {/* --- SECTION RÉSEAUX SOCIAUX (AVEC ICÔNES SVG INTÉGRÉES) --- */}
                  <div className="pt-4 mt-2 border-t border-white/5">
                    <p className="text-center text-xs text-text-secondary mb-3">
                      {"Suivez-nous pour ne rien rater !"}
                    </p>
                    <div className="flex items-center justify-center gap-3">
                      <motion.a
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        href="https://www.facebook.com/Electro.smartphonee?mibextid=wwXIfr&rdid=ERo1DRViPgeqz9Tk&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1JjJRAL7pB%2F%3Fmibextid%3DwwXIfr%26utm_source%3Dig%26utm_medium%3Dsocial%26utm_content%3" // Remplacez par votre lien
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-[#1877F2]/20 hover:border-[#1877F2]/50 transition-all text-white text-xs"
                      >
                        {/* Icône Facebook SVG */}
                        <svg className="w-4 h-4 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                        <span>Facebook</span>
                      </motion.a>
                      
                      <motion.a
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        href="https://www.instagram.com/electro_smartphone1/" // Remplacez par votre lien
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-[#E4405F]/20 hover:border-[#E4405F]/50 transition-all text-white text-xs"
                      >
                        {/* Icône Instagram SVG */}
                        <svg className="w-4 h-4 text-[#E4405F]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                        <span>Instagram</span>
                      </motion.a>
                    </div>
                  </div>
                  {/* --- FIN SECTION RÉSEAUX SOCIAUX --- */}

                </form>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}