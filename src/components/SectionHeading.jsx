import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <Reveal>
      <p className="font-mono text-xs sm:text-sm text-accent2">
        <span className="text-accent">// </span>
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display font-semibold text-3xl sm:text-4xl tracking-tight text-ink">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-muted max-w-2xl">{subtitle}</p>}
    </Reveal>
  )
}
