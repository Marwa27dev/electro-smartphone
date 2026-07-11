'use client'
import { useRef, useState, ReactNode, MouseEvent } from 'react'
import { motion } from 'framer-motion'

/* Local helper to combine class names (replaces '@/lib/utils' import) */
function cn(...inputs: Array<string | false | null | undefined>) {
  return inputs.filter(Boolean).join(' ')
}

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
  href?: string
  icon?: ReactNode
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className,
  onClick,
  href,
  icon,
}: ButtonProps) {
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null)

  // Effet Magnétique (Magnetic Button)
  const handleMouseMove = (e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * 0.2
    const y = (e.clientY - rect.top - rect.height / 2) * 0.2
    setCoords({ x, y })
  }

  const handleMouseLeave = () => {
    setCoords({ x: 0, y: 0 })
    setIsHovered(false)
  }

  const variants = {
    primary: 'bg-gradient-to-r from-accent to-accent-light text-white shadow-lg shadow-accent/20',
    secondary: 'glass hover:bg-white/20 text-white',
    outline: 'border-2 border-accent text-accent hover:bg-accent hover:text-white',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const classes = cn(
    'relative inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-300 overflow-hidden',
    variants[variant],
    sizes[size],
    className
  )

  // Effet Ripple (pour le clic)
  const [ripples, setRipples] = useState<{x: number, y: number, id: number}[]>([])
  const handleRipple = (e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const id = Date.now()
    setRipples(prev => [...prev, { x, y, id }])
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 600)
    onClick?.()
  }

  const Comp = href ? 'a' : 'button'

  return (
    <Comp
      href={href}
      ref={ref as any} // Pour éviter une erreur type incompatibilité, ou utilisez 'forwardRef'
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={handleRipple}
      className={classes}
      style={{ transform: isHovered ? `translate(${coords.x}px, ${coords.y}px)` : 'translate(0, 0)' }}
    >
      {/* Effet Shine Sweep (Glow au survol) */}
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: isHovered ? '100%' : '-100%' }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      />

      {/* Effet Ripple */}
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-white/30 animate-ripple"
          style={{
            left: ripple.x - 25,
            top: ripple.y - 25,
            width: 50,
            height: 50,
          }}
        />
      ))}

      {icon && <span className="relative z-10">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </Comp>
  )
}