import { useEffect, useState } from 'react'
import { Menu, X, Sun, Moon, Terminal } from 'lucide-react'

const LINKS = [
  { label: 'about', href: '#about' },
  { label: 'skills', href: '#skills' },
  { label: 'experience', href: '#experience' },
  { label: 'projects', href: '#projects' },
  { label: 'resume', href: '#resume' },
  { label: 'contact', href: '#contact' },
]

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)

      // Scroll progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0
      setScrollProgress(progress)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Active section detection
  useEffect(() => {
    const sectionIds = LINKS.map((l) => l.href.replace('#', ''))
    const observers = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id)
          }
        },
        { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  const handleNavClick = () => setOpen(false)

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-bg/80 backdrop-blur-md border-b border-border shadow-sm' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a
            href="#top"
            className="flex items-center gap-2 font-display font-semibold text-ink tracking-tight group"
          >
            <span className="w-8 h-8 rounded-lg bg-surface2 border border-border flex items-center justify-center text-accent group-hover:shadow-glow transition-shadow duration-300">
              <Terminal size={16} strokeWidth={2.2} />
            </span>
            <span>
              aiman<span className="text-accent">.</span>dev
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-7 font-mono text-[13px] text-muted">
              {LINKS.map((link) => {
                const sectionId = link.href.replace('#', '')
                const isActive = activeSection === sectionId
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={`relative hover:text-accent transition-colors before:content-['//_'] before:text-accent2/70 ${
                        isActive ? 'nav-link-active' : ''
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent rounded-full" />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="w-9 h-9 rounded-lg border border-border bg-surface hover:border-accent/60 flex items-center justify-center text-ink transition-all duration-200 hover:scale-105 hover:shadow-glow"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="w-9 h-9 rounded-lg border border-border bg-surface flex items-center justify-center text-ink"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              className="w-9 h-9 rounded-lg border border-border bg-surface flex items-center justify-center text-ink"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="md:hidden border-t border-border bg-bg/95 backdrop-blur-md mobile-menu-enter">
            <ul className="px-5 py-4 flex flex-col gap-1 font-mono text-sm">
              {LINKS.map((link, idx) => {
                const sectionId = link.href.replace('#', '')
                const isActive = activeSection === sectionId
                return (
                  <li
                    key={link.href}
                    className="opacity-0 animate-fade-in-up"
                    style={{ animationDelay: `${idx * 60}ms` }}
                  >
                    <a
                      href={link.href}
                      onClick={handleNavClick}
                      className={`block py-2.5 transition-colors ${
                        isActive ? 'text-accent' : 'text-muted hover:text-accent'
                      }`}
                    >
                      <span className="text-accent2/70">// </span>
                      {link.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </header>
    </>
  )
}
