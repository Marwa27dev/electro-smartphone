'use client'

import { useState, useRef, useEffect } from 'react'
import { Globe, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/app/lib/i18n/LanguageContext'
import { locales, localeNames, localeFlags, type Locale } from '@/app/lib/i18n/translations'

export function LanguageSwitcher({ variant = 'desktop' }: { variant?: 'desktop' | 'mobile' }) {
  const { locale, setLocale } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (l: Locale) => {
    setLocale(l)
    setIsOpen(false)
  }

  if (variant === 'mobile') {
    return (
      <div className="flex items-center justify-center gap-2">
        {locales.map((l) => (
          <button
            key={l}
            onClick={() => handleSelect(l)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-colors ${
              locale === l
                ? 'bg-accent text-white'
                : 'bg-white/10 border border-white/20 text-text-secondary hover:bg-white/20 hover:text-white'
            }`}
          >
            <span>{localeFlags[l]}</span>
            <span>{l.toUpperCase()}</span>
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="relative" ref={ref}>
      {/* --- BOUTON DU SÉLECTEUR (CORRIGÉ) --- */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 hover:bg-white/20 hover:border-white/20 transition-all text-sm text-white"
        aria-label="Changer de langue"
      >
        <Globe className="w-3.5 h-3.5 text-gray-300" />
        <span>{localeFlags[locale]}</span>
        <span className="text-xs font-medium">{locale.toUpperCase()}</span>
      </button>

      {/* --- MENU DÉROULANT (CORRIGÉ) --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-40 rounded-xl bg-[#1a1a1a] border border-[#333333] shadow-2xl overflow-hidden z-50"
          >
            {locales.map((l) => (
              <button
                key={l}
                onClick={() => handleSelect(l)}
                className="w-full flex items-center justify-between gap-2 px-4 py-2.5 text-sm hover:bg-white/10 transition-colors text-left text-white"
              >
                <span className="flex items-center gap-2">
                  <span>{localeFlags[l]}</span>
                  <span className="font-medium">{localeNames[l]}</span>
                </span>
                {locale === l && <Check className="w-3.5 h-3.5 text-[#f97316] shrink-0" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}