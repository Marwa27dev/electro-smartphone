'use client'
import { motion } from 'framer-motion'
import { useLanguage } from '@/app/lib/i18n/LanguageContext'
import { AnimatedSection } from '../ui/AnimatedSection'
import { Star } from 'lucide-react'

export function Testimonials() {
  const { t } = useLanguage()
  const testimonials = t.testimonials.items

  // Infinite Marquee
  return (
    <section id="testimonials" className="py-24 bg-primary relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection type="fade-up" className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t.testimonials.titlePrefix} <span className="gradient-text">{t.testimonials.titleHighlight}</span> {t.testimonials.titleSuffix}
          </h2>
        </AnimatedSection>

        {/* Infinite Marquee Container */}
        <div className="relative flex overflow-hidden py-10 mask-gradient">
          <motion.div
            className="flex gap-6 min-w-max"
            animate={{ x: "-50%" }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 30,
            }}
          >
            {/* On duplique le tableau pour créer l'effet infini */}
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div key={index} className="w-[350px] flex-shrink-0 glass rounded-2xl p-6 border border-white/5 hover:border-accent/30 transition-colors">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-text-secondary text-sm mb-4">"{testimonial.text}"</p>
                <div className="flex justify-between items-center text-xs text-text-primary">
                  <span className="font-semibold">{testimonial.name}</span>
                  <span className="text-text-secondary">{testimonial.date}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}