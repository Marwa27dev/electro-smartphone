'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { AnimatedSection } from '../ui/AnimatedSection'
import { useLanguage } from '@/app/lib/i18n/LanguageContext'
import { Smartphone, Battery, Camera, Wrench } from 'lucide-react'

const iconMap = {
  Smartphone,
  Battery,
  Camera,
  Wrench,
}

// L'ordre des icônes correspond à l'ordre des services dans les traductions
const serviceIcons = ['Smartphone', 'Battery', 'Camera', 'Wrench'] as const

// Les images restent indépendantes de la langue
const serviceImages: Record<number, string> = {
  1: '/images/services/ecran.png',
  2: '/images/services/batterie.png',
  3: '/images/services/camera.png',
  4: '/images/services/connectique.png',
}

function Card({
  children,
  className = '',
  image,
}: {
  children: ReactNode
  className?: string
  image?: string
}) {
  return (
    <div
      className={`
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        ${className}
      `}
    >
      {/* Background Image */}
      {image && (
        <>
          <img
            src={image}
            alt=""
            className="
              absolute
              inset-0
              w-full
              h-full
              object-cover
              transition-transform
              duration-700
              group-hover:scale-110
            "
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/30" />
        </>
      )}

      {/* Hover Overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-accent/10 via-transparent to-accent/10 opacity-0"
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  )
}

export function Services() {
  const { t } = useLanguage()

  return (
    <section id="services" className="relative overflow-hidden bg-primary-light/20 py-24 px-4 sm:px-6 lg:px-8">
      
      {/* Background Shapes */}
      <div className="absolute inset-0 opacity-20">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute h-40 w-40 rounded-full bg-accent/10 blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10">
        
        {/* Header */}
        <AnimatedSection type="fade-up" className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl md:text-5xl">
            {t.services.titleLine1}{' '}
            <span className="gradient-text">
              {t.services.titleLine2Highlight}
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-lg text-text-secondary">
            {t.services.subtitle}
          </p>
        </AnimatedSection>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {t.services.items.map((service, index) => {
            const IconComponent = iconMap[serviceIcons[index]]

            return (
              <AnimatedSection
                key={service.id}
                type="fade-up"
                delay={index * 0.1}
              >
                <motion.div
                  whileHover={{
                    y: -10,
                    scale: 1.03,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                  }}
                >
                  <Card
                    image={serviceImages[service.id]}
                    className="group h-[560px]"
                  >
                    <div className="flex h-full flex-col justify-end p-6">

                      {service && (
                        <span className="mb-4 w-fit rounded-full bg-accent/20 px-3 py-1 text-xs text-accent backdrop-blur-md">
                          {service.title}
                        </span>
                      )}

                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/30 backdrop-blur-md">
                        {IconComponent && (
                          <IconComponent className="h-7 w-7 text-accent" />
                        )}
                      </div>

                      <h3 className="mb-3 text-2xl font-bold text-white">
                        {service.title}
                      </h3>

                      <div className="mb-4 h-[2px] w-12 bg-accent" />

                      <p className="mb-6 text-sm leading-relaxed text-white/80">
                        {service.description}
                      </p>

                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-2 text-sm text-white/70"
                          >
                            <span className="text-accent">✦</span>
                            {feature}
                          </li>
                        ))}
                      </ul>

                    </div>
                  </Card>
                </motion.div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}