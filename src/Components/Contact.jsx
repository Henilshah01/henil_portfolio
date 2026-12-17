import { ArrowUpRight, CodeXml, Mail, Network } from 'lucide-react'
import { Button } from '../components/ui/button'

export default function Contact() {
  return <section id="contact" className="scroll-mt-20 bg-page px-6 py-20 text-ink sm:px-10 lg:px-16 lg:py-28">
    <div className="contact-card relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] px-7 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16">
      <div className="contact-orbit pointer-events-none absolute -right-20 -top-28 size-96 rounded-full border border-black/10" /><div className="contact-orbit pointer-events-none absolute -right-10 -top-18 size-72 rounded-full border border-black/10" />
      <div className="relative z-10"><p className="mono text-[9px] uppercase tracking-[.24em] opacity-65">What’s next?</p><h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[.98] tracking-[-.07em] sm:text-6xl lg:text-7xl">Let’s make<br />something <em className="serif-italic font-medium tracking-[-.04em]">great.</em></h2><div className="mt-8 flex flex-wrap gap-3"><Button href="mailto:shahhenil51@gmail.com" size="lg" className="bg-[#151613] text-white hover:bg-black">Start a conversation <ArrowUpRight size={15} /></Button><a href="mailto:shahhenil51@gmail.com" className="inline-flex h-13 items-center gap-2 rounded-full border border-black/20 px-5 text-xs font-semibold transition hover:bg-black/5">shahhenil51@gmail.com <Mail size={14} /></a></div>
        <div className="mt-10 flex items-center gap-4 border-t border-black/15 pt-5"><a href="https://linkedin.com/in/henilshah20" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold transition hover:opacity-60"><Network size={15} /> LinkedIn <ArrowUpRight size={12} /></a><a href="https://github.com/Henilshah01" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold transition hover:opacity-60"><CodeXml size={15} /> GitHub <ArrowUpRight size={12} /></a></div>
      </div>
    </div>
  </section>
}
