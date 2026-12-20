import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TEXT =
  "Nous avons retiré tout ce qui distrait. Il reste la lumière, la matière, et un seul geste : accéder à la destination, en connaissance de cause."

/** Manifeste dont les mots s'illuminent au fil du scroll (GSAP scrub). */
export function Statement() {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-word]',
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: { trigger: '[data-statement]', start: 'top 80%', end: 'bottom 45%', scrub: 0.6 },
        },
      )
      gsap.from('[data-stat-rule]', {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.6,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 85%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" ref={root} className="relative mx-auto max-w-7xl px-5 py-28 md:px-8 md:py-44" aria-labelledby="statement-label">
      <div className="mb-10 flex items-center gap-4 md:mb-16">
        <span id="statement-label" className="text-[11px] uppercase tracking-[0.42em] text-white/50">
          01 — Expérience
        </span>
        <span data-stat-rule className="hairline flex-1" />
      </div>
      <p data-statement className="max-w-5xl text-[clamp(1.75rem,4.6vw,4rem)] font-medium leading-[1.08] tracking-[-0.03em]">
        {TEXT.split(' ').map((w, i) => (
          <span key={i} data-word className={`inline-block ${w === 'lumière,' || w === 'matière,' ? 'font-serif font-normal italic text-chrome' : ''}`}>
            {w}&nbsp;
          </span>
        ))}
      </p>
    </section>
  )
}
