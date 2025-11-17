import React from 'react'
import { cn } from '@/utils/cn'

interface GlassInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  label?: string
  className?: string
}

export const GlassInput: React.FC<GlassInputProps> = ({ 
  value, 
  onChange, 
  placeholder,
  label,
  className
}) => {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {label && (
        <label className="text-text-muted text-sm">{label}</label>
      )}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="glass-input"
      />
    </div>
  )
}