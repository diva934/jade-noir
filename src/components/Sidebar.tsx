import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { BRAND, MIN_AGE, OFFER_CARDS, activePromotion, socialUrl, validVideos } from '../config/site'
import { ExternalCta } from './ExternalCta'
import { Icon, type IconName } from './Icon'

export const SIDEBAR_W = 'lg:pl-[248px]'

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className="group flex items-center gap-2.5" aria-label={`${BRAND.name}, haut de page`}>
      <span className="relative grid h-9 w-9 place-items-center rounded-full border-2 border-dashed border-neon/70 bg-plum transition-transform duration-700 ease-out-expo group-hover:rotate-[200deg]">
        <span className="serif-i text-[15px] text-snow">{BRAND.short}</span>
      </span>
      {!compact && (
        <span className="display text-[21px] tracking-[0.1em]" style={{ fontStretch: '70%' }}>
          {BRAND.name}
        </span>
      )}
    </a>
  )
}

function Group({ label, aside, children }: { label: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <div className="mt-5">
      <div className="mb-1.5 flex items-center justify-between px-2.5">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-violet-300/80">{label}</p>
        {aside}
      </div>
      <ul className="space-y-0.5">{children}</ul>
    </div>
  )
}

function Item({ href, icon, label, tag, tagTone = 'violet', onNav, active }: { href: string; icon: IconName; label: string; tag?: string; tagTone?: 'pink' | 'blue' | 'violet'; onNav?: () => void; active?: boolean }) {
  const tone = { pink: 'bg-neon/15 text-[#ff7cc8]', blue: 'bg-electric/15 text-electric', violet: 'bg-violet/30 text-violet-200' }[tagTone]
  const ext = /^https?:/.test(href)
  return (
    <li>
      <a
        href={href}
        onClick={onNav}
        {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={`flex h-10 items-center gap-3 rounded-[10px] px-2.5 text-[15px] font-medium transition-colors ${active ? 'border border-violet/70 bg-violet/25 text-snow' : 'text-snow/80 hover:bg-snow/[0.05] hover:text-snow'}`}
      >
        <Icon name={icon} className="h-[18px] w-[18px] shrink-0 text-snow/60" />
        <span className="min-w-0 flex-1 truncate">{label}</span>
        {tag && <span className={`shrink-0 rounded-md px-2 py-0.5 text-[11.5px] font-semibold ${tone}`}>{tag}</span>}
      </a>
    </li>
  )
}

function NavContent({ onNav }: { onNav?: () => void }) {
  const videos = validVideos()
  const promo = activePromotion()
  const discord = socialUrl('discord')
  return (
    <>
      <Item href="#top" icon="home" label="Accueil" active onNav={onNav} />

      <Group label="À regarder">
        <Item href="#videos" icon="video" label="Vidéos" tag={videos.length ? undefined : 'Bientôt'} onNav={onNav} />
        {promo && <Item href="#top" icon="gift" label={promo.prize} tag={promo.prizeSub ?? 'À gagner'} onNav={onNav} />}
      </Group>
      {videos[0] && (
        <a href="#videos" onClick={onNav} className="mt-2 block shrink-0 overflow-hidden rounded-xl border border-snow/10 bg-snow/[0.03] transition-colors hover:border-snow/25">
          <div className="relative aspect-video bg-[radial-gradient(120%_90%_at_30%_10%,#4b1d86,#160b2a)]">
            {videos[0].thumb && <img src={videos[0].thumb} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />}
            <span className="absolute bottom-2 left-2.5 flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.14em]">
              <span className="grid h-7 w-7 place-items-center rounded-full border border-snow/70 bg-ink/50">▶</span>
              <span className="h-1.5 w-1.5 rounded-full bg-neon" /> Dernière vidéo
            </span>
          </div>
          <p className="line-clamp-2 px-3 py-2.5 text-[13px] font-semibold leading-snug">{videos[0].title}</p>
        </a>
      )}

      <Group label="Offres" aside={<a href="#plateformes" onClick={onNav} className="text-[12px] text-snow/50 hover:text-snow">Tout voir</a>}>
        {OFFER_CARDS.map((c) => (
          <Item key={c.id} href="#plateformes" icon={c.theme === 'pink' ? 'bolt' : 'shield'} label={c.logo.text} tag={`${c.headline.accent} ${c.headline.main}`.trim()} tagTone={c.theme} onNav={onNav} />
        ))}
      </Group>

      <Group label="Infos">
        <Item href="#communaute" icon="users" label="Communauté" onNav={onNav} />
        <Item href="#aide" icon="heart" label="Jeu responsable" onNav={onNav} />
        <Item href="confidentialite.html" icon="doc" label="Confidentialité" onNav={onNav} />
      </Group>

      <div className="mt-auto pt-6">
        {discord ? (
          <a href={discord} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2.5 rounded-xl bg-violet text-[14px] font-extrabold uppercase tracking-wide shadow-[0_10px_30px_-10px_#6427B5] transition-colors hover:bg-[#7433cc]">
            <Icon name="discord" className="h-5 w-5" /> Rejoindre le Discord
          </a>
        ) : (
          <span aria-disabled className="flex h-12 cursor-not-allowed items-center justify-center gap-2.5 rounded-xl bg-violet/35 text-[14px] font-extrabold uppercase tracking-wide text-snow/60">
            <Icon name="discord" className="h-5 w-5" /> Discord bientôt
          </span>
        )}
        <p className="mt-3 px-1 text-[12.5px] text-snow/45">{MIN_AGE}+ · Jouer comporte des risques</p>
      </div>
    </>
  )
}

/** Barre latérale fixe (desktop) + tiroir (mobile) et barre du haut. */
export function Sidebar({ show }: { show: boolean }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(scrollY > 30)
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
  const close = () => setOpen(false)

  return (
    <>
      {/* Desktop */}
      <m.aside
        initial={{ x: -260 }}
        animate={show ? { x: 0 } : {}}
        transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-y-0 left-0 z-[70] hidden w-[248px] flex-col border-r border-snow/[0.07] bg-[#0b0914]/95 backdrop-blur-xl lg:flex"
        aria-label="Menu"
      >
        <div className="flex h-16 shrink-0 items-center px-5">
          <Logo />
        </div>
        <nav data-lenis-prevent className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 pb-5 [scrollbar-width:thin]">
          <NavContent />
        </nav>
      </m.aside>

      {/* Barre du haut */}
      <m.header
        initial={{ y: -70, opacity: 0 }}
        animate={show ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-[60] transition-colors duration-500 lg:left-[248px] ${scrolled ? 'border-b border-snow/[0.07] bg-ink/75 backdrop-blur-xl' : ''}`}
      >
        <div className="flex h-16 items-center justify-between gap-3 px-3 pt-[env(safe-area-inset-top)] md:px-7">
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-xl border border-snow/10 bg-snow/[0.04] lg:hidden" aria-expanded={open} aria-label="Ouvrir le menu">
              <span className="flex w-[18px] flex-col gap-[4px]">
                <span className="h-[1.5px] bg-snow" />
                <span className="h-[1.5px] bg-snow" />
                <span className="h-[1.5px] w-3 bg-snow" />
              </span>
            </button>
            <span className="lg:hidden">
              <Logo compact />
            </span>
            <p className="hidden text-[12px] font-semibold uppercase tracking-[0.22em] text-snow/45 lg:block">
              {BRAND.name} <span className="mx-1 text-snow/25">/</span> <span className="text-snow">Accueil</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden h-8 items-center rounded-full border border-electric/40 px-3 text-xs font-semibold tracking-wider text-blue-grad sm:flex">{MIN_AGE}+</span>
            <ExternalCta note={false} className="!h-11 !px-5 !text-base" />
          </div>
        </div>
      </m.header>

      {/* Tiroir mobile */}
      <AnimatePresence>
        {open && (
          <>
            <m.div key="veil" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="fixed inset-0 z-[80] bg-ink/70 backdrop-blur-sm lg:hidden" />
            <m.aside
              key="drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 left-0 z-[90] flex w-[min(86vw,300px)] flex-col bg-[#0b0914] lg:hidden"
              aria-label="Menu"
              role="dialog"
              aria-modal
            >
              <div className="flex h-16 shrink-0 items-center justify-between px-4 pt-[env(safe-area-inset-top)]">
                <Logo />
                <button type="button" onClick={close} className="grid h-10 w-10 place-items-center rounded-xl border border-snow/10" aria-label="Fermer le menu">
                  <Icon name="close" className="h-4 w-4" stroke={2} />
                </button>
              </div>
              <nav data-lenis-prevent className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 pb-[max(env(safe-area-inset-bottom),1.25rem)]">
                <NavContent onNav={close} />
              </nav>
            </m.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
