import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { skills } from '../data/skills'

const GROUPS = ['Frontend', 'Backend', 'Database', 'Tools']

function SkillCard({ skill, delay }) {
  const Icon = skill.icon

  return (
    <Reveal delay={delay}>
      <div
        className="group flex items-center justify-center gap-3 px-5 py-4 rounded-xl border border-border bg-surface hover:border-accent/50 hover:-translate-y-1.5 transition-all duration-300 shadow-card w-full"
      >
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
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
          <Icon size={20} style={{ color: skill.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-sm font-semibold text-ink block group-hover:text-accent transition-colors">{skill.name}</span>
        </div>
      </div>
    </Reveal>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 bg-surface/40 border-y border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="02 — skills"
          title="Technical Skills"
          subtitle="Tools and technologies I use to build full-stack web applications."
        />

        <div className="mt-16 space-y-12">
          {GROUPS.map((group, gi) => (
            <div key={group}>
              <h3 className="font-mono text-sm tracking-widest text-muted mb-6 flex items-center gap-4">
                <span className="text-accent2/70">//</span> {group}
                <span className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {skills
                  .filter((s) => s.group === group)
                  .map((skill, i) => (
                    <SkillCard
                      key={skill.name}
                      skill={skill}
                      delay={gi * 50 + i * 40}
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
