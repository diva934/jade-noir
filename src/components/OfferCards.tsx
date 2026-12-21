import { useId, useRef, useState, type PointerEvent } from 'react'
import { AnimatePresence, m, useMotionValue, useSpring } from 'framer-motion'
import { OFFER_CARDS, safeHttps, type CardIcon, type OfferCard } from '../config/site'
import { ExternalCta } from './ExternalCta'

/* ───────── Pictogrammes (traits fins, currentColor) ───────── */
const PATHS: Record<CardIcon, string> = {
  lock: 'M7 11V8a5 5 0 0 1 10 0v3M5.5 11h13v9.5h-13zM12 15v2.5',
  bolt: 'M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z',
  shield: 'M12 2.8 4.5 5.6v6c0 4.6 3.1 8.1 7.5 9.6 4.4-1.5 7.5-5 7.5-9.6v-6zM8.8 12l2.2 2.2 4.4-4.4',
  ticket: 'M3.5 7.5h17v3a2 2 0 0 0 0 3.6v3.4h-17v-3.4a2 2 0 0 0 0-3.6zM14.5 7.5v10',
  clock: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5V12l3 2',
  info: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 11v5.5M12 7.8v.2',
  play: 'M4 5.5h16v13H4zM10 9.2v5.6l4.6-2.8z',
  heart: 'M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z',
  check: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM8.3 12.2l2.6 2.6 4.9-5.2',
}
function Icon({ name, className = 'h-5 w-5' }: { name: CardIcon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={PATHS[name]} />
    </svg>
  )
}

/* ───────── Thèmes ───────── */
const THEME = {
  pink: {
    acc: '245 43 156',
    accent: 'pink' as const,
    text: 'bg-[linear-gradient(180deg,#ff8fd2,#F52B9C_55%,#c2127a)]',
    bg: 'bg-[radial-gradient(110%_75%_at_30%_0%,#7d1a72_0%,#43104f_38%,#1d0a2c_72%,#120819_100%)]',
    orbs: ['#F52B9C', '#6427B5', '#ff6ec4'],
    sub: 'text-[#ff7cc8]',
  },
  blue: {
    acc: '53 191 255',
    accent: 'blue' as const,
    text: 'bg-[linear-gradient(180deg,#9fe2ff,#35BFFF_55%,#1683c9)]',
    bg: 'bg-[radial-gradient(110%_75%_at_60%_0%,#1b5584_0%,#123a63_34%,#0d1d3d_68%,#0a0f22_100%)]',
    orbs: ['#35BFFF', '#6427B5', '#7fd6ff'],
    sub: 'text-[#7fd6ff]',
  },
}

function Logo({ card }: { card: OfferCard }) {
  const t = THEME[card.theme]
  if (card.logo.src) return <img src={card.logo.src} alt={card.logo.alt} className="max-h-[96px] max-w-[72%] object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,.5)] md:max-h-[112px]" />
  return (
    <span className="relative inline-block -rotate-[4deg]">
      <span aria-hidden className={`absolute inset-0 translate-x-[3px] translate-y-[4px] bg-clip-text text-transparent ${t.text} opacity-70 blur-[1px]`} style={{ WebkitBackgroundClip: 'text' }}>
        <LogoWord text={card.logo.text} />
      </span>
      <span className="relative text-snow [text-shadow:0_0_30px_rgb(var(--acc)/0.6)]">
        <LogoWord text={card.logo.text} />
      </span>
    </span>
  )
}
function LogoWord({ text }: { text: string }) {
  return (
    <span className="serif-i block text-[clamp(3.6rem,7vw,5.4rem)] leading-[0.95]" style={{ fontWeight: 700 }}>
      {text}
    </span>
  )
}

function Card({ card, index }: { card: OfferCard; index: number }) {
  const t = THEME[card.theme]
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<number | null>(null)
  const panelId = useId()
  const rx = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 })

  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    rx.set(-py * 4)
    ry.set(px * 5)
    ref.current.style.setProperty('--lx', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--ly', `${e.clientY - r.top}px`)
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }

  const info = open !== null ? card.secondary?.[open]?.info : undefined

  return (
    <div className="flex h-full flex-col items-center gap-5">
      <m.div
        ref={ref}
        onPointerMove={move}
        onPointerLeave={leave}
        initial={{ opacity: 0, y: 90, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 1.3, delay: index * 0.14, ease: [0.16, 1, 0.3, 1] }}
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200, ['--acc' as string]: t.acc }}
        className="group relative w-full flex-1 rounded-[34px] p-[2px] pb-[7px] shadow-[0_40px_90px_-30px_rgb(var(--acc)/0.55),0_0_0_1px_rgb(var(--acc)/0.15)] transition-shadow duration-700 [background:linear-gradient(180deg,rgb(var(--acc)/0.95),rgb(var(--acc)/0.28)_38%,rgb(var(--acc)/0.4)_80%,rgb(var(--acc)/0.95))] hover:shadow-[0_50px_120px_-30px_rgb(var(--acc)/0.8),0_0_0_1px_rgb(var(--acc)/0.4)]"
      >
        <article className={`relative isolate h-full overflow-hidden rounded-[32px] ${t.bg}`} aria-labelledby={`${card.id}-title`}>
          {/* halos & bokeh */}
          <div aria-hidden className="absolute inset-0 -z-10">
            <div className="absolute -left-16 -top-24 h-80 w-80 rounded-full opacity-60 blur-3xl" style={{ background: t.orbs[0] }} />
            <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full opacity-40 blur-3xl" style={{ background: t.orbs[1] }} />
            {[
              [12, 30, 10],
              [82, 18, 14],
              [70, 62, 8],
              [22, 72, 12],
              [48, 10, 6],
              [90, 84, 10],
            ].map(([x, y, s], i) => (
              <span
                key={i}
                className="absolute rounded-full opacity-50 blur-[2px] motion-safe:animate-[orb_9s_ease-in-out_infinite]"
                style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, background: t.orbs[2], animationDelay: `${-i * 1.6}s`, boxShadow: `0 0 ${s * 2}px ${t.orbs[2]}` }}
              />
            ))}
            <div className="absolute inset-0 bg-[radial-gradient(420px_circle_at_var(--lx,50%)_var(--ly,30%),rgb(var(--acc)/0.22),transparent_65%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
            {/* reflet qui traverse au survol */}
            <div className="absolute -inset-y-10 -left-1/2 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-[1.4s] ease-out-expo group-hover:translate-x-[420%]" />
          </div>

          {card.badge && (
            <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-black/30 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-snow backdrop-blur-md md:right-5 md:top-5">
              {card.badge.icon && <Icon name={card.badge.icon} className="h-3.5 w-3.5" />}
              {card.badge.label}
            </span>
          )}

          <div className="flex flex-col items-center px-5 pb-8 pt-14 text-center sm:px-8 md:pb-10 md:pt-12">
            {/* Logo */}
            <div className="grid min-h-[120px] place-items-center transition-transform duration-700 ease-out-expo group-hover:-translate-y-1 group-hover:scale-[1.03] md:min-h-[136px]">
              <Logo card={card} />
            </div>

            {/* Accroche */}
            <h3 id={`${card.id}-title`} className="mt-4 flex max-w-full flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <span className="flex items-baseline gap-3 font-black uppercase leading-none tracking-[-0.035em]" style={{ fontStretch: '100%' }}>
                <span className={`bg-clip-text text-[clamp(2.7rem,5.2vw,4.1rem)] text-transparent ${t.text} [filter:drop-shadow(0_0_18px_rgb(var(--acc)/0.45))]`} style={{ WebkitBackgroundClip: 'text' }}>
                  {card.headline.accent}
                </span>
                <span className="text-[clamp(2.1rem,4.2vw,3.2rem)] text-snow">{card.headline.main}</span>
              </span>
              {card.headline.tag && (
                <span className="border-l-2 border-white/25 pl-4 text-left text-[13px] font-extrabold uppercase leading-tight tracking-[0.06em] text-snow/90">{card.headline.tag}</span>
              )}
            </h3>

            {/* Colonnes */}
            <dl
              className="mt-8 grid w-full justify-center sm:flex sm:flex-wrap"
              style={{ gridTemplateColumns: `repeat(${card.columns.length}, minmax(0, auto))` }}
            >
              {card.columns.map((c, i) => (
                <div key={i} className={`flex min-w-0 flex-col items-center gap-2 px-2.5 py-1 sm:flex-row sm:gap-3 sm:px-6 ${i > 0 ? 'border-l border-white/15' : ''}`}>
                  {c.icon && (
                    <span className="text-[rgb(var(--acc))] [filter:drop-shadow(0_0_8px_rgb(var(--acc)/0.7))]">
                      <Icon name={c.icon} className="h-6 w-6 sm:h-7 sm:w-7" />
                    </span>
                  )}
                  <div className={c.icon ? 'text-center sm:text-left' : 'text-center'}>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-snow/55 sm:text-[10.5px] sm:tracking-[0.22em]">{c.label}</dt>
                    <dd className="text-[16px] font-extrabold leading-tight tracking-[-0.01em] text-snow sm:text-[17px] md:text-lg">{c.value}</dd>
                    {c.sub && <dd className={`text-sm font-bold ${t.sub}`}>{c.sub}</dd>}
                  </div>
                </div>
              ))}
            </dl>

            {/* Pastilles */}
            {card.chips && card.chips.length > 0 && (
              <ul className="mt-6 flex flex-wrap justify-center gap-2">
                {card.chips.map((c) => (
                  <li key={c} className="rounded-lg border border-white/15 bg-black/35 px-3 py-1.5 text-xs font-bold text-snow/90">
                    {c}
                  </li>
                ))}
              </ul>
            )}

            {/* Bouton principal */}
            <div className="mt-8">
              <ExternalCta size="lg" accent={t.accent} label={card.cta.label} url={card.cta.url || undefined} />
            </div>

            {/* Boutons secondaires */}
            {card.secondary && card.secondary.length > 0 && (
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                {card.secondary.map((s, i) => {
                  const cls =
                    'inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 bg-black/30 px-3 text-[13px] font-bold sm:px-4 sm:text-sm text-snow/90 backdrop-blur-sm transition-all duration-300 hover:border-[rgb(var(--acc)/0.8)] hover:text-snow hover:shadow-[0_0_20px_-4px_rgb(var(--acc)/0.8)]'
                  const ext = safeHttps(s.url)
                  if (s.url)
                    return (
                      <a key={i} href={ext ?? s.url} className={cls} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                        {s.icon && <Icon name={s.icon} className="h-4 w-4" />}
                        {s.label}
                      </a>
                    )
                  return (
                    <button
                      key={i}
                      type="button"
                      className={`${cls} ${open === i ? 'border-[rgb(var(--acc)/0.8)] shadow-[0_0_20px_-4px_rgb(var(--acc)/0.8)]' : ''}`}
                      aria-expanded={open === i}
                      aria-controls={panelId}
                      onClick={() => setOpen((o) => (o === i ? null : i))}
                    >
                      {s.icon && <Icon name={s.icon} className="h-4 w-4" />}
                      {s.label}
                    </button>
                  )
                })}
              </div>
            )}

            <AnimatePresence initial={false}>
              {info && (
                <m.div
                  id={panelId}
                  role="region"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full overflow-hidden"
                >
                  <p className="mx-auto mt-5 max-w-md rounded-2xl border border-white/12 bg-black/35 px-5 py-4 text-left text-sm leading-relaxed text-snow/80">{info}</p>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </article>
      </m.div>

      {card.footnote &&
        (card.footnote.url ? (
          <a href={card.footnote.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-[15px] font-semibold text-snow/55 transition-colors hover:text-snow">
            {card.footnote.label}
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        ) : (
          <p className="text-[15px] font-semibold text-snow/55">{card.footnote.label}</p>
        ))}
    </div>
  )
}

/** Section « Plateformes » : deux grandes cartes indépendantes, configurées dans src/config/site.ts. */
export function OfferCards() {
  return (
    <section id="plateformes" className="relative px-3 pb-24 pt-16 sm:px-5 md:px-8 md:pb-36 md:pt-24" aria-labelledby="plateformes-title">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-10 mx-auto h-[70%] max-w-6xl bg-[radial-gradient(ellipse_at_center,rgba(100,39,181,.35),transparent_65%)] blur-2xl" />
      <div className="relative mx-auto mb-12 max-w-3xl text-center md:mb-16">
        <p data-reveal className="eyebrow mb-5 justify-center">01 — Plateformes</p>
        <h2 id="plateformes-title" data-lines className="display text-[clamp(3rem,7.5vw,6.2rem)]">
          <span className="block overflow-hidden"><span className="block">Deux portes,</span></span>
          <span className="block overflow-hidden pb-[0.12em]"><span className="serif-i block text-[0.8em] text-neon-grad">à vous de choisir.</span></span>
        </h2>
      </div>
      <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 gap-12 md:gap-7 lg:grid-cols-2">
        {OFFER_CARDS.map((c, i) => (
          <Card key={c.id} card={c} index={i} />
        ))}
      </div>
    </section>
  )
}
