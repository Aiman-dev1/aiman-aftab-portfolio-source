import { useEffect, useState } from 'react'
import { Terminal } from 'lucide-react'

/**
 * Sleek loading screen with animated logo and dots.
 * Fades out after content is ready.
 */
export default function Preloader({ onComplete }) {
  const [exit, setExit] = useState(false)

  useEffect(() => {
    // Wait for fonts & a minimum display time, whichever is longer
    const minDelay = new Promise((r) => setTimeout(r, 1600))
    const fontsReady = document.fonts?.ready || Promise.resolve()

    Promise.all([minDelay, fontsReady]).then(() => {
      setExit(true)
      setTimeout(() => onComplete?.(), 500) // match CSS transition duration
    })
  }, [onComplete])

  return (
    <div className={`preloader ${exit ? 'exit' : ''}`}>
      <div className="flex items-center gap-3 mb-8">
        <span className="w-12 h-12 rounded-xl bg-surface2 border border-border flex items-center justify-center text-accent">
          <Terminal size={24} strokeWidth={2.2} />
        </span>
        <span className="font-display font-semibold text-2xl text-ink tracking-tight">
          aiman<span className="text-accent">.</span>dev
        </span>
      </div>

      <div className="preloader-dots">
        <span />
        <span />
        <span />
      </div>

      <p className="mt-6 font-mono text-xs text-muted">Loading portfolio...</p>
    </div>
  )
}
