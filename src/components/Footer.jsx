export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="py-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-muted">
        <p>
          &copy; {year} Aiman Aftab. Built with React &amp; Tailwind CSS.
        </p>
        <p className="text-muted/70">// end of file</p>
      </div>
    </footer>
  )
}
