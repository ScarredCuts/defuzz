import React from 'react'
import { cn } from '@/utils/cn'

interface GlassPanelProps {
  children: React.ReactNode
  className?: string
  glowColor?: 'cyan' | 'purple'
}

export const GlassPanel: React.FC<GlassPanelProps> = ({ 
  children, 
  className, 
  glowColor 
}) => {
  const glowClass = glowColor === 'cyan' 
    ? 'glass-panel-cyan' 
    : glowColor === 'purple' 
    ? 'glass-panel-purple' 
    : 'glass-panel'

  return (
    <div className={cn(glowClass, className)}>
      {children}
    </div>
  )
}