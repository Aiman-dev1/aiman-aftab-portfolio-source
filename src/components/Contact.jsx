import { ArrowUpRight, Mail, MapPin, Briefcase } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const CONTACT_CARDS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'Get in touch',
    href: 'mailto:aimanaftab.dev@gmail.com',
    color: '#EA4335',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Pakistan',
    href: null,
    color: '#34A853',
  },
  {
    icon: Briefcase,
    label: 'Status',
    value: 'Open to opportunities',
    href: null,
    color: '#6E7AF0',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-28 border-y border-border relative overflow-hidden bg-section-img">
      {/* Decorative background blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-10 right-10 w-48 h-48 rounded-full bg-accent/5 blur-[80px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-10 left-10 w-36 h-36 rounded-full bg-accent2/5 blur-[80px]"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow="05 — contact" title="Let's Connect" />

        <Reveal className="mt-6 max-w-2xl">
          <p className="text-lg text-muted leading-relaxed">
            I&apos;m open to Associate Software Engineer / MERN Stack Developer roles and
            collaboration opportunities. Feel free to reach out!
          </p>
        </Reveal>

        {/* Contact info cards */}
        <div className="mt-10 grid sm:grid-cols-3 gap-4">
          {CONTACT_CARDS.map((card, i) => {
            const Icon = card.icon
            const Tag = card.href ? 'a' : 'div'
            const linkProps = card.href
              ? { href: card.href, target: card.href.startsWith('http') ? '_blank' : undefined, rel: card.href.startsWith('http') ? 'noopener noreferrer' : undefined }
              : {}

            return (
              <Reveal key={card.label} delay={i * 80}>
                <Tag
                  {...linkProps}
                  className="contact-card block rounded-xl border border-border bg-surface p-5 shadow-card"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                    style={{ backgroundColor: `${card.color}15` }}
                  >
                    <Icon size={20} style={{ color: card.color }} />
                  </div>
                  <p className="font-mono text-xs text-muted mb-1">{card.label}</p>
                  <p className="text-sm font-medium text-ink">{card.value}</p>
                </Tag>
              </Reveal>
            )
          })}
        </div>

        {/* Social links with enhanced styling */}
        <Reveal delay={200} className="mt-10">
          <div className="gradient-border inline-block">
            <div className="flex flex-wrap gap-4 p-6 rounded-[inherit] bg-surface">
              <a
                href="https://github.com/Aiman-dev1"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-border bg-surface2 text-ink font-medium text-sm hover:border-accent/60 hover:-translate-y-0.5 transition-all duration-200"
              >
                <SiGithub size={17} className="group-hover:scale-110 transition-transform" />
                github.com/Aiman-dev1
                <ArrowUpRight size={14} className="text-muted group-hover:text-accent transition-colors" />
              </a>
              <a
                href="https://www.linkedin.com/in/aiman-aftab"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-accent text-bg font-medium text-sm shadow-glow hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200"
              >
                <FaLinkedin size={17} className="group-hover:scale-110 transition-transform" />
                linkedin.com/in/aiman-aftab
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
