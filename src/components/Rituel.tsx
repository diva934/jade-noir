import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  { n: '01', title: 'Vérifier', text: 'Être majeur, et s’assurer que le jeu en ligne est autorisé là où l’on se trouve. Sinon, la nuit s’arrête ici.', art: 'art/cards.webp' },
  { n: '02', title: 'Décider', text: 'Fixer avant de commencer un budget et une durée — et s’y tenir. Le jeu reste un loisir, jamais une source de revenus.', art: 'art/dice.webp' },
  { n: '03', title: 'Entrer', text: 'Accéder à la plateforme partenaire par un lien direct, ouvert dans un nouvel onglet, sans traceur sur cette page.', art: 'art/shapes.webp' },
]

/** 03 — Rituel : défilement horizontal épinglé sur grand écran, empilement vertical sur mobile. */
export function Rituel() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const el = track.current!
      const dist = () => el.scrollWidth - innerWidth
      const tw = gsap.to(el, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
      })
      gsap.utils.toArray<HTMLElement>('[data-r-art]').forEach((img) => {
        gsap.fromTo(img, { rotate: -10, y: 40 }, { rotate: 10, y: -40, ease: 'none', scrollTrigger: { trigger: img.closest('article'), containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } })
      })
      gsap.to('[data-r-bar]', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${dist()}`, scrub: true } })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="rituel" ref={root} className="relative overflow-hidden bg-ink lg:h-[100svh]" aria-labelledby="rituel-title">
      <div className="flex h-full flex-col justify-center py-24 lg:py-0">
        <div className="mx-auto mb-12 flex w-full max-w-[1360px] items-end justify-between gap-8 px-4 md:px-8 lg:mb-10">
          <div>
            <p data-reveal className="eyebrow mb-5">03 — Le rituel</p>
            <h2 id="rituel-title" data-lines className="display text-[clamp(3.2rem,7vw,6.4rem)]">
              <span className="block overflow-hidden"><span className="block">Trois gestes</span></span>
              <span className="block overflow-hidden pb-[0.12em]"><span className="serif-i block text-[0.8em] text-neon-grad">avant d’entrer.</span></span>
            </h2>
          </div>
          <div className="hidden w-64 lg:block">
            <div className="h-px w-full bg-snow/15">
              <div data-r-bar className="h-px w-full origin-left scale-x-0 bg-neon shadow-[0_0_10px_#F52B9C]" />
            </div>
          </div>
        </div>
        <div ref={track} className="flex flex-col gap-5 px-4 md:px-8 lg:w-max lg:flex-row lg:gap-6 lg:pl-[max(2rem,calc((100vw-1360px)/2+2rem))] lg:pr-[10vw]">
          {STEPS.map((s, i) => (
            <article
              key={s.n}
              data-reveal
              className={`relative grid overflow-hidden rounded-[28px] border border-snow/[0.08] p-7 md:p-10 lg:h-[56vh] lg:w-[min(64vw,880px)] lg:grid-cols-[1.1fr_1fr] lg:items-end ${i === 1 ? 'felt' : 'bg-[linear-gradient(160deg,#160d2b,#0b0816)]'}`}
            >
              <span aria-hidden className="display pointer-events-none absolute -top-[0.12em] right-4 text-[clamp(9rem,20vw,17rem)] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.12)]">
                {s.n}
              </span>
              <div className="relative z-10 order-2 lg:order-1">
                <span className="serif-i text-2xl text-blue-grad">{s.n}</span>
                <h3 className="display mt-2 text-[clamp(3rem,6vw,5.4rem)]">{s.title}</h3>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-snow/65">{s.text}</p>
              </div>
              <img data-r-art src={s.art} alt="" loading="lazy" className="relative order-1 mx-auto mb-6 w-[70%] max-w-[360px] drop-shadow-[0_30px_50px_rgba(0,0,0,.7)] lg:order-2 lg:mb-0 lg:w-full lg:self-center" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
