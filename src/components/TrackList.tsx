import React from 'react'
import { TrackRow } from './TrackRow'
import { GlassPanel } from './GlassPanel'

export const TrackList: React.FC = () => {
  const trackCount = 6

  return (
    <div className="flex-1 overflow-y-auto">
      {/* Timeline Header */}
      <GlassPanel className="p-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-32 text-sm text-text-muted">Track</div>
          <div className="flex-1 text-sm text-text-muted">Timeline</div>
          <div className="flex items-center gap-2 text-sm text-text-muted">Controls</div>
        </div>
      </GlassPanel>

      {/* Track Rows */}
      {Array.from({ length: trackCount }, (_, i) => (
        <TrackRow key={i + 1} trackNumber={i + 1} />
      ))}

      {/* Master Fader Area */}
      <GlassPanel glowColor="cyan" className="p-4 mt-4">
        <div className="flex items-center justify-between">
          <span className="text-text-primary font-semibold">Master</span>
          <div className="flex items-center gap-3">
            <div className="text-sm text-text-muted">Volume</div>
            <div className="w-32 h-2 glass-panel rounded-full relative">
              <div className="absolute left-0 top-0 h-full w-3/4 bg-accent-cyan rounded-full"></div>
            </div>
          </div>
        </div>
      </GlassPanel>
    </div>
  )
}