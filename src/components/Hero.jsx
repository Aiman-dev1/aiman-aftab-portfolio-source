import { ArrowRight, ChevronDown, Download } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'
import ParticleField from './ParticleField'
import heroVisual from '../assets/hero-visual.png'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden bg-grid min-h-[100vh] flex items-center bg-hero-img"
    >
      {/* Particle field background */}
      <ParticleField />

      {/* soft accent glow behind the elements */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-24 right-1/2 sm:right-10 w-96 h-96 rounded-full bg-accent/15 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-10 w-72 h-72 rounded-full bg-accent2/10 blur-[100px]"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1.05fr,0.95fr] gap-14 items-center w-full">
        <div className="z-10">
          <p
            className="font-mono text-sm text-accent tracking-wide mb-4 opacity-0 animate-fade-in-up font-semibold"
            style={{ animationDelay: '0.2s' }}
          >
            Welcome to my portfolio
          </p>
          <h1
            className="font-display font-bold text-5xl sm:text-6xl lg:text-[4rem] leading-[1.1] tracking-tight text-ink text-glow opacity-0 animate-fade-in-up mb-2"
            style={{ animationDelay: '0.4s' }}
          >
            Hi, I&apos;m Aiman.
          </h1>
          <h2
            className="font-display font-semibold text-3xl sm:text-4xl text-gradient opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.5s' }}
          >
            Full-Stack MERN Developer
          </h2>
          <p
            className="mt-6 text-lg sm:text-xl text-muted max-w-xl leading-relaxed opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.6s' }}
          >
            I build modern, responsive, and scalable web applications using JavaScript, React, Node.js, Express, and MongoDB.
          </p>

          <div
            className="mt-10 flex flex-wrap items-center gap-4 opacity-0 animate-fade-in-up"
            style={{ animationDelay: '0.8s' }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent text-bg font-semibold text-sm shadow-glow hover:brightness-110 hover:-translate-y-1 transition-all duration-300"
            >
              View My Projects
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/resume.pdf" // Assuming resume.pdf is in public folder
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-border bg-surface/50 backdrop-blur-sm text-ink font-semibold text-sm hover:border-accent/60 hover:bg-surface hover:-translate-y-1 transition-all duration-300"
            >
              <Download size={18} className="text-muted group-hover:text-accent transition-colors" />
              Download Resume
            </a>
            <div className="flex items-center gap-3 ml-2">
              <a
                href="https://github.com/Aiman-dev1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-border bg-surface/50 backdrop-blur-sm text-muted hover:text-ink hover:border-accent/60 hover:-translate-y-1 hover:shadow-glow transition-all duration-300"
              >
                <SiGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/aiman-aftab"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-border bg-surface/50 backdrop-blur-sm text-muted hover:text-[#0A66C2] hover:border-accent/60 hover:-translate-y-1 hover:shadow-glow transition-all duration-300"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* High-quality generated developer visual */}
        <div
          className="relative opacity-0 animate-fade-in-right z-10 hidden lg:block"
          style={{ animationDelay: '0.5s' }}
        >
          <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-2xl bg-surface/30 backdrop-blur-sm p-2 animate-floatSlow group">
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-accent2/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-2xl" />
            <img 
              src={heroVisual} 
              alt="Developer Workspace Visual" 
              className="w-full h-auto rounded-xl object-cover"
            />
          </div>
        </div>
      </div>

      {/* Scroll-down indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-fade-in-up z-10" style={{ animationDelay: '1.2s' }}>
        <span className="font-mono text-[10px] text-muted tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} className="text-accent animate-bounce-gentle" />
      </div>
    </section>
  )
}
