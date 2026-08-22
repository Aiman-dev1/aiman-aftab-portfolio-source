import { ArrowUpRight } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-28 bg-surface/40 border-y border-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow="04 — contact" title="Let's Connect" />

        <Reveal className="mt-6 max-w-2xl">
          <p className="text-lg text-muted leading-relaxed">
            I&apos;m open to Associate Software Engineer / MERN Stack Developer roles and
            collaboration opportunities. Feel free to reach out on GitHub or LinkedIn.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-9 flex flex-wrap gap-4">
          <a
            href="https://github.com/Aiman-dev1"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-border bg-surface text-ink font-medium text-sm hover:border-accent/60 transition-colors"
          >
            <SiGithub size={17} />
            github.com/Aiman-dev1
            <ArrowUpRight size={14} className="text-muted group-hover:text-accent transition-colors" />
          </a>
          <a
            href="https://www.linkedin.com/in/aiman-aftab"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-accent text-bg font-medium text-sm shadow-glow hover:brightness-110 transition-all"
          >
            <FaLinkedin size={17} />
            linkedin.com/in/aiman-aftab
            <ArrowUpRight size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
