'use client'
import Link from 'next/link'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/app/lib/i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  // Numéro WhatsApp
  const phoneNumber = "212664671918"
  const whatsappLink = `https://wa.me/${phoneNumber}`

  return (
    <footer className="bg-primary-dark border-t border-white/5 py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated Gradient Footer Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent" />
      
      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
            <Link href="/" className="flex items-center gap-2 text-xl font-bold mb-4">
              <span className="gradient-text">Electro</span>
              <span>Smartphone</span>
            </Link>
            <p className="text-text-secondary text-sm mb-4 max-w-xs">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-3 text-sm text-text-secondary">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              {t.footer.openNow}
            </div>
          </motion.div>

          {/* Liens rapides */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h3 className="font-semibold mb-4">{t.footer.quickLinks}</h3>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li><Link href="/services" className="hover:text-accent transition-colors">{t.footer.servicesLink}</Link></li>
              <li><Link href="/#avis" className="hover:text-accent transition-colors">{t.footer.testimonialsLink}</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">{t.footer.contactLink}</Link></li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h3 className="font-semibold mb-4">{t.footer.contactTitle}</h3>
            <ul className="space-y-3 text-text-secondary text-sm">
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                {t.contact.info.addressValue}
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  {t.contact.info.phoneValue}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-accent flex-shrink-0" />
                {t.footer.hours}
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                <a 
                  href="mailto:contact.electrosmartphone@gmail.com"
                  className="hover:text-accent transition-colors"
                >
                  {t.contact.info.emailValue}
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Section CTA (comme sur la maquette) */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h3 className="font-semibold mb-4">{t.footer.helpTitle}</h3>
            <p className="text-text-secondary text-sm mb-4">{t.footer.helpSubtitle}</p>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 rounded-full glass hover:bg-white/10 transition-colors text-sm"
            >
              {t.footer.helpCta}
            </a>
          </motion.div>
        </div>

        <div className="border-t border-white/5 mt-12 pt-8 text-center text-text-secondary text-xs">
          © 2026 Electro Smartphone - {t.footer.rights}
        </div>
      </div>
    </footer>
  )
}