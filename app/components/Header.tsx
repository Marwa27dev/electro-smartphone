'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'
import { Button } from './ui/Button'
import { LanguageSwitcher } from './ui/LanguageSwitcher'
import { motion } from 'framer-motion'
import { useLanguage } from '@/app/lib/i18n/LanguageContext'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useLanguage()

  const navigation = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.testimonials, href: '#testimonials' },
    { name: t.nav.contact, href: '#contact' },
  ]

  // Numéro WhatsApp
  const phoneNumber = "212664671918"
  const whatsappLink = `https://wa.me/${phoneNumber}`

return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo avec image uniquement */}
          <Link href="/" className="flex items-center shrink-0">
            <img 
              src="/images/logoElectro.png" 
              alt="Electro Smartphone Logo" 
              className="h-7 md:h-9 w-auto"
            />
          </Link>

          {/* Navigation Desktop - Centrée */}
          <div className="hidden md:flex items-center justify-center gap-6 flex-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-text-secondary hover:text-white transition-colors duration-200 text-sm"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Sélecteur de langue + Bouton WhatsApp Desktop - À droite */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <LanguageSwitcher variant="desktop" />
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="primary" size="sm" className="text-xs py-1.5 px-3" icon={<Phone className="w-3.5 h-3.5" />}>
                {t.common.callCta}
              </Button>
            </a>
          </div>

          {/* Burger Menu Mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-text-primary shrink-0"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{ height: isOpen ? 'auto' : 0 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-3 space-y-3 border-t border-white/10">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block text-text-secondary hover:text-white transition-colors text-center text-sm"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            <div className="flex justify-center py-1">
              <LanguageSwitcher variant="mobile" />
            </div>

            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4"
              onClick={() => setIsOpen(false)}
            >
              <Button variant="primary" size="sm" className="w-full text-xs py-1.5" icon={<Phone className="w-3.5 h-3.5" />}>
                {t.common.callCta}
              </Button>
            </a>
          </div>
        </motion.div>
      </nav>
    </header>
  )
}