import { useState } from 'react'
import { ExternalLink, Image as ImageIcon } from 'lucide-react'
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
    <section id="projects" className="py-24 sm:py-32 bg-surface2/20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="04 — projects"
          title="Projects"
          subtitle="A selection of MERN stack projects from my GitHub."
        />

        {/* Filter tabs */}
        <Reveal className="mt-12">
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {['All', ...ALL_TECHS.slice(0, 8)].map((tech) => (
              <button
                key={tech}
                onClick={() => setActiveFilter(tech)}
                className={`filter-tab font-mono text-sm px-5 py-2.5 rounded-full border transition-all duration-300 ${
                  activeFilter === tech
                    ? 'active border-accent/40 bg-accent/10 text-accent shadow-glow'
                    : 'border-border bg-surface text-muted hover:text-ink hover:border-accent/40'
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-10">
          {filteredProjects.map((project, i) => (
            <Reveal key={project.name} delay={i * 80} className="h-full">
              <article className="project-card group h-full flex flex-col rounded-2xl border border-border bg-surface overflow-hidden shadow-card hover:border-accent/50 hover:-translate-y-2 transition-all duration-500">
                {/* Image Placeholder Area */}
                <div className="relative w-full h-56 sm:h-64 bg-surface2 border-b border-border flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-accent2/5 group-hover:from-accent/10 group-hover:to-accent2/10 transition-colors duration-500" />
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-3 text-muted/50 group-hover:text-accent/50 transition-colors duration-500">
                      <ImageIcon size={48} strokeWidth={1.5} />
                      <span className="font-mono text-xs uppercase tracking-widest">Project Screenshot</span>
                    </div>
                  )}
                </div>

                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display font-bold text-2xl text-ink group-hover:text-gradient transition-colors">
                      {project.name}
                    </h3>
                  </div>

                  <p className="mt-4 text-base text-muted leading-relaxed flex-1">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs px-3 py-1.5 rounded-full bg-surface2 border border-border text-accent2 group-hover:border-accent/30 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 pt-5 border-t border-border/50 flex flex-wrap items-center gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg bg-surface2 border border-border text-ink hover:text-accent hover:border-accent/40 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <SiGithub size={16} />
                      Source Code
                    </a>
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg bg-accent text-bg hover:brightness-110 transition-all duration-300 hover:-translate-y-0.5 shadow-glow"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-sm font-medium px-4 py-2 text-muted/50 cursor-not-allowed" title="Demo currently unavailable">
                        <ExternalLink size={16} />
                        Live Demo
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
