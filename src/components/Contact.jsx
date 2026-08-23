import { ArrowUpRight, Mail, MapPin, Send } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real application, this would send the form data
    alert('Thank you for your message! This form is currently in demo mode.')
  }

  return (
    <section id="contact" className="py-24 sm:py-32 border-t border-border relative overflow-hidden bg-section-img">
      {/* Decorative background blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-10 right-10 w-96 h-96 rounded-full bg-accent/5 blur-[100px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-10 left-10 w-72 h-72 rounded-full bg-accent2/5 blur-[100px]"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading eyebrow="05 — contact" title="Let's Connect" />

        <div className="mt-16 grid lg:grid-cols-[1fr,1.2fr] gap-12 lg:gap-20">
          
          {/* Left Column: Contact Info & CTA */}
          <Reveal className="flex flex-col h-full">
            <h3 className="font-display font-bold text-4xl sm:text-5xl text-ink leading-tight mb-6">
              Let's build something <br />
              <span className="text-gradient">great together.</span>
            </h3>
            <p className="text-lg text-muted leading-relaxed mb-10 max-w-md">
              I'm always open to discussing product design work, software engineering roles, or partnership opportunities.
            </p>

            <div className="space-y-6 mb-12">
              <a href="mailto:aimanaftab.dev@gmail.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-surface2 border border-border flex items-center justify-center text-muted group-hover:text-accent group-hover:border-accent/50 transition-all duration-300">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm font-mono text-muted mb-0.5">Email</p>
                  <p className="text-base font-semibold text-ink group-hover:text-accent transition-colors">aimanaftab.dev@gmail.com</p>
                </div>
              </a>
              
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-surface2 border border-border flex items-center justify-center text-muted group-hover:text-accent group-hover:border-accent/50 transition-all duration-300">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm font-mono text-muted mb-0.5">Location</p>
                  <p className="text-base font-semibold text-ink">Pakistan</p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4 mt-auto">
              <a
                href="https://github.com/Aiman-dev1"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center w-12 h-12 rounded-xl border border-border bg-surface text-muted hover:text-ink hover:border-accent/60 hover:-translate-y-1 hover:shadow-glow transition-all duration-300"
              >
                <SiGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/aiman-aftab"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center w-12 h-12 rounded-xl border border-border bg-surface text-muted hover:text-[#0A66C2] hover:border-accent/60 hover:-translate-y-1 hover:shadow-glow transition-all duration-300"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </Reveal>

          {/* Right Column: Contact Form */}
          <Reveal delay={150}>
            <div className="bg-surface/50 backdrop-blur-xl border border-border p-8 sm:p-10 rounded-3xl shadow-card">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-sm font-medium text-ink">Your Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-surface2 border border-border rounded-xl text-ink focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-medium text-ink">Your Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 bg-surface2 border border-border rounded-xl text-ink focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="subject" className="block text-sm font-medium text-ink">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    placeholder="How can I help you?"
                    className="w-full px-4 py-3 bg-surface2 border border-border rounded-xl text-ink focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-sm font-medium text-ink">Message</label>
                  <textarea 
                    id="message" 
                    rows="5"
                    placeholder="Hello Aiman, I'd like to discuss..."
                    className="w-full px-4 py-3 bg-surface2 border border-border rounded-xl text-ink focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none"
                    required
                  ></textarea>
                </div>
                
                <button 
                  type="submit"
                  className="group w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-accent text-bg font-bold text-base shadow-glow hover:brightness-110 transition-all duration-300"
                >
                  Send Message
                  <Send size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
