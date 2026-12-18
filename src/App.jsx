import { useEffect, useState } from 'react'
import { ArrowUpRight, CodeXml, Mail, MapPin, Network } from 'lucide-react'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import About from './Components/About'
import Projects from './Components/Projects'
import Skills from './Components/Skills'
import Experience from './Components/Experience'
import Contact from './Components/Contact'

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light'
    return window.localStorage.getItem('henil-portfolio-theme') || 'light'
  })

  useEffect(() => {
    window.localStorage.setItem('henil-portfolio-theme', theme)
    document.documentElement.style.colorScheme = theme
  }, [theme])

  const ticker = ['Clean interfaces', 'Full stack', 'Machine learning', 'React Native', 'Scalable APIs', 'Thoughtful products']

  return <div className="portfolio min-h-screen overflow-hidden bg-page text-ink selection:bg-accent selection:text-accent-foreground" data-theme={theme}>
    <Navbar theme={theme} onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
    <main><Hero /><About /><Projects /><Skills /><Experience /><Contact /></main>
    <div className="group overflow-hidden border-y border-theme bg-panel-muted py-4" aria-label="Areas of focus">
      <div className="font-mono flex w-max animate-[ticker-scroll_38s_linear_infinite] items-center gap-8 text-[10px] font-semibold uppercase tracking-[.16em] text-ink/75 group-hover:[animation-play-state:paused] sm:gap-12 sm:text-xs">{[...ticker, ...ticker, ...ticker].map((item, i) => <span key={`${item}-${i}`} className="flex items-center gap-8 sm:gap-12">{item}<span className="text-accent">✳</span></span>)}</div>
    </div>
    <footer className="relative overflow-hidden bg-page px-6 pb-7 pt-12 text-ink sm:px-10 lg:px-16 lg:pt-16">
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 border-b border-theme pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_.8fr_1fr]">
        <div><p className="max-w-xs text-xl font-extrabold leading-tight tracking-tight">Full stack developer crafting fast, <em className="font-serif italic text-accent">purposeful</em> products.</p></div>
        <div><p className="font-mono mb-4 text-[9px] uppercase tracking-[.18em] text-muted">Navigate</p><div className="grid gap-2 text-xs"><a href="#about" className="hover:text-accent">About</a><a href="#projects" className="hover:text-accent">Projects</a><a href="#skills" className="hover:text-accent">Skills</a><a href="#experience" className="hover:text-accent">Experience</a><a href="#contact" className="hover:text-accent">Contact</a></div></div>
        <div><p className="font-mono mb-4 text-[9px] uppercase tracking-[.18em] text-muted">Elsewhere</p><div className="grid gap-2 text-xs"><a className="inline-flex items-center gap-1 hover:text-accent" href="https://github.com/Henilshah01" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12} /></a><a className="inline-flex items-center gap-1 hover:text-accent" href="https://linkedin.com/in/henilshah20" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={12} /></a><a className="inline-flex items-center gap-1 hover:text-accent" href="mailto:shahhenil51@gmail.com">Email <ArrowUpRight size={12} /></a></div></div>
        <div><p className="font-mono mb-4 text-[9px] uppercase tracking-[.18em] text-muted">Based in</p><p className="text-xs font-semibold">Ahmedabad, India</p><p className="mt-2 flex items-center gap-2 text-[10px] text-muted"><MapPin size={12} className="text-accent" /> Open to opportunities</p></div>
      </div>
      <div className="mx-auto my-2 max-w-7xl select-none overflow-hidden whitespace-nowrap text-center text-[clamp(3rem,13vw,12.5rem)] font-extrabold leading-[0.95] tracking-[-0.075em] text-[color-mix(in_srgb,var(--ink)_10%,transparent)] transition-all duration-500 hover:scale-[1.02] hover:text-accent/30" aria-hidden="true">Henil Shah</div>
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 pt-5 text-[10px] text-muted sm:flex-row sm:items-center"><p>© {new Date().getFullYear()} Henil Shah · Built with curiosity and code.</p><div className="flex items-center gap-5"><a className="inline-flex items-center gap-1 hover:text-accent" href="#home">Back to top <ArrowUpRight size={12} /></a><a className="flex items-center gap-1 hover:text-accent" href="mailto:shahhenil51@gmail.com" aria-label="Email Henil"><Mail size={14} /></a><a className="flex items-center gap-1 hover:text-accent" href="https://linkedin.com/in/henilshah20" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Network size={14} /></a><a className="flex items-center gap-1 hover:text-accent" href="https://github.com/Henilshah01" target="_blank" rel="noreferrer" aria-label="GitHub"><CodeXml size={14} /></a></div></div>
    </footer>
  </div>
}
