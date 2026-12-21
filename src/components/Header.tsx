import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { BRAND, MIN_AGE } from '../config/site'
import { ExternalCta } from './ExternalCta'

const LINKS = [
  { href: '#salons', label: 'Salons', n: '01' },
  { href: '#maison', label: 'La maison', n: '02' },
  { href: '#rituel', label: 'Rituel', n: '03' },
  { href: '#acces', label: 'Accès', n: '04' },
]

export function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-3" aria-label={`${BRAND.name} — haut de page`}>
      <span className="relative grid h-9 w-9 place-items-center rounded-full border-2 border-dashed border-jade-light/70 bg-jade-deep transition-transform duration-700 ease-out-expo group-hover:rotate-[200deg]">
        <span className="serif-i text-[15px] text-ivory">{BRAND.short}</span>
      </span>
      <span className="display text-[22px] tracking-[0.12em]" style={{ fontStretch: '70%' }}>
        {BRAND.name}
      </span>
    </a>
  )
}

export function Header({ show }: { show: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(scrollY > 40)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-[60]">
      <m.div
        initial={{ y: -80, opacity: 0 }}
        animate={show ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1.3, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`mx-auto flex items-center justify-between px-4 pt-[max(env(safe-area-inset-top),10px)] transition-all duration-700 md:px-8 ${scrolled ? 'pb-2' : 'md:pt-6'}`}
      >
        <div className={`flex w-full items-center justify-between rounded-2xl py-2 pl-3 pr-2 transition-all duration-700 ${scrolled ? 'glass bg-ink/50' : 'border border-transparent'}`}>
          <Logo />
          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="group relative flex items-baseline gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-ivory/70 transition-colors hover:text-ivory">
                    <span className="serif-i text-[11px] text-jade-light/80">{l.n}</span>
                    {l.label}
                    <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-jade-light transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden h-9 items-center rounded-full border border-gold/40 px-3 text-xs font-semibold tracking-wider text-gold sm:flex">{MIN_AGE}+</span>
            <div className="hidden md:block">
              <ExternalCta note={false} />
            </div>
            <button type="button" onClick={() => setOpen((o) => !o)} className="grid h-11 w-11 place-items-center rounded-xl lg:hidden" aria-expanded={open} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}>
              <span className="relative block h-3 w-6">
                <span className={`absolute left-0 top-0 h-[1.5px] w-6 bg-ivory transition-transform duration-500 ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
                <span className={`absolute bottom-0 right-0 h-[1.5px] bg-ivory transition-all duration-500 ${open ? 'w-6 -translate-y-[5px] -rotate-45' : 'w-4'}`} />
              </span>
            </button>
          </div>
        </div>
      </m.div>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="felt fixed inset-0 -z-10 flex flex-col justify-between px-6 pb-[max(env(safe-area-inset-bottom),2rem)] pt-28 lg:hidden"
          >
            <ul className="relative">
              {LINKS.map((l, i) => (
                <m.li key={l.href} initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="border-b border-ivory/10">
                  <a href={l.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4">
                    <span className="serif-i text-lg text-jade-light">{l.n}</span>
                    <span className="display text-6xl">{l.label}</span>
                  </a>
                </m.li>
              ))}
            </ul>
            <div className="relative flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.3em] text-ivory/50">{MIN_AGE}+ · Jeu responsable</span>
              <ExternalCta note={false} />
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
