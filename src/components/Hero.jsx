import { useEffect, useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'
import ParticleField from './ParticleField'

const CODE_LINES = [
  { text: 'const developer = {', indent: 0 },
  { text: "name: 'Aiman Aftab',", indent: 1 },
  { text: "role: 'MERN Stack Developer',", indent: 1 },
  { text: "stack: ['React', 'Node.js', 'Express', 'MongoDB'],", indent: 1 },
  { text: "focus: 'clean, scalable web apps',", indent: 1 },
  { text: "status: 'shipping ✓',", indent: 1 },
  { text: '};', indent: 0 },
]

/** Builds the full multi-line string once, then types through it char by char. */
const FULL_TEXT = CODE_LINES.map((l) => '  '.repeat(l.indent) + l.text).join('\n')

export default function Hero() {
  const [typed, setTyped] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    const id = setInterval(() => {
      i += 1
      setTyped(FULL_TEXT.slice(0, i))
      if (i >= FULL_TEXT.length) {
        clearInterval(id)
        setDone(true)
      }
    }, 22)
    return () => clearInterval(id)
  }, [])

  const renderedLines = typed.split('\n')

  return (
    <section
      id="top"
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden bg-grid min-h-[100vh] flex items-center bg-hero-img"
    >
      {/* Particle field background */}
      <ParticleField />

      {/* soft accent glow behind the editor window */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-24 right-1/2 sm:right-10 w-72 h-72 rounded-full bg-accent/20 blur-[110px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-10 w-56 h-56 rounded-full bg-accent2/10 blur-[100px]"
      />

      {/* Decorative spinning ring */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -right-20 w-96 h-96 border border-accent/10 rounded-full animate-spin-slow"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -left-10 w-64 h-64 border border-accent2/10 rounded-full animate-spin-slow"
        style={{ animationDirection: 'reverse', animationDuration: '30s' }}
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1.05fr,0.95fr] gap-14 items-center w-full">
        <div>
          {/* Stagger animation delay for each element */}
          <p
            className="font-mono text-xs text-accent tracking-wide mb-5 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            <span className="text-accent2">$</span> whoami
          </p>
          <h1
            className="font-display font-semibold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight text-ink text-glow opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.4s' }}
          >
            Hi, I&apos;m{' '}
            <span className="text-gradient">Aiman Aftab</span>
          </h1>
          <p
            className="mt-5 text-lg sm:text-xl text-muted max-w-xl leading-relaxed opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.6s' }}
          >
            MERN Stack Developer building modern and scalable web applications.
          </p>

          <div
            className="mt-9 flex flex-wrap items-center gap-4 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.8s' }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-accent text-bg font-medium text-sm shadow-glow hover:brightness-110 hover:scale-[1.03] transition-all duration-200"
            >
              View My Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="https://github.com/Aiman-dev1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-border bg-surface text-ink font-medium text-sm hover:border-accent/60 hover:scale-[1.03] transition-all duration-200"
            >
              <SiGithub size={16} />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/aiman-aftab"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-border bg-surface text-muted hover:text-accent hover:border-accent/60 hover:scale-[1.08] transition-all duration-200"
            >
              <FaLinkedin size={17} />
            </a>
          </div>
        </div>

        {/* Signature element: a code-editor window typing out who she is */}
        <div
          className="relative opacity-0 animate-fade-in-right"
          style={{ animationDelay: '0.5s' }}
        >
          <div className="rounded-xl border border-border bg-surface shadow-card overflow-hidden animate-floatSlow gradient-border">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
              <span className="ml-3 font-mono text-[12px] text-muted">aiman.dev.js</span>
            </div>
            <pre className="p-6 font-mono text-[13px] sm:text-sm leading-7 min-h-[240px] overflow-x-auto">
              <code>
                {renderedLines.map((line, idx) => (
                  <div key={idx}>
                    <span className="select-none text-muted/50 mr-4">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-ink">{line}</span>
                    {idx === renderedLines.length - 1 && (
                      <span className={`inline-block w-2 h-4 -mb-0.5 ml-0.5 bg-accent ${done ? 'animate-blink' : ''}`} />
                    )}
                  </div>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </div>

      {/* Scroll-down indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
        <span className="font-mono text-[10px] text-muted tracking-widest uppercase">Scroll</span>
        <ChevronDown size={18} className="text-accent animate-bounce-gentle" />
      </div>
    </section>
  )
}
