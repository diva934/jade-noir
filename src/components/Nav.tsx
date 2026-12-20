import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { BRAND_NAME, MIN_AGE } from '../config/site'

const links = [
  { href: '#experience', label: 'Expérience' },
  { href: '#principes', label: 'Principes' },
  { href: '#acces', label: 'Accès' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-[max(env(safe-area-inset-top),12px)] md:px-8 md:pt-5">
      <m.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={`mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full pl-5 pr-2 transition-all duration-700 ${
          scrolled ? 'glass' : 'border border-transparent'
        }`}
        aria-label="Navigation principale"
      >
        <a href="#top" className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[0.32em]">
          <span className="grid h-6 w-6 place-items-center rounded-md border border-white/30">
            <span className="h-3 w-1.5 rounded-[2px] bg-white" />
          </span>
          {BRAND_NAME}
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative rounded-full px-4 py-2 text-sm text-white/70 transition-colors hover:text-white"
              >
                {l.label}
                <span className="absolute inset-x-4 bottom-1.5 h-px origin-left scale-x-0 bg-white transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/70 sm:inline">
            {MIN_AGE}+
          </span>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full md:hidden"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 top-0 h-px w-5 bg-white transition-transform duration-500 ${open ? 'translate-y-1.5 rotate-45' : ''}`} />
              <span className={`absolute bottom-0 left-0 h-px w-5 bg-white transition-transform duration-500 ${open ? '-translate-y-1.5 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </m.nav>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 -z-10 bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex h-full flex-col justify-center gap-2 px-8">
              {links.map((l, i) => (
                <m.li
                  key={l.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-5xl font-semibold tracking-tight">
                    {l.label}
                  </a>
                </m.li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
