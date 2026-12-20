import { useRef, type PointerEvent } from 'react'
import { m, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { MIN_AGE } from '../config/site'

const ITEMS = [
  {
    n: '01',
    title: 'Aucune promesse',
    body: "Pas de gain garanti, pas de compteur artificiel, pas de faux avis. Ce que vous voyez ici est une simple porte d'entrée.",
    icon: (
      <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    ),
  },
  {
    n: '02',
    title: `Réservé aux ${MIN_AGE}+`,
    body: "L'accès à la destination est strictement réservé aux personnes majeures, dans les pays où il est autorisé.",
    icon: <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.2" />,
  },
  {
    n: '03',
    title: 'Lien direct',
    body: 'Redirection HTTPS ouverte dans un nouvel onglet, sans traceur publicitaire ni collecte de données sur cette page.',
    icon: <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    n: '04',
    title: 'Gardez la main',
    body: "Fixez-vous des limites de temps et d'argent. Si le jeu cesse d'être un loisir, de l'aide gratuite existe.",
    icon: <rect x="5" y="5" width="14" height="14" rx="3" stroke="currentColor" strokeWidth="1.2" />,
  },
]

function Card({ item, index }: { item: (typeof ITEMS)[number]; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rx = useSpring(useTransform(py, [0, 1], [7, -7]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(px, [0, 1], [-9, 9]), { stiffness: 200, damping: 20 })
  const gx = useTransform(px, (v) => `${v * 100}%`)
  const gy = useTransform(py, (v) => `${v * 100}%`)
  const glow = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgba(255,255,255,0.10), transparent 60%)`
  const border = useMotionTemplate`radial-gradient(260px circle at ${gx} ${gy}, rgba(255,255,255,0.55), rgba(255,255,255,0.06) 70%)`

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current!.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const reset = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <m.article
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1.1, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="group relative rounded-[28px] p-px"
      data-cursor="hover"
    >
      <m.div aria-hidden className="absolute inset-0 rounded-[28px]" style={{ background: border }} />
      <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[27px] bg-coal/95 p-7 md:min-h-[340px] md:p-8">
        <m.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glow }} />
        <div className="relative flex items-start justify-between">
          <span className="font-serif text-2xl italic text-white/40">{item.n}</span>
          <svg viewBox="0 0 24 24" fill="none" className="h-9 w-9 text-white/80 transition-transform duration-700 ease-out-expo group-hover:rotate-90" aria-hidden>
            {item.icon}
          </svg>
        </div>
        <div className="relative">
          <h3 className="text-2xl font-semibold tracking-[-0.03em] md:text-[1.7rem]">{item.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-white/55">{item.body}</p>
        </div>
      </div>
    </m.article>
  )
}

export function Principles() {
  return (
    <section id="principes" className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-40" aria-labelledby="principes-title">
      <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-[1fr_1.2fr] md:items-end">
        <div>
          <span className="text-[11px] uppercase tracking-[0.42em] text-white/50">02 — Principes</span>
          <m.h2
            id="principes-title"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
          >
            Un accès.
            <br />
            <span className="font-serif font-normal italic text-chrome">Rien de superflu.</span>
          </m.h2>
        </div>
        <m.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.3 }}
          className="max-w-md text-base leading-relaxed text-white/55 md:justify-self-end"
        >
          Quatre engagements simples, pour une page qui informe au lieu de pousser.
        </m.p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((it, i) => (
          <Card key={it.n} item={it} index={i} />
        ))}
      </div>
    </section>
  )
}
