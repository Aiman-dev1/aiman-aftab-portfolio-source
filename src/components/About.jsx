import { Code, Layers, Rocket } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { useCountUp } from '../hooks/useCountUp'

const STATS = [
  { label: 'Projects Built', value: 5, suffix: '+', icon: Code },
  { label: 'Technologies', value: 14, suffix: '+', icon: Layers },
  { label: 'Year Experience', value: 1, suffix: '+', icon: Rocket },
]

function StatCard({ stat, delay }) {
  const [ref, count] = useCountUp(stat.value)
  const Icon = stat.icon

  return (
    <Reveal delay={delay}>
      <div ref={ref} className="stat-card group">
        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/20 transition-colors">
          <Icon size={20} className="text-accent" />
        </div>
        <p className="font-display font-bold text-3xl text-ink">
          {count}
          <span className="text-accent">{stat.suffix}</span>
        </p>
        <p className="mt-1 font-mono text-xs text-muted">{stat.label}</p>
      </div>
    </Reveal>
  )
}

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow="01 — about" title="About Me" />

        <Reveal className="mt-8 max-w-3xl">
          <p className="text-lg sm:text-xl leading-relaxed text-muted">
            I&apos;m a <span className="text-ink font-medium">MERN Stack developer</span> who
            enjoys turning ideas into modern, responsive, and user-friendly web applications.
            I work across the full stack &mdash; from building interactive interfaces with{' '}
            <span className="text-ink font-medium">React</span> to designing reliable APIs with{' '}
            <span className="text-ink font-medium">Node.js, Express, and MongoDB</span>.
          </p>
          <p className="mt-5 text-lg sm:text-xl leading-relaxed text-muted">
            I care about clean code, thoughtful UI, and getting the details right, and
            I&apos;m continuously sharpening my software engineering skills as I build toward
            a career as an{' '}
            <span className="text-ink font-medium">Associate Software Engineer</span>.
          </p>
        </Reveal>

        {/* Gradient divider */}
        <div className="mt-12 mb-12 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

        {/* Animated stat counters */}
        <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-2xl mx-auto">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}
