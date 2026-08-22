import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

/**
 * Floating scroll-to-top button that appears after scrolling down.
 */
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      onClick={scrollUp}
      aria-label="Scroll to top"
      className={`scroll-top-btn w-11 h-11 rounded-xl bg-accent text-bg flex items-center justify-center shadow-glow hover:brightness-110 transition-all ${
        visible ? 'visible' : ''
      }`}
    >
      <ArrowUp size={18} />
    </button>
  )
}
