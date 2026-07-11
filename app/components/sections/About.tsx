'use client'

import { motion } from 'framer-motion'
import { AnimatedSection } from '../ui/AnimatedSection'
import { useLanguage } from '@/app/lib/i18n/LanguageContext'
import { Shield, Clock, Award, Users, CheckCircle, Zap } from 'lucide-react'

// L'ordre des icônes/couleurs correspond à l'ordre des features dans les traductions
const featureIcons = [Shield, Clock, Award, Users, CheckCircle, Zap]
const featureColors = [
  'text-blue-400',
  'text-green-400',
  'text-yellow-400',
  'text-purple-400',
  'text-red-400',
  'text-orange-400',
]

export function About() {
  const { t } = useLanguage()

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-primary relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent-light/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto relative z-10">
        <AnimatedSection type="fade-up" className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            {t.about.titlePrefix} <span className="gradient-text">{t.about.titleHighlight}</span> {t.about.titleSuffix}
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            {t.about.subtitle}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.about.features.map((feature, index) => {
            const IconComponent = featureIcons[index]
            return (
              <AnimatedSection key={index} type="fade-up" delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="h-full"
                >
                  <div className="glass rounded-2xl p-8 h-full border border-white/5 hover:border-accent/30 transition-colors group">
                    <div className={`mb-4 inline-block p-4 rounded-2xl bg-white/5 ${featureColors[index]} group-hover:bg-accent/10 transition-all duration-300`}>
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                    <p className="text-text-secondary text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            )
          })}
        </div>

        {/* Stats Section */}
        <AnimatedSection type="fade-up" delay={0.6} className="mt-20">
          <div className="glass rounded-3xl p-8 md:p-12 border border-white/5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {t.about.stats.map((stat, index) => (
                <div key={index}>
                  <motion.div
                    className="text-4xl md:text-5xl font-bold gradient-text mb-2"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  >
                    {stat.value}
                  </motion.div>
                  <p className="text-text-secondary text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}