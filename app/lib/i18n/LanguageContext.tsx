'use client'

import React, { createContext, useContext, useEffect, useState, useMemo } from 'react'
import { translations, localeDir, locales, type Locale, type Translations } from './translations'

interface LanguageContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Translations
  dir: 'ltr' | 'rtl'
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

const STORAGE_KEY = 'electro-smartphone-locale'

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'fr'

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored && locales.includes(stored as Locale)) {
      return stored as Locale
    }
  } catch {
    // localStorage indisponible (ex: navigation privée) -> on ignore
  }

  // Détection de la langue du navigateur en repli
  const browserLang = window.navigator.language?.slice(0, 2)
  if (browserLang === 'ar') return 'ar'
  if (browserLang === 'en') return 'en'

  return 'fr'
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('fr')
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setLocaleState(getInitialLocale())
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return

    document.documentElement.lang = locale
    document.documentElement.dir = localeDir[locale]

    try {
      window.localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      // ignore
    }
  }, [locale, isMounted])

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale)
  }

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      t: translations[locale] as Translations,
      dir: localeDir[locale],
    }),
    [locale]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage doit être utilisé à l’intérieur de <LanguageProvider>')
  }
  return context
}