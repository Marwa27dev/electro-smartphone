'use client'

import React from 'react'
import { motion } from 'framer-motion'

type AnimationType = 'fade-up' | 'fade-right' | 'fade-left' | 'zoom-in'

interface AnimatedSectionProps {
  children: React.ReactNode
  type?: AnimationType
  delay?: number
  className?: string
}

/**
 * AnimatedSection
 * Simple reusable wrapper for entrance animations used across the site.
 * - whileInView with viewport once
 * - accepts type, delay and className
 */
export const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  type = 'fade-up',
  delay = 0,
  className = '',
}) => {
  // compute initial transform based on animation type
  let initial: Record<string, any> = { opacity: 0 }
  let animate: Record<string, any> = { opacity: 1, x: 0, y: 0, scale: 1 }

  switch (type) {
    case 'fade-right':
      initial = { opacity: 0, x: -40 }
      break
    case 'fade-left':
      initial = { opacity: 0, x: 40 }
      break
    case 'fade-up':
      initial = { opacity: 0, y: 30 }
      break
    case 'zoom-in':
      initial = { opacity: 0, scale: 0.95, y: 10 }
      break
    default:
      initial = { opacity: 0, y: 20 }
  }

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  )
}