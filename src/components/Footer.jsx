import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'
import { Heart } from 'lucide-react'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="py-12 relative">
      {/* Gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <p className="font-display font-semibold text-lg text-ink">
              aiman<span className="text-accent">.</span>dev
            </p>
            <p className="mt-2 text-sm text-muted max-w-xs">
              MERN Stack Developer building modern, responsive, and user-friendly web applications.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">Quick Links</p>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">Connect</p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Aiman-dev1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-lg border border-border bg-surface flex items-center justify-center text-muted hover:text-accent hover:border-accent/50 hover:-translate-y-0.5 transition-all duration-200"
              >
                <SiGithub size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/aiman-aftab"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-lg border border-border bg-surface flex items-center justify-center text-muted hover:text-accent hover:border-accent/50 hover:-translate-y-0.5 transition-all duration-200"
              >
                <FaLinkedin size={17} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-muted">
          <p className="flex items-center gap-1">
            &copy; {year} Aiman Aftab. Built with <Heart size={12} className="text-accent" /> React &amp; Tailwind CSS.
          </p>
          <p className="text-muted/70">// end of file</p>
        </div>
      </div>
    </footer>
  )
}
