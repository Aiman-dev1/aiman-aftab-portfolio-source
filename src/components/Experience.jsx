import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { experience } from '../data/experience'

export default function Experience() {
  const sectionRef = useRef(null)
  const [fillHeight, setFillHeight] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const onScroll = () => {
      const rect = section.getBoundingClientRect()
      const sectionHeight = rect.height
      const viewportCenter = window.innerHeight * 0.5

      // Calculate how far through the section we are
      const distFromTop = viewportCenter - rect.top
      const progress = Math.max(0, Math.min(1, distFromTop / sectionHeight))
      setFillHeight(progress * 100)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="experience" className="py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="03 — journey"
          title="My Journey"
          subtitle="A timeline of my learning path and growth as a developer."
        />

        <div ref={sectionRef} className="mt-16 relative">
          {/* Timeline line (background) */}
          <div className="hidden md:block timeline-line" />
          {/* Timeline line (filled/animated) */}
          <div
            className="hidden md:block timeline-line-fill"
            style={{ height: `${fillHeight}%` }}
          />

          {/* Mobile line */}
          <div className="md:hidden absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
          <div
            className="md:hidden absolute left-6 top-0 w-0.5 transition-all duration-300"
            style={{
              height: `${fillHeight}%`,
              background: `linear-gradient(180deg, rgb(var(--accent)), rgb(var(--accent-2)))`,
              transform: 'translateX(-0.5px)',
            }}
          />

          <div className="space-y-12 md:space-y-16">
            {experience.map((item, idx) => {
              const isLeft = idx % 2 === 0

              return (
                <Reveal key={idx} delay={idx * 100}>
                  <div className={`relative flex items-start gap-6 md:gap-0 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}>
                    {/* Mobile dot */}
                    <div className="md:hidden flex-shrink-0 mt-1.5">
                      <div className={`timeline-dot ${fillHeight > (idx / experience.length) * 100 ? 'active' : ''}`} />
                    </div>

                    {/* Left/right content */}
                    <div className={`md:w-[calc(50%-2rem)] ${isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                      <span className="inline-block font-mono text-xs text-accent tracking-wide mb-2">
                        {item.year}
                      </span>
                      <h3 className="font-display font-semibold text-lg text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted leading-relaxed">
                        {item.description}
                      </p>
                      <div className={`mt-3 flex flex-wrap gap-1.5 ${isLeft ? 'md:justify-end' : ''}`}>
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-surface2 border border-border text-accent2"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Desktop center dot */}
                    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-1">
                      <div className={`timeline-dot ${fillHeight > (idx / experience.length) * 100 ? 'active' : ''}`} />
                    </div>

                    {/* Spacer for the other side */}
                    <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
