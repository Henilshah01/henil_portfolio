import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { Button } from '../components/ui/button'

const links = [['Home', '#home'], ['About', '#about'], ['Projects', '#projects'], ['Contact', '#contact']]

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const current = entries.find((entry) => entry.isIntersecting)
      if (current) setActive(current.target.id)
    }, { rootMargin: '-38% 0px -52% 0px' })

    links.forEach(([, href]) => {
      const section = document.querySelector(href)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setOpen(false)

  return <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-5">
    <nav className="nav-glass mx-auto flex w-full max-w-[900px] items-center justify-between gap-2 rounded-full border px-2.5 py-2 sm:gap-3 sm:px-3" aria-label="Main navigation">
      <a href="#home" onClick={closeMenu} className="nav-brand flex shrink-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-2" aria-label="Henil Shah home"><span className="hidden text-lg font-bold tracking-tight sm:inline">henil<span className="text-accent">.</span></span></a>

      <div className="hidden items-center gap-1 md:flex">{links.map(([name, href]) => <a key={href} href={href} aria-current={active === href.slice(1) ? 'page' : undefined} className={`nav-link rounded-full px-4 py-2 text-xs font-semibold transition ${active === href.slice(1) ? 'nav-link-active' : ''}`}>{name}</a>)}</div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2"><button onClick={onToggleTheme} className="nav-theme flex size-9 items-center justify-center rounded-full border transition" aria-label={`Switch to ${theme === 'light' ? 'night' : 'day'} mode`} title={`Switch to ${theme === 'light' ? 'night' : 'day'} mode`}>{theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}</button><Button href="#contact" size="sm" className="nav-cta hidden h-9 rounded-full px-4 sm:inline-flex">Say hello <ArrowUpRight size={13} /></Button><button onClick={() => setOpen(!open)} className="nav-menu flex size-9 items-center justify-center rounded-full md:hidden" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X size={17} /> : <Menu size={17} />}</button></div>
    </nav>

    {open && <div className="nav-glass nav-mobile-menu absolute left-4 right-4 top-[calc(100%+8px)] mx-auto grid max-w-[900px] gap-1 rounded-[1.6rem] border p-3 shadow-2xl backdrop-blur-xl md:hidden">{links.map(([name, href]) => <a key={href} href={href} onClick={closeMenu} className={`nav-mobile-link flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold ${active === href.slice(1) ? 'nav-link-active' : ''}`}>{name}<ArrowUpRight size={14} /></a>)}<a href="#skills" onClick={closeMenu} className="nav-mobile-link flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold">Skills<ArrowUpRight size={14} /></a><a href="#experience" onClick={closeMenu} className="nav-mobile-link flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold">Experience<ArrowUpRight size={14} /></a></div>}
  </header>
}
