import { ArrowDown, ArrowUpRight, Code2, MapPin } from 'lucide-react'
import { Button } from "./ui/button";
import dayScene from '../assets/hero-day.webp'
import nightScene from '../assets/hero-night.webp'

export default function Hero() {
  return <section id="home" className="relative isolate flex min-h-[760px] scroll-mt-20 items-center justify-center overflow-hidden bg-[#397c9b] px-6 pb-24 pt-32 text-center text-white sm:min-h-[850px] sm:px-10 lg:min-h-[94svh]">
    <img src={dayScene} alt="" aria-hidden="true" className="absolute inset-0 -z-10 size-full object-cover object-[center_46%] opacity-100 transition-opacity duration-800 ease-in-out [[data-theme=dark]_&]:opacity-0" fetchPriority="high" />
    <img src={nightScene} alt="" aria-hidden="true" className="absolute inset-0 -z-10 size-full object-cover object-[center_46%] opacity-0 transition-opacity duration-800 ease-in-out [[data-theme=dark]_&]:opacity-100" />
    <div className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,rgba(10,28,45,0.2),rgba(10,26,42,0.1)_42%,rgba(37,25,31,0.18))] transition-[background] duration-800 ease-in-out [[data-theme=dark]_&]:bg-[linear-gradient(180deg,rgba(9,13,21,0.14),rgba(12,17,27,0.08)_45%,rgba(20,15,19,0.22))]" />
    <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(rgba(255,255,255,0.38)_0.6px,transparent_0.8px)] bg-[length:5px_5px] opacity-8 mix-blend-soft-light" />
    <div className="relative z-2 mx-auto w-full max-w-6xl">
      <p className="font-mono mb-6 flex items-center justify-center gap-2 text-[9px] font-medium uppercase tracking-[.25em] text-white/85 sm:text-[11px]"><span className="size-1.5 rounded-full bg-[#f7b187] shadow-[0_0_16px_rgba(247,177,135,.8)]" /> Full stack developer <span className="opacity-60">/</span> Ahmedabad, India</p>
      <h1 className="mx-auto max-w-[1100px] text-[clamp(3rem,11.5vw,4.5rem)] font-extrabold leading-[1.05] tracking-[-0.078em] text-white drop-shadow-[0_4px_24px_rgba(16,24,38,0.2)] sm:text-[clamp(3.5rem,8.3vw,8.4rem)] sm:leading-[0.99]"><span className="align-[0.18em] text-[0.46em] font-semibold tracking-[-0.045em] sm:text-[0.42em]">Hi, I’m</span> <span className="font-serif italic font-medium tracking-[-0.06em] text-[#ffe3cf]">Henil Shah</span><br /><span className="mt-[0.12em] inline-block text-[0.68em] tracking-[-0.065em] sm:text-[0.7em]">a Full-Stack Developer.</span></h1>
      <p className="text-balance mx-auto mt-7 max-w-2xl text-sm leading-7 text-white/95 drop-shadow sm:text-base sm:leading-8">I build thoughtful web and mobile products, pairing clean interfaces with dependable full-stack engineering.</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3"><Button href="#projects" size="lg" className="bg-[#171915]! text-white! shadow-[0_12px_30px_rgba(20,18,15,0.22)] hover:bg-[#2a2b25]!">View selected work <ArrowUpRight size={15} /></Button><Button href="#contact" variant="dark" size="lg" className="border-white/60 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20">Start a conversation <ArrowUpRight size={15} /></Button></div>
      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] font-medium text-white/80"><span className="inline-flex items-center gap-2"><Code2 size={13} /> React · Node · React Native</span><span className="hidden size-1 rounded-full bg-white/60 sm:block" /><span className="inline-flex items-center gap-2"><MapPin size={13} /> Ahmedabad, Gujarat</span></div>
    </div>
    <a href="#about" className="font-mono absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/30 bg-black/10 px-4 py-2 text-[9px] uppercase tracking-[.18em] text-white/85 backdrop-blur-sm transition hover:bg-black/20"><ArrowDown size={12} /> Scroll to explore</a>
    <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-0 h-28 bg-gradient-to-t from-black/15 to-transparent" />
  </section>
}
