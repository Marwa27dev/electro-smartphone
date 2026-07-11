import { ReactNode } from 'react'

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  glass?: boolean
}

export function Card({ children, className, hover = true, glass = true }: CardProps) {
  return (
    <div className={cn(
      'rounded-2xl p-6 transition-all duration-300',
      glass && 'glass',
      hover && 'card-hover',
      className
    )}>
      {children}
    </div>
  )
}