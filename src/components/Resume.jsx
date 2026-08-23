import { Download, FileText } from 'lucide-react'
import Reveal from './Reveal'

export default function Resume() {
  return (
    <section id="resume" className="py-24 sm:py-32 relative overflow-hidden bg-surface/20">
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10 text-center">
        <Reveal>
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-surface border border-border shadow-card mb-8">
            <FileText size={32} className="text-accent" />
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-ink mb-6">
            Ready to hire your next <span className="text-gradient">developer?</span>
          </h2>
          <p className="text-lg text-muted mb-10 max-w-2xl mx-auto leading-relaxed">
            I'm currently looking for new opportunities. Download my resume to see a detailed overview of my skills, experience, and educational background.
          </p>
          
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-accent text-bg font-bold text-lg shadow-glow hover:brightness-110 hover:-translate-y-1 transition-all duration-300"
          >
            <Download size={20} className="transition-transform group-hover:translate-y-0.5" />
            Download Resume (PDF)
          </a>
          
          <p className="mt-8 font-mono text-xs text-muted/70">
            * Ensure you place your real resume.pdf in the /public folder
          </p>
        </Reveal>
      </div>
    </section>
  )
}
