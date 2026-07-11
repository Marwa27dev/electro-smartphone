import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

import './styles/globals.css'

import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import WhatsAppButton from '@/app/components/ui/WhatsAppButton'
import { LanguageProvider } from '@/app/lib/i18n/LanguageContext'

const inter = Inter({
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Electro Smartphone - Réparation iPhone à Casablanca',
  description:
    'Expert en réparation iPhone à Casablanca. Diagnostic offert, pièces certifiées et réparation rapide à Derb Ghallef.',

  keywords: [
    'réparation iPhone Casablanca',
    'réparation smartphone',
    'Derb Ghallef',
    'Electro Smartphone',
    'changement écran iPhone',
    'changement batterie iPhone',
  ],

  metadataBase: new URL('https://electro-smartphone.netlify.app'),

  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
  },

  openGraph: {
    title: 'Electro Smartphone - Réparation iPhone à Casablanca',
    description:
      'Diagnostic offert, pièces certifiées et réparation rapide.',
    siteName: 'Electro Smartphone',
    locale: 'fr_FR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body
        className={`${inter.className} bg-primary text-text-primary antialiased`}
      >
        <LanguageProvider>
          <Header />

          <main className="min-h-screen">
            {children}
          </main>

          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  )
}