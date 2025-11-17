import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import { LucideIcon } from 'lucide-react'

interface GlassButtonProps {
  children: React.ReactNode
  icon?: LucideIcon
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  className?: string
}

export const GlassButton: React.FC<GlassButtonProps> = ({ 
  children, 
  icon: Icon,
  onClick,
  variant = 'primary',
  className
}) => {
  const baseClass = variant === 'primary' 
    ? 'glass-button-cyan' 
    : 'glass-button-purple'

  return (
    <motion.button
      className={cn(baseClass, className)}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      {Icon && <Icon size={16} />}
      {children}
    </motion.button>
  )
}