import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { Button } from './ui/button'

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
    <nav className="mx-auto flex w-full max-w-225 items-center justify-between gap-2 rounded-full border border-white/22 bg-[#0f1c2b]/78 px-2.5 py-2 text-white shadow-[0_14px_44px_rgba(10,18,28,0.2)] backdrop-blur-[18px] [[data-theme=dark]_&]:border-white/15 [[data-theme=dark]_&]:bg-[#0c0e14]/82 sm:gap-3 sm:px-3" aria-label="Main navigation">
      <a href="#home" onClick={closeMenu} className="flex shrink-0 items-center gap-2.5 rounded-full py-1 pl-3 pr-2 text-white sm:pl-2" aria-label="Henil Shah home"><span className="text-lg font-bold tracking-tight">Henil<span className="text-accent">.</span></span></a>

      <div className="hidden items-center gap-1 md:flex">{links.map(([name, href]) => <a key={href} href={href} aria-current={active === href.slice(1) ? 'page' : undefined} className={`rounded-full px-4 py-2 text-xs font-semibold transition ${active === href.slice(1) ? 'bg-white/16 text-white' : 'text-white/70 hover:bg-white/8 hover:text-white'}`}>{name}</a>)}</div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2"><button onClick={onToggleTheme} className="flex size-9 items-center justify-center rounded-full border border-white/22 bg-white/4 text-white transition hover:bg-white/14" aria-label={`Switch to ${theme === 'light' ? 'night' : 'day'} mode`} title={`Switch to ${theme === 'light' ? 'night' : 'day'} mode`}>{theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}</button><Button href="#contact" size="sm" className="hidden h-9 rounded-full bg-white px-4 text-[#151821] hover:bg-[#f1eee8] sm:inline-flex">Say hello <ArrowUpRight size={13} /></Button><button onClick={() => setOpen(!open)} className="flex size-9 items-center justify-center rounded-full bg-white text-[#171a20] hover:bg-[#f1eee8] md:hidden" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X size={17} /> : <Menu size={17} />}</button></div>
    </nav>

    {open && <div className="absolute left-4 right-4 top-[calc(100%+8px)] mx-auto grid max-w-225 gap-1 rounded-[1.6rem] border border-white/22 bg-[#0f1c2b]/78 p-3 text-white shadow-2xl backdrop-blur-xl [[data-theme=dark]_&]:border-white/15 [[data-theme=dark]_&]:bg-[#0c0e14]/82 md:hidden">{links.map(([name, href]) => <a key={href} href={href} onClick={closeMenu} className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold ${active === href.slice(1) ? 'bg-white/16 text-white' : 'text-white/78 hover:bg-white/8 hover:text-white'}`}>{name}<ArrowUpRight size={14} /></a>)}<a href="#skills" onClick={closeMenu} className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-white/78 hover:bg-white/8 hover:text-white">Skills<ArrowUpRight size={14} /></a><a href="#experience" onClick={closeMenu} className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-white/78 hover:bg-white/8 hover:text-white">Experience<ArrowUpRight size={14} /></a></div>}
  </header>
}
