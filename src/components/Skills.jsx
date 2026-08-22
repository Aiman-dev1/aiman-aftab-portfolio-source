import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { skills } from '../data/skills'

const GROUPS = ['Frontend', 'Backend', 'Tools']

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
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
                {group}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills
                  .filter((s) => s.group === group)
                  .map((skill, i) => {
                    const Icon = skill.icon
                    return (
                      <Reveal key={skill.name} delay={gi * 60 + i * 40}>
                        <div
                          className="group flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-border bg-surface hover:border-accent/50 hover:-translate-y-0.5 transition-all shadow-card"
                        >
                          <Icon size={18} style={{ color: skill.color }} className="shrink-0" />
                          <span className="text-sm font-medium text-ink">{skill.name}</span>
                        </div>
                      </Reveal>
                    )
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
