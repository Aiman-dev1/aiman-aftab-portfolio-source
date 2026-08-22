import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { projects } from '../data/projects'

// Derive unique tech tags for filtering
const ALL_TECHS = [...new Set(projects.flatMap((p) => p.tech))]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.tech.includes(activeFilter))

  return (
    <section id="projects" className="py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="04 — projects"
          title="Projects"
          subtitle="A selection of MERN stack projects from my GitHub."
        />

        {/* Filter tabs */}
        <Reveal className="mt-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {['All', ...ALL_TECHS.slice(0, 8)].map((tech) => (
              <button
                key={tech}
                onClick={() => setActiveFilter(tech)}
                className={`filter-tab font-mono text-xs px-3 py-1.5 rounded-lg border transition-all duration-200 ${
                  activeFilter === tech
                    ? 'active border-accent/40 bg-accent/10 text-accent'
                    : 'border-border bg-surface text-muted hover:text-ink hover:border-accent/30'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, i) => (
            <Reveal key={project.name} delay={i * 80} className="h-full">
              <article className="project-card group h-full flex flex-col rounded-xl border border-border bg-surface p-6 shadow-card hover:border-accent/50 hover:-translate-y-1.5 transition-all duration-300">
                {/* Project number & name */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-colors">
                      <span className="font-mono text-sm font-bold text-accent">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-lg text-ink group-hover:text-gradient transition-colors">
                      {project.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-sm text-muted leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2 py-1 rounded-md bg-surface2 border border-border text-accent2 group-hover:border-accent/20 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-border/50 flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-all duration-200 hover:translate-x-0.5"
                  >
                    <SiGithub size={15} />
                    Code
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:brightness-110 transition-all duration-200 hover:translate-x-0.5"
                    >
                      <ExternalLink size={15} />
                      Live Demo
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
