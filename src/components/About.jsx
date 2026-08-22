import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow="01 — about" title="About Me" />

        <Reveal className="mt-8 max-w-3xl">
          <p className="text-lg sm:text-xl leading-relaxed text-muted">
            I&apos;m a <span className="text-ink font-medium">MERN Stack developer</span> who
            enjoys turning ideas into modern, responsive, and user-friendly web applications.
            I work across the full stack &mdash; from building interactive interfaces with{' '}
            <span className="text-ink font-medium">React</span> to designing reliable APIs with{' '}
            <span className="text-ink font-medium">Node.js, Express, and MongoDB</span>.
          </p>
          <p className="mt-5 text-lg sm:text-xl leading-relaxed text-muted">
            I care about clean code, thoughtful UI, and getting the details right, and
            I&apos;m continuously sharpening my software engineering skills as I build toward
            a career as an{' '}
            <span className="text-ink font-medium">Associate Software Engineer</span>.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
