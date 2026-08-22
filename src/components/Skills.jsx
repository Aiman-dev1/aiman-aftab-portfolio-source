import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { skills } from '../data/skills'

const GROUPS = ['Frontend', 'Backend', 'Tools']

function SkillCard({ skill, delay, groupIndex }) {
  const Icon = skill.icon
  const [inView, setInView] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Reveal delay={delay}>
      <div
        ref={ref}
        className="group flex flex-col gap-3 px-4 py-4 rounded-xl border border-border bg-surface hover:border-accent/50 hover:-translate-y-1 transition-all duration-300 shadow-card min-w-[140px]"
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
            style={{
              backgroundColor: `${skill.color}15`,
              boxShadow: `0 0 0 0 ${skill.color}00`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = `0 0 16px 2px ${skill.color}40`
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = `0 0 0 0 ${skill.color}00`
            }}
          >
            <Icon size={18} style={{ color: skill.color }} />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-sm font-medium text-ink block">{skill.name}</span>
            <span className="font-mono text-[10px] text-muted">{skill.proficiency}%</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="skill-progress-track">
          <div
            className="skill-progress-fill"
            style={{
              width: inView ? `${skill.proficiency}%` : '0%',
              transitionDelay: `${delay + 200}ms`,
            }}
          />
        </div>
      </div>
    </Reveal>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-28 bg-surface/40 border-y border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="02 — skills"
          title="Technical Skills"
          subtitle="Tools and technologies I use to build full-stack web applications."
        />

        <div className="mt-12 space-y-10">
          {GROUPS.map((group, gi) => (
            <div key={group}>
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted mb-4 flex items-center gap-3">
                {group}
                <span className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                {skills
                  .filter((s) => s.group === group)
                  .map((skill, i) => (
                    <SkillCard
                      key={skill.name}
                      skill={skill}
                      delay={gi * 60 + i * 40}
                      groupIndex={gi}
                    />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
