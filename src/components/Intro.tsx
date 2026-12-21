import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { BRAND } from '../config/site'

/** Rideau d'entrée : jeton qui se retourne, filet doré, ouverture en deux volets. */
export function Intro({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const [gone, setGone] = useState(false)

  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setGone(true)
      onDone()
      return
    }
    const ctx = gsap.context(() => {
      gsap
        .timeline({ onComplete: () => setGone(true) })
        .from('[data-i-chip]', { rotateY: -540, scale: 0.4, opacity: 0, duration: 1.1, ease: 'expo.out' })
        .from('[data-i-word] span', { yPercent: 110, stagger: 0.04, duration: 0.8, ease: 'expo.out' }, 0.25)
        .from('[data-i-line]', { scaleX: 0, duration: 0.9, ease: 'expo.inOut' }, 0.3)
        .to('[data-i-content]', { opacity: 0, y: -20, duration: 0.45, ease: 'power2.in' }, 1.25)
        .add(onDone, 1.35)
        .to('[data-i-top]', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, 1.35)
        .to('[data-i-bot]', { yPercent: 100, duration: 1.1, ease: 'expo.inOut' }, 1.35)
    }, root)
    return () => ctx.revert()
  }, [onDone])

  if (gone) return null
  return (
    <div ref={root} className="fixed inset-0 z-[150]" aria-hidden>
      <div data-i-top className="absolute inset-x-0 top-0 h-1/2 bg-ink" />
      <div data-i-bot className="absolute inset-x-0 bottom-0 h-1/2 bg-ink" />
      <div data-i-content className="absolute inset-0 flex flex-col items-center justify-center gap-6">
        <div data-i-chip className="grid h-20 w-20 place-items-center rounded-full border-[3px] border-dashed border-jade-light/80 bg-jade-deep shadow-[0_0_60px_rgba(47,224,160,.35)]" style={{ transformStyle: 'preserve-3d' }}>
          <span className="serif-i text-3xl text-ivory">{BRAND.short}</span>
        </div>
        <div data-i-word className="display flex overflow-hidden text-2xl tracking-[0.3em] text-ivory">
          {[...BRAND.name.toUpperCase()].map((c, i) => (
            <span key={i} className="inline-block whitespace-pre">
              {c}
            </span>
          ))}
        </div>
        <div data-i-line className="rule w-48" />
      </div>
    </div>
  )
}
