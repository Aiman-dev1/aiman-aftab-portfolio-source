import { ExternalLink } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="03 — projects"
          title="Projects"
          subtitle="A selection of MERN stack projects from my GitHub."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={i * 60} className="h-full">
              <article className="group h-full flex flex-col rounded-xl border border-border bg-surface p-6 shadow-card hover:border-accent/50 hover:-translate-y-1 transition-all">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-semibold text-lg text-ink">
                    {project.name}
                  </h3>
                  <span className="font-mono text-[11px] text-muted shrink-0 mt-1">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                <p className="mt-3 text-sm text-muted leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2 py-1 rounded-md bg-surface2 border border-border text-accent2"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors"
                  >
                    <SiGithub size={15} />
                    Code
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:brightness-110 transition-colors"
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
