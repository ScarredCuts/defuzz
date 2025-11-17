import React from 'react'
import { cn } from '@/utils/cn'

interface NeonTextProps {
  children: React.ReactNode
  glow?: boolean
  color?: 'cyan' | 'purple'
  className?: string
}

export const NeonText: React.FC<NeonTextProps> = ({ 
  children, 
  glow = false,
  color = 'cyan',
  className
}) => {
  const glowClass = glow 
    ? color === 'cyan' 
      ? 'drop-shadow-[0_0_10px_rgba(0,243,255,0.8)]'
      : 'drop-shadow-[0_0_10px_rgba(192,0,255,0.8)]'
    : ''

  const colorClass = color === 'cyan' 
    ? 'text-accent-cyan' 
    : 'text-accent-purple'

  return (
    <span className={cn(colorClass, glowClass, className)}>
      {children}
    </span>
  )
}