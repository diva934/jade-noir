import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const WORDS = ['Précision', 'Lumière', 'Matière', 'Profondeur', 'Clarté', 'Mouvement']

/** Bandeau infini dont la vitesse réagit au scroll. */
export function Marquee() {
  const track = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = track.current!
    const ctx = gsap.context(() => {
      const loop = gsap.to(el, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 })
      let timeout = 0
      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-6, 6, self.getVelocity() / 300)
          gsap.to(loop, { timeScale: v === 0 ? 1 : v, duration: 0.3, overwrite: true })
          window.clearTimeout(timeout)
          timeout = window.setTimeout(() => gsap.to(loop, { timeScale: 1, duration: 1.2, overwrite: true }), 120)
        },
        onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
      })
    })
    return () => ctx.revert()
  }, [])

  const row = [...WORDS, ...WORDS]
  return (
    <div className="relative overflow-hidden border-y border-white/[0.07] py-7 md:py-10" aria-hidden>
      <div ref={track} className="flex w-max items-center will-change-transform">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((w, i) => (
              <span key={`${k}-${i}`} className="flex items-center text-[clamp(2.4rem,7vw,6rem)] font-semibold tracking-[-0.04em]">
                <span className={i % 2 ? 'font-serif font-normal italic text-white/35' : 'text-white/90'}>{w}</span>
                <span className="mx-8 inline-block h-3 w-3 rotate-45 border border-white/40 md:mx-14" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  )
}
