'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { useLanguage } from '@/app/lib/i18n/LanguageContext'

export default function WhatsAppButton() {
  const { t } = useLanguage()
  const phoneNumber = '212664671918'

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(t.common.whatsappMessage)}`

  return (
    <motion.a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        type: 'spring',
        stiffness: 250,
        damping: 20,
      }}
      className="fixed bottom-8 right-8 z-50 group"
    >
      {/* Glow */}
      <div className="absolute inset-0 rounded-full bg-green-500 blur-xl opacity-40 group-hover:opacity-70 transition-all duration-500" />

      {/* Ring Animation */}
      <div className="absolute inset-0 rounded-full border border-green-400/50 animate-ping" />

      {/* Main Button */}
      <motion.div
        whileHover={{
          scale: 1.08,
          rotate: 5,
        }}
        whileTap={{
          scale: 0.95,
        }}
        className="
          relative
          flex
          items-center
          justify-center
          w-16
          h-16
          rounded-full
          bg-gradient-to-br
          from-green-400
          to-green-600
          shadow-[0_8px_30px_rgba(34,197,94,0.4)]
          border
          border-white/20
          backdrop-blur-xl
        "
      >
        <MessageCircle className="w-8 h-8 text-white" />
      </motion.div>

      {/* Tooltip */}
      <div
        className="
          absolute
          right-20
          top-1/2
          -translate-y-1/2
          opacity-0
          group-hover:opacity-100
          transition-all
          duration-300
          pointer-events-none
        "
      >
        <div
          className="
            bg-black/80
            backdrop-blur-xl
            border
            border-white/10
            text-white
            px-4
            py-2
            rounded-xl
            whitespace-nowrap
            shadow-xl
          "
        >
          {t.common.whatsappTooltip}
        </div>
      </div>
    </motion.a>
  )
}