import { useRef, type PointerEvent } from 'react'
import { m, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'

type Tile = { n: string; title: string; line: string; body: string; art: string; cls: string; glow: string; artCls: string }

const TILES: Tile[] = [
  {
    n: '01',
    title: 'La roue',
    line: 'trente-sept cases',
    body: 'Un zéro doré, des frettes de laiton, une laque si profonde qu’on s’y reflète.',
    art: 'art/roulette.webp',
    cls: 'md:col-span-7 md:row-span-2 min-h-[460px] md:min-h-[640px]',
    glow: 'rgba(47,224,160,.30)',
    artCls: 'w-[92%] md:w-[86%] left-1/2 -translate-x-1/2 top-[6%]',
  },
  {
    n: '02',
    title: 'Les cartes',
    line: 'cinquante-deux',
    body: 'Dos guilloché émeraude, coins dorés, papier ivoire.',
    art: 'art/cards.webp',
    cls: 'md:col-span-5 min-h-[400px] md:min-h-[310px]',
    glow: 'rgba(200,174,120,.28)',
    artCls: 'w-[62%] md:w-[52%] right-[4%] top-[6%]',
  },
  {
    n: '03',
    title: 'Les dés',
    line: 'six faces',
    body: 'Jade poli et ivoire, arêtes adoucies, points en laiton.',
    art: 'art/dice.webp',
    cls: 'md:col-span-5 min-h-[400px] md:min-h-[310px]',
    glow: 'rgba(47,224,160,.24)',
    artCls: 'w-[58%] md:w-[48%] right-[4%] top-[8%]',
  },
  {
    n: '04',
    title: 'Le coffre',
    line: 'ce qu’on garde',
    body: 'Son temps, son budget, ses limites. Le seul trésor de la maison.',
    art: 'art/chest.webp',
    cls: 'md:col-span-5 md:col-start-2 min-h-[440px] md:min-h-[420px]',
    glow: 'rgba(95,255,192,.30)',
    artCls: 'w-[52%] md:w-[44%] right-[6%] top-[4%]',
  },
]

function TileCard({ t, i }: { t: Tile; i: number }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const artY = useTransform(scrollYProgress, [0, 1], ['14%', '-14%'])
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rx = useSpring(px, { stiffness: 150, damping: 16 })
  const artX = useTransform(rx, (v) => v * 18)
  const artR = useTransform(rx, (v) => v * 6)

  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current!.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
    ref.current!.style.setProperty('--gx', `${e.clientX - r.left}px`)
    ref.current!.style.setProperty('--gy', `${e.clientY - r.top}px`)
  }
  const leave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <m.article
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 1.2, delay: (i % 2) * 0.12, ease: [0.16, 1, 0.3, 1] }}
      data-cursor="Voir"
      className={`group relative isolate overflow-hidden rounded-[28px] border border-ivory/[0.08] bg-[linear-gradient(170deg,#0b1510_0%,#060a08_60%)] ${t.cls}`}
    >
      {/* halo qui suit la souris */}
      <div aria-hidden className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-700 group-hover:opacity-100" style={{ background: `radial-gradient(500px circle at var(--gx,50%) var(--gy,30%), ${t.glow}, transparent 60%)` }} />
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `radial-gradient(ellipse 70% 55% at 65% 30%, ${t.glow.replace(/\.\d+\)$/, '.14)')}, transparent 70%)` }} />
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ivory/25 to-transparent" />

      <m.img
        src={t.art}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ y: artY, x: artX, rotate: artR }}
        className={`pointer-events-none absolute drop-shadow-[0_30px_50px_rgba(0,0,0,.7)] transition-[filter,scale] duration-700 ease-out-expo group-hover:scale-[1.06] group-hover:brightness-110 ${t.artCls}`}
      />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 bg-gradient-to-t from-[#050806] via-[#050806]/85 to-transparent p-6 pt-24 md:p-8">
        <div>
          <p className="mb-2 flex items-baseline gap-3 text-ivory/50">
            <span className="serif-i text-gold">N°{t.n}</span>
            <span className="serif-i text-lg">{t.line}</span>
          </p>
          <h3 className="display text-[clamp(2.8rem,5vw,4.4rem)]">{t.title}</h3>
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ivory/55">{t.body}</p>
        </div>
        <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ivory/15 text-jade-light transition-all duration-500 ease-out-expo group-hover:rotate-[-45deg] group-hover:border-jade-light group-hover:bg-jade-light group-hover:text-ink">
          →
        </span>
      </div>
    </m.article>
  )
}

export function Salons() {
  return (
    <section id="salons" className="relative mx-auto max-w-[1360px] px-4 pb-28 pt-24 md:px-8 md:pb-40 md:pt-36" aria-labelledby="salons-title">
      <div className="mb-14 grid gap-8 md:mb-20 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p data-reveal className="eyebrow mb-6">01 — Les salons</p>
          <h2 id="salons-title" data-lines className="display text-[clamp(3.6rem,9.5vw,9rem)]">
            <span className="block overflow-hidden"><span className="block">Quatre salons,</span></span>
            <span className="block overflow-hidden pb-[0.12em]"><span className="serif-i block text-[0.78em] text-jade">une seule nuit.</span></span>
          </h2>
        </div>
        <p data-reveal className="max-w-sm text-base leading-relaxed text-ivory/55 md:col-span-4 md:justify-self-end">
          Chaque objet de la maison a été dessiné, éclairé et poli comme une pièce de collection. Survolez-les.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
        <TileCard t={TILES[0]} i={0} />
        <TileCard t={TILES[1]} i={1} />
        <TileCard t={TILES[2]} i={2} />
        <TileCard t={TILES[3]} i={3} />
        <m.blockquote
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
          className="flex flex-col justify-center gap-6 rounded-[28px] px-2 py-10 md:col-span-6 md:px-10"
        >
          <p className="serif-i text-[clamp(1.8rem,3.2vw,2.8rem)] leading-[1.15] text-ivory/85">
            « Ici, rien n’est à gagner sur cette page. Tout est à <span className="text-gold">regarder</span>. »
          </p>
          <span className="eyebrow">La maison</span>
        </m.blockquote>
      </div>
    </section>
  )
}
