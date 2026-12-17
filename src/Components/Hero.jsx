import { ArrowDown, ArrowUpRight, Code2, MapPin } from 'lucide-react'
import { Button } from '../components/ui/button'
import dayScene from '../assets/hero-day.webp'
import nightScene from '../assets/hero-night.webp'

export default function Hero() {
  return <section id="home" className="hero-clouds relative isolate flex min-h-[760px] scroll-mt-20 items-center justify-center overflow-hidden px-6 pb-24 pt-32 text-center text-white sm:min-h-[850px] sm:px-10 lg:min-h-[94svh]">
    <img src={dayScene} alt="" aria-hidden="true" className="hero-background hero-background-day" fetchPriority="high" />
    <img src={nightScene} alt="" aria-hidden="true" className="hero-background hero-background-night" />
    <div className="hero-overlay pointer-events-none absolute inset-0 -z-10" />
    <div className="hero-grain pointer-events-none absolute inset-0 z-0" />
    <div className="hero-content mx-auto max-w-6xl">
      <p className="mono mb-6 flex items-center justify-center gap-2 text-[9px] font-medium uppercase tracking-[.25em] text-white/85 sm:text-[11px]"><span className="size-1.5 rounded-full bg-[#f7b187] shadow-[0_0_16px_rgba(247,177,135,.8)]" /> Full stack developer <span className="opacity-60">/</span> Ahmedabad, India</p>
      <h1 className="hero-title drop-shadow-[0_4px_24px_rgba(16,24,38,.2)]"><span className="hero-intro">Hi, I’m</span> <span className="hero-name">Henil Shah</span><br /><span className="hero-role">a Full-Stack Developer.</span></h1>
      <p className="hero-copy mx-auto mt-7 max-w-2xl text-sm leading-7 text-white/95 drop-shadow sm:text-base sm:leading-8">I build thoughtful web and mobile products, pairing clean interfaces with dependable full-stack engineering.</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3"><Button href="#projects" size="lg" className="hero-primary">View selected work <ArrowUpRight size={15} /></Button><Button href="#contact" variant="dark" size="lg" className="border-white/60 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20">Start a conversation <ArrowUpRight size={15} /></Button></div>
      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] font-medium text-white/80"><span className="inline-flex items-center gap-2"><Code2 size={13} /> React · Node · React Native</span><span className="hidden size-1 rounded-full bg-white/60 sm:block" /><span className="inline-flex items-center gap-2"><MapPin size={13} /> Ahmedabad, Gujarat</span></div>
    </div>
    <a href="#about" className="mono absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/30 bg-black/10 px-4 py-2 text-[9px] uppercase tracking-[.18em] text-white/85 backdrop-blur-sm transition hover:bg-black/20"><ArrowDown size={12} /> Scroll to explore</a>
    <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-0 h-28 bg-gradient-to-t from-black/15 to-transparent" />
  </section>
}
