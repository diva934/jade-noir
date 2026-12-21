import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MIN_AGE } from '../config/site'

gsap.registerPlugin(ScrollTrigger)

const TEXT = 'Une maison de jeu se reconnaît à ses détails : le poids d’un jeton, le bruit d’une bille, la lumière sur le feutre. Nous n’avons gardé que ça.'
const FIGURES = [
  { v: 37, label: 'cases sur la roue', note: 'de 0 à 36' },
  { v: 52, label: 'cartes par jeu', note: 'quatre enseignes' },
  { v: 6, label: 'faces par dé', note: 'sept au total, face contre face' },
  { v: MIN_AGE, suffix: '+', label: 'âge minimum', note: 'sans exception' },
]

/** 02 — Manifeste épinglé + chiffres (faits, pas de statistiques inventées). */
export function Maison() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (rm) return
      // jetons qui tournent avec le scroll
      gsap.fromTo('[data-m-art]', { rotate: -18, yPercent: 10, scale: 0.9 }, { rotate: 14, yPercent: -10, scale: 1.05, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.fromTo('[data-m-word]', { opacity: 0.1 }, { opacity: 1, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: '[data-m-text]', start: 'top 80%', end: 'bottom 50%', scrub: 0.5 } })
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count)
        const o = { v: 0 }
        gsap.to(o, { v: end, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true }, onUpdate: () => (el.textContent = String(Math.round(o.v))) })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="maison" ref={root} className="relative overflow-hidden border-y border-ivory/[0.06] bg-night py-28 md:py-40" aria-labelledby="maison-title">
      <div aria-hidden className="absolute -left-40 top-20 h-[620px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(14,138,95,.28),transparent)]" />
      <div className="relative mx-auto grid max-w-[1360px] gap-14 px-4 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <p data-reveal className="eyebrow mb-6">02 — La maison</p>
            <h2 id="maison-title" data-lines className="display text-[clamp(3.4rem,7vw,6.6rem)]">
              <span className="block overflow-hidden"><span className="block">Le luxe</span></span>
              <span className="block overflow-hidden pb-[0.12em]"><span className="serif-i block text-[0.8em] text-gold">du détail.</span></span>
            </h2>
            <img data-m-art src="art/chips.webp" alt="" loading="lazy" className="mt-10 w-[78%] max-w-[440px] drop-shadow-[0_40px_60px_rgba(0,0,0,.7)]" />
          </div>
        </div>
        <div className="md:col-span-7 md:pt-24">
          <p data-m-text className="text-[clamp(1.6rem,3.1vw,2.7rem)] font-medium leading-[1.18] tracking-[-0.02em]">
            {TEXT.split(' ').map((w, i) => (
              <span key={i} data-m-word className={`inline-block ${['jeton,', 'bille,', 'feutre.'].includes(w) ? 'serif-i text-jade' : ''}`}>
                {w}&nbsp;
              </span>
            ))}
          </p>
          <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-ivory/[0.08] bg-ivory/[0.08]">
            {FIGURES.map((f) => (
              <div key={f.label} className="group relative bg-night p-6 transition-colors duration-500 hover:bg-[#0a1a12] md:p-8">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="display flex items-baseline text-[clamp(4rem,9vw,7.5rem)] text-metal">
                    <span data-count={f.v}>{f.v}</span>
                    {f.suffix && <span className="text-jade">{f.suffix}</span>}
                  </span>
                  <span className="mt-2 block text-sm font-semibold uppercase tracking-[0.2em] text-ivory/80">{f.label}</span>
                  <span className="serif-i mt-1 block text-ivory/45">{f.note}</span>
                </dd>
                <span aria-hidden className="absolute right-5 top-5 h-2 w-2 rounded-full bg-jade-light/0 transition-colors duration-500 group-hover:bg-jade-light group-hover:shadow-[0_0_14px_#2fe0a0]" />
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
