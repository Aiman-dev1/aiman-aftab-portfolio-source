import { Code, Layers, Rocket, User } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { useCountUp } from '../hooks/useCountUp'

const STATS = [
  { label: 'Projects Built', value: 10, suffix: '+', icon: Code },
  { label: 'Technologies', value: 14, suffix: '+', icon: Layers },
  { label: 'Year Experience', value: 1, suffix: '+', icon: Rocket },
]

function StatCard({ stat, delay }) {
  const [ref, count] = useCountUp(stat.value)
  const Icon = stat.icon

  return (
    <Reveal delay={delay}>
      <div ref={ref} className="stat-card group h-full">
        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
          <Icon size={24} className="text-accent" />
        </div>
        <p className="font-display font-bold text-4xl text-ink">
          {count}
          <span className="text-accent">{stat.suffix}</span>
        </p>
        <p className="mt-2 font-mono text-sm text-muted">{stat.label}</p>
      </div>
    </Reveal>
  )
}

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 relative bg-surface2/30">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow="01 — about" title="About Me" />

        <div className="mt-12 grid lg:grid-cols-[1fr,1.5fr] gap-12 items-center">
          {/* Profile Image Area */}
          <Reveal delay={100} className="relative mx-auto lg:mx-0 w-64 h-64 sm:w-80 sm:h-80">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-accent to-accent2 rotate-3 opacity-20 blur-lg" />
            <div className="absolute inset-0 rounded-2xl border-2 border-accent/30 translate-x-4 translate-y-4" />
            <div className="relative w-full h-full rounded-2xl bg-surface border border-border shadow-card overflow-hidden flex items-center justify-center group">
              {/* Fallback avatar if no image is provided yet */}
              <User size={80} className="text-muted/50 group-hover:scale-110 transition-transform duration-500" />
              {/* 
                TODO: Replace this placeholder with an actual image
                <img src="/path/to/profile.jpg" alt="Aiman" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" /> 
              */}
            </div>
          </Reveal>

          {/* About Text */}
          <Reveal delay={200}>
            <h3 className="font-display font-semibold text-2xl text-ink mb-6">
              Engineering solutions through code.
            </h3>
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              <p>
                I hold a <span className="text-ink font-medium">Master's degree in Computer Science</span> and have completed rigorous training in <span className="text-ink font-medium">MERN Stack Development</span>. My academic background and hands-on training have equipped me with a strong foundation in software engineering principles and modern web technologies.
              </p>
              <p>
                I specialize in turning complex problems into elegant, scalable, and responsive web applications. I work across the full stack &mdash; designing reliable APIs with <span className="text-ink font-medium">Node.js, Express, and MongoDB</span>, and building interactive, user-focused interfaces with <span className="text-ink font-medium">React and Tailwind CSS</span>.
              </p>
              <p>
                I care deeply about clean code architecture, thoughtful UI design, and delivering seamless user experiences. I'm currently seeking opportunities to bring my skills to a dynamic team as a Full-Stack Developer.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Gradient divider */}
        <div className="mt-20 mb-16 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        {/* Animated stat counters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}
