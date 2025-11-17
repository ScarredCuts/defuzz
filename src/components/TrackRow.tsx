import React from 'react'
import { motion } from 'framer-motion'
import { GlassPanel } from './GlassPanel'
import { GlassButton } from './GlassButton'
import { Volume2, Maximize2, Trash2 } from 'lucide-react'

interface TrackRowProps {
  trackNumber: number
  className?: string
}

export const TrackRow: React.FC<TrackRowProps> = ({ trackNumber, className }) => {
  const isOdd = trackNumber % 2 === 1
  const glowColor = isOdd ? 'cyan' : 'purple'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: trackNumber * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className={className}
    >
      <GlassPanel glowColor={glowColor} className="p-3 mb-2">
        <div className="flex items-center gap-3">
          {/* Track Name */}
          <input
            type="text"
            defaultValue={`Track ${trackNumber}`}
            className="glass-input w-32 text-sm"
          />
          
          {/* Timeline Area */}
          <div className="flex-1 h-12 glass-panel rounded flex items-center px-3">
            <span className="text-text-muted text-sm">Timeline Area</span>
          </div>
          
          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Volume */}
            <div className="p-2 glass-panel rounded">
              <Volume2 size={14} className="text-text-muted" />
            </div>
            
            {/* Pan */}
            <div className="p-2 glass-panel rounded">
              <Maximize2 size={14} className="text-text-muted" />
            </div>
            
            {/* Solo Button */}
            <GlassButton variant="primary" className="px-2 py-1 text-xs">
              S
            </GlassButton>
            
            {/* Mute Button */}
            <GlassButton variant="secondary" className="px-2 py-1 text-xs">
              M
            </GlassButton>
            
            {/* Delete Button */}
            <GlassButton variant="secondary" className="p-1">
              <Trash2 size={12} />
            </GlassButton>
          </div>
        </div>
      </GlassPanel>
    </motion.div>
  )
}