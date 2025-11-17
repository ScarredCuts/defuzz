import React from 'react'
import { motion } from 'framer-motion'
import { GlassPanel } from './components/GlassPanel'
import { GlassButton } from './components/GlassButton'
import { GlassInput } from './components/GlassInput'
import { NeonText } from './components/NeonText'
import { TrackList } from './components/TrackList'
import { Play, Pause, Square, Sparkles, ChevronLeft } from 'lucide-react'

function App() {
  const [projectName, setProjectName] = React.useState('Untitled Project')
  const [bpm, setBpm] = React.useState('120')
  const [isPlaying, setIsPlaying] = React.useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false)

  return (
    <div className="h-screen flex flex-col bg-background-dark">
      {/* Header/Toolbar */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="h-20 glass-panel border-b border-white/20 px-6 flex items-center justify-between"
      >
        {/* Left: Project Title */}
        <div className="flex-1 max-w-xs">
          <GlassInput
            value={projectName}
            onChange={setProjectName}
            className="text-lg"
          />
        </div>

        {/* Center: Transport Controls */}
        <div className="flex items-center gap-4">
          <GlassButton
            icon={isPlaying ? Pause : Play}
            onClick={() => setIsPlaying(!isPlaying)}
            variant="primary"
          >
            {isPlaying ? 'Pause' : 'Play'}
          </GlassButton>
          <GlassButton
            icon={Square}
            onClick={() => setIsPlaying(false)}
            variant="secondary"
          >
            Stop
          </GlassButton>
          <div className="flex items-center gap-2">
            <span className="text-text-muted text-sm">BPM:</span>
            <GlassInput
              value={bpm}
              onChange={setBpm}
              className="w-20 text-sm"
            />
          </div>
        </div>

        {/* Right: Branding */}
        <div className="flex-1 flex justify-end">
          <NeonText glow color="cyan" className="text-xl font-bold">
            defuzz
          </NeonText>
        </div>
      </motion.header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Track Panel */}
        <motion.main
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="flex-1 p-4 overflow-hidden"
        >
          <TrackList />
        </motion.main>

        {/* Defuzz Agent Sidebar */}
        <motion.aside
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className={`${sidebarCollapsed ? 'w-12' : 'w-80'} transition-all duration-300 p-4`}
        >
          <GlassPanel glowColor="purple" className="h-full p-4">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between mb-4">
              {!sidebarCollapsed && (
                <div className="flex items-center gap-2">
                  <Sparkles className="text-accent-purple" size={20} />
                  <NeonText glow color="purple" className="text-lg font-semibold">
                    Defuzz Agent
                  </NeonText>
                </div>
              )}
              <GlassButton
                icon={sidebarCollapsed ? ChevronLeft : undefined}
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                variant="secondary"
                className="p-2"
              >
                {sidebarCollapsed ? '' : 'Collapse'}
              </GlassButton>
            </div>

            {!sidebarCollapsed && (
              <>
                {/* Suggestions Panel */}
                <div className="mb-6">
                  <h3 className="text-text-primary text-sm font-semibold mb-3">
                    AI Suggestions
                  </h3>
                  <GlassPanel className="p-3 h-32">
                    <p className="text-text-muted text-sm">
                      AI-powered composition suggestions will appear here...
                    </p>
                  </GlassPanel>
                </div>

                {/* Settings Area */}
                <div>
                  <h3 className="text-text-primary text-sm font-semibold mb-3">
                    Settings
                  </h3>
                  <GlassPanel className="p-3">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-text-muted text-sm">Auto-suggest</span>
                        <div className="w-10 h-6 glass-panel rounded-full relative">
                          <div className="absolute left-1 top-1 w-4 h-4 bg-accent-cyan rounded-full"></div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-text-muted text-sm">AI Mode</span>
                        <select className="glass-input text-sm w-24">
                          <option>Smart</option>
                          <option>Creative</option>
                          <option>Basic</option>
                        </select>
                      </div>
                    </div>
                  </GlassPanel>
                </div>
              </>
            )}
          </GlassPanel>
        </motion.aside>
      </div>
    </div>
  )
}

export default App