import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useCapabilities } from '../hooks/useCapabilities'
import { heroScroll } from './three/scrollState'
import { StaticPhone } from './StaticPhone'
import { SplitChars } from './SplitText'
import { ExternalCta } from './ExternalCta'
import { BRAND_NAME, MIN_AGE } from '../config/site'

gsap.registerPlugin(ScrollTrigger)

const HeroScene = lazy(() => import('./three/HeroScene'))

export function Hero() {
  const caps = useCapabilities()
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(true)
  const [ready, setReady] = useState(false)
  const use3D = caps.webgl

  // Chargement différé de la scène 3D (après le premier rendu / au repos)
  useEffect(() => {
    if (!use3D) return
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 120))
    const id = ric(() => setReady(true))
    return () => (window.cancelIdleCallback ?? window.clearTimeout)(id as number)
  }, [use3D])

  // Pause du rendu WebGL quand la hero n'est plus visible
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: '80px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const chars = gsap.utils.toArray<HTMLElement>('[data-char]', root.current!)
      if (caps.reducedMotion) {
        gsap.set('[data-hero-fade]', { opacity: 1, y: 0 })
        return
      }
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from(chars, { yPercent: 115, rotate: 6, duration: 1.6, stagger: 0.035 }, 0.35)
        .from('[data-hero-line2]', { yPercent: 110, skewY: 6, duration: 1.8 }, 0.6)
        .fromTo('[data-hero-fade]', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.4, stagger: 0.1 }, 0.9)
        .from('[data-hero-line]', { scaleX: 0, duration: 1.8, transformOrigin: 'left' }, 0.8)

      // Parallaxe de sortie
      gsap.to('[data-hero-copy]', {
        yPercent: -18,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('[data-hero-word]', {
        xPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          heroScroll.progress = self.progress
        },
      })
    }, root)
    return () => ctx.revert()
  }, [caps.reducedMotion])

  return (
    <section id="top" ref={root} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden" aria-labelledby="hero-title">
      {/* Profondeur d'arrière-plan */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_70%_45%,#1d1d20_0%,#0c0c0d_45%,#080808_75%)]" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />

      {/* Wordmark géant */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[-4vw] select-none overflow-hidden">
        <p
          data-hero-word
          className="whitespace-nowrap text-center text-[31vw] font-bold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.07)]"
        >
          {BRAND_NAME}
        </p>
      </div>

      {/* Scène 3D ou fallback */}
      <div className="absolute inset-0">
        {use3D && ready ? (
          <Suspense fallback={null}>
            <HeroScene quality={caps.small || caps.coarse ? 'low' : 'high'} reducedMotion={caps.reducedMotion} active={active} />
          </Suspense>
        ) : !use3D ? (
          <StaticPhone animate={!caps.reducedMotion} />
        ) : null}
      </div>

      {/* Vignette */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(8,8,8,.85)_100%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />

      {/* Texte */}
      <div
        data-hero-copy
        className="pointer-events-none relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-[max(env(safe-area-inset-bottom),2.5rem)] md:justify-center md:px-8 md:pb-0"
      >
        <div className="pointer-events-auto max-w-[40rem]">
          <p data-hero-fade className="mb-5 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.42em] text-white/60">
            <span data-hero-line className="block h-px w-10 bg-white/50" />
            Expérience immersive
          </p>
          <h1 id="hero-title" className="text-[clamp(2.9rem,9.5vw,7.6rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
            <SplitChars text="L'écran," className="block" />
            <span className="block overflow-hidden pb-[0.12em]">
              <span data-hero-line2 className="inline-block font-serif font-normal italic tracking-[-0.02em] text-chrome pr-[0.08em]">
                autrement.
              </span>
            </span>
          </h1>
          <p data-hero-fade className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/60 md:text-base">
            Une interface pensée comme un objet : précise, lumineuse, sans détour.
          </p>
          <div data-hero-fade className="mt-8 flex flex-wrap items-start gap-3">
            <ExternalCta />
            <a
              href="#experience"
              className="glass group inline-flex min-h-[52px] items-center gap-2 rounded-full px-6 text-[15px] text-white/80 transition-colors hover:text-white"
            >
              Découvrir
              <span className="inline-block transition-transform duration-500 group-hover:translate-y-0.5">↓</span>
            </a>
          </div>
        </div>
      </div>

      {/* Indicateurs bas */}
      <div data-hero-fade className="pointer-events-none absolute bottom-6 right-5 z-10 hidden items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-white/40 md:right-8 md:flex">
        <span>{MIN_AGE}+ uniquement</span>
        <span className="h-px w-8 bg-white/25" />
        <span>Défiler</span>
      </div>
    </section>
  )
}
