import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleCopy = () => {
    navigator.clipboard?.writeText('shahhenil51@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}${form.phone ? `\nPhone: ${form.phone}` : ''}\n\n${form.message}`
    )
    window.location.href = `mailto:shahhenil51@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-page px-6 py-20 text-ink sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-[10px] uppercase tracking-[.22em] text-accent">05 / Contact</p>
        <h2 className="mt-4 text-4xl font-extrabold leading-[.98] tracking-[-.06em] sm:text-6xl lg:text-7xl">
          Let’s make <em className="font-serif italic font-medium tracking-[-.04em] text-accent">something great.</em>
        </h2>

        <div className="mt-8 flex flex-col justify-between gap-4 border-b border-theme pb-8 sm:flex-row sm:items-end">
          <p className="max-w-md text-sm leading-6 text-muted">
            Always open to new opportunities, collaborations and interesting conversations. Drop me a message — I’ll get back within 24 hours.
          </p>
          <span className="font-mono inline-flex items-center gap-2 text-[10px] uppercase tracking-[.2em] text-accent">
            <span className="size-1.5 rounded-full bg-accent" /> Available now
          </span>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div className="flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[.2em] text-muted">— Write to</p>
              <div className="mt-3 flex items-center gap-3">
                <a href="mailto:shahhenil51@gmail.com" className="text-xl font-extrabold tracking-tight hover:text-accent sm:text-2xl">
                  shahhenil51@gmail.com
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex size-8 items-center justify-center rounded-full border border-theme text-muted transition hover:border-ink hover:text-ink"
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="mt-8 divide-y divide-theme border-y border-theme">
                <a href="tel:+917984361588" className="flex items-center justify-between py-3.5 text-xs transition hover:text-accent">
                  <span className="font-mono text-[10px] uppercase tracking-[.18em] text-muted">Phone</span>
                  <span className="inline-flex items-center gap-1.5 font-medium">+91 7984361588 <ArrowUpRight size={13} /></span>
                </a>
                <a href="https://github.com/Henilshah01" target="_blank" rel="noreferrer" className="flex items-center justify-between py-3.5 text-xs transition hover:text-accent">
                  <span className="font-mono text-[10px] uppercase tracking-[.18em] text-muted">GitHub</span>
                  <span className="inline-flex items-center gap-1.5 font-medium">github.com/Henilshah01 <ArrowUpRight size={13} /></span>
                </a>
                <a href="https://linkedin.com/in/henilshah20" target="_blank" rel="noreferrer" className="flex items-center justify-between py-3.5 text-xs transition hover:text-accent">
                  <span className="font-mono text-[10px] uppercase tracking-[.18em] text-muted">LinkedIn</span>
                  <span className="inline-flex items-center gap-1.5 font-medium">linkedin.com/in/henilshah20 <ArrowUpRight size={13} /></span>
                </a>
                <div className="flex items-center justify-between py-3.5 text-xs">
                  <span className="font-mono text-[10px] uppercase tracking-[.18em] text-muted">Location</span>
                  <span className="font-medium">Ahmedabad, IN</span>
                </div>
              </div>
            </div>

            <p className="text-xs leading-6 text-muted">
              Open to full-time roles, internships and freelance projects. Response time is typically within 24 hours.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-8">
            <div>
              <label htmlFor="contact-name" className="font-mono block text-xs uppercase tracking-[.2em] text-muted">
                01 — Name <span className="text-accent">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                className="mt-2.5 w-full border-b border-theme bg-transparent py-3.5 text-base text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none"
              />
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-email" className="font-mono block text-xs uppercase tracking-[.2em] text-muted">
                  02 — Email <span className="text-accent">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@email.com"
                  className="mt-2.5 w-full border-b border-theme bg-transparent py-3.5 text-base text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="font-mono block text-xs uppercase tracking-[.2em] text-muted">
                  03 — Phone <span className="lowercase opacity-70">(optional)</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  className="mt-2.5 w-full border-b border-theme bg-transparent py-3.5 text-base text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="font-mono block text-xs uppercase tracking-[.2em] text-muted">
                04 — Message <span className="text-accent">*</span>
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project, idea, or just say hello..."
                className="mt-2.5 w-full resize-none border-b border-theme bg-transparent py-3.5 text-base text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-sm text-muted">
                {sent ? 'Opening your email client...' : 'I reply to every message personally.'}
              </p>
              <button
                type="submit"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-page transition hover:opacity-85"
              >
                Send message <Send size={14} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
