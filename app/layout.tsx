import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

import './styles/globals.css'


const inter = Inter({
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Electro Smartphone — Smartphones, accessoires, ordinateurs et réparation à Casablanca',
  description:
    'Smartphones, accessoires, ordinateurs et réparation à Casablanca. Consultez les produits et contactez Electro Smartphone pour un prix, une disponibilité ou un devis.',

  keywords: [
    'réparation iPhone Casablanca',
    'réparation smartphone',
    'smartphones Casablanca',
    'accessoires smartphone Casablanca',
    'ordinateurs Casablanca',
    'Electro Smartphone',
    'changement écran iPhone',
    'changement batterie iPhone',
  ],

  metadataBase: new URL('https://electro-smartphone.netlify.app'),

  icons: {
    icon: '/images/electro-smartphone-logo.png',
    shortcut: '/images/electro-smartphone-logo.png',
  },

  openGraph: {
    title: 'Electro Smartphone — Smartphones, accessoires, ordinateurs et réparation à Casablanca',
    description:
      'Consultez les produits et contactez le magasin à Casablanca pour un prix, une disponibilité ou un devis de réparation.',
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
      <body className={inter.className}>{children}</body>
    </html>
  )
}
