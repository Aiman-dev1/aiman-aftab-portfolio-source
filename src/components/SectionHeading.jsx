import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <Reveal>
      <p className="font-mono text-xs sm:text-sm text-accent2">
        <span className="text-accent">// </span>
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display font-semibold text-3xl sm:text-4xl tracking-tight text-ink flex items-center gap-4">
        {title}
        <span className="hidden sm:block flex-1 h-px bg-gradient-to-r from-border to-transparent max-w-[200px]" />
      </h2>
      {subtitle && <p className="mt-3 text-muted max-w-2xl">{subtitle}</p>}
    </Reveal>
  )
}
