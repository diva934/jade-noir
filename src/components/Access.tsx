import { m, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ACCESS, PARTNER_LOGO_ALT, PARTNER_LOGO_SRC } from '../config/site'
import { ExternalCta } from './ExternalCta'

/** 04 — Accès : la table de jeu, le coffre, le bouton externe. */
export function Access() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const chestY = useTransform(scrollYProgress, [0, 1], ['30%', '-25%'])
  const chestR = useTransform(scrollYProgress, [0, 1], [-8, 6])
  const glow = useTransform(scrollYProgress, [0.2, 0.5], [0, 1])

  return (
    <section id="acces" ref={ref} className="relative px-3 py-28 md:px-8 md:py-44" aria-labelledby="acces-title">
      <m.div
        initial={{ opacity: 0, scale: 0.94, y: 60 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="felt table-edge relative mx-auto max-w-[1240px] overflow-hidden rounded-[36px] md:rounded-[56px]"
      >
        <m.div aria-hidden style={{ opacity: glow }} className="absolute left-1/2 top-0 h-[70%] w-[80%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(95,255,192,.35),transparent)] blur-2xl" />
        {/* lignes de table */}
        <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.18]" preserveAspectRatio="none" viewBox="0 0 100 100">
          <ellipse cx="50" cy="105" rx="44" ry="60" fill="none" stroke="#c8ae78" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
          <ellipse cx="50" cy="105" rx="36" ry="48" fill="none" stroke="#c8ae78" strokeWidth="0.25" strokeDasharray="1 1.4" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="relative grid items-center gap-6 px-6 pb-12 pt-6 md:grid-cols-12 md:gap-10 md:px-14 md:py-20">
          <div className="relative flex justify-center md:col-span-5">
            <m.img style={{ y: chestY, rotate: chestR }} src="art/chest.webp" alt="" loading="lazy" className="w-[70%] max-w-[420px] drop-shadow-[0_40px_60px_rgba(0,0,0,.6)] md:w-full" />
          </div>
          <div className="text-center md:col-span-7 md:text-left">
            <div className="mb-8 flex items-center justify-center gap-4 md:justify-start">
              <p className="eyebrow">04 — Accès</p>
              <span className="h-px flex-1 bg-ivory/15 max-md:hidden" />
              <div className="grid h-14 min-w-[132px] place-items-center rounded-2xl border border-dashed border-ivory/25 bg-ink/30 px-4">
                {PARTNER_LOGO_SRC ? <img src={PARTNER_LOGO_SRC} alt={PARTNER_LOGO_ALT} className="max-h-8 max-w-[150px] object-contain" /> : <span className="text-[10px] uppercase tracking-[0.3em] text-ivory/45">Logo</span>}
              </div>
            </div>
            <h2 id="acces-title" data-lines className="display text-[clamp(3.8rem,9vw,8.4rem)]">
              <span className="block overflow-hidden"><span className="block text-metal">{ACCESS.title[0]}</span></span>
              <span className="block overflow-hidden pb-[0.12em]"><span className="serif-i block text-[0.78em] text-gold">{ACCESS.title[1]}</span></span>
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-ivory/70 md:mx-0">{ACCESS.description}</p>
            <ul className="mt-8 flex flex-wrap justify-center gap-2 md:justify-start">
              {ACCESS.facts.map((f) => (
                <li key={f} className="rounded-full border border-ivory/15 bg-ink/25 px-4 py-2 text-[13px] text-ivory/80">
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <ExternalCta size="lg" />
            </div>
          </div>
        </div>
      </m.div>
    </section>
  )
}
