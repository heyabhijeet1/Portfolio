import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { ResumeButton, Socials } from './ui'
const links = ['Home', 'About', 'Projects', 'Skills', 'Contact']
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) }
  }, [])
  return (
    <header className={`sticky top-0 z-20 border-b backdrop-blur-md transition-colors ${scrolled || open ? 'border-line bg-bg/85' : 'border-transparent'}`}>
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <a href="#home" className="text-xl font-semibold tracking-tighter">AV<span className="text-accent">.</span></a>
        <button className="btn md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Toggle menu">{open ? <X size={18} /> : <Menu size={18} />}</button>
        <div id="menu" className={`${open ? 'max-md:flex' : 'max-md:hidden'} max-md:absolute max-md:inset-x-0 max-md:top-16 max-md:h-[calc(100dvh-4rem)] max-md:flex-col max-md:overflow-y-auto max-md:bg-bg max-md:p-6 md:flex md:items-center md:gap-7`}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
              className="text-muted hover:text-ink max-md:border-b max-md:border-line max-md:py-4 max-md:text-3xl">{l}</a>
          ))}
          <div className="flex flex-wrap gap-2 max-md:mt-auto max-md:pt-6">
            <ResumeButton />
            <div className="md:hidden"><Socials /></div>
          </div>
        </div>
      </nav>
    </header>
  )
}
