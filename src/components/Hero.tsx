import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useCapabilities } from '../hooks/useCapabilities'
import { scrollState } from '../three/shared'
import { ExternalCta } from './ExternalCta'
import { MIN_AGE } from '../config/site'

gsap.registerPlugin(ScrollTrigger)

const loadScene = () => import('../three/HeroScene')
const HeroScene = lazy(loadScene)

/** Fallback sans WebGL : composition à partir des rendus statiques. */
function StillLife() {
  return (
    <div aria-hidden className="absolute inset-0">
      <img src="art/roulette.webp" alt="" className="absolute left-1/2 top-[12%] w-[min(76vw,400px)] -translate-x-1/2 drop-shadow-[0_40px_80px_rgba(245,43,156,.25)] md:top-[9%]" />
      <img src="art/chips.webp" alt="" className="absolute -left-[6%] top-[22%] hidden w-[26vw] max-w-[380px] -rotate-12 md:block" />
      <img src="art/dice.webp" alt="" className="absolute -right-[4%] top-[18%] hidden w-[22vw] max-w-[320px] rotate-6 md:block" />
      <img src="art/cards.webp" alt="" className="absolute bottom-[8%] right-[6%] hidden w-[18vw] max-w-[280px] -rotate-6 opacity-70 blur-[1px] md:block" />
    </div>
  )
}

export function Hero({ start }: { start: boolean }) {
  const caps = useCapabilities()
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(true)
  const [fontsOk, setFontsOk] = useState(false)
  const use3D = caps.webgl

  // Précharge le chunk 3D et les polices utilisées par les textures pendant le rideau
  useEffect(() => {
    if (use3D) loadScene()
    Promise.all([
      document.fonts.load('italic 600 40px "Fraunces Variable"'),
      document.fonts.load('700 40px "Archivo Variable"'),
    ]).finally(() => setFontsOk(true))
  }, [use3D])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: '100px' })
    if (root.current) io.observe(root.current)
    return () => io.disconnect()
  }, [])

  useLayoutEffect(() => {
    if (!start) return
    const ctx = gsap.context(() => {
      if (caps.reducedMotion) return
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from('[data-h-big] span', { yPercent: 105, duration: 1.7, stagger: 0.06 }, 0.55)
        .from('[data-h-serif]', { yPercent: 110, opacity: 0, duration: 1.6 }, 0.85)
        .from('[data-h-fade]', { y: 26, opacity: 0, duration: 1.3, stagger: 0.08 }, 1.1)
        .from('[data-h-glow]', { opacity: 0, scale: 0.6, duration: 2.6 }, 0.2)

      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('[data-h-copy]', { yPercent: 30, opacity: 0, ease: 'none', scrollTrigger: st })
      gsap.to('[data-h-glow]', { yPercent: -30, opacity: 0.2, ease: 'none', scrollTrigger: st })
      ScrollTrigger.create({ ...st, scrub: false, onUpdate: (s) => (scrollState.hero = s.progress) })
    }, root)
    return () => ctx.revert()
  }, [start, caps.reducedMotion])

  return (
    <section id="top" ref={root} className="relative h-[100svh] min-h-[640px] overflow-hidden" aria-labelledby="hero-title">
      {/* Profondeur : halo néon, faisceau, grille de table */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_30%,#241044_0%,#0d0918_55%,#090810_80%)]" />
      <div data-h-glow aria-hidden className="absolute left-1/2 top-[8%] h-[70vh] w-[90vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(245,43,156,.22),transparent)] blur-2xl" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-[60vh] bg-[conic-gradient(from_180deg_at_50%_0%,transparent_160deg,rgba(220,200,255,.07)_180deg,transparent_200deg)]" />
      <div aria-hidden className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)] [background-size:80px_80px] [mask-image:radial-gradient(ellipse_at_50%_60%,black_10%,transparent_65%)]" />

      <div className="absolute inset-0">
        {use3D ? (
          start && fontsOk ? (
            <Suspense fallback={null}>
              <HeroScene quality={caps.small || caps.coarse ? 'low' : 'high'} reducedMotion={caps.reducedMotion} active={active} />
            </Suspense>
          ) : null
        ) : (
          <StillLife />
        )}
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[38vh] bg-gradient-to-b from-transparent via-ink/70 to-ink" />

      {/* Texte */}
      <div data-h-copy className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-end px-5 pb-[max(env(safe-area-inset-bottom),2.2rem)] text-center md:pb-[8vh]">
        <p data-h-fade className="eyebrow mb-4 md:mb-6">Maison de jeu · Univers fictif</p>
        <h1 id="hero-title" className="w-full">
          <span data-h-big className="display block overflow-hidden text-[clamp(4.6rem,19vw,12.5rem)] [text-shadow:0_0_80px_rgba(245,43,156,.25)]">
            <span className="text-metal inline-block pb-[0.04em]">La nuit</span>
          </span>
          <span className="block overflow-hidden pb-[0.15em]">
            <span data-h-serif className="serif-i inline-block -mt-[0.1em] text-[clamp(2rem,5.6vw,4.8rem)] leading-none text-snow/90">
              se joue en <span className="text-neon-grad pr-[0.05em]">néon</span>
            </span>
          </span>
        </h1>
        <p data-h-fade className="mx-auto mt-3 max-w-[22rem] text-[15px] leading-relaxed text-snow/60 md:mt-5 md:text-base">
          Une maison de jeu imaginaire, faite de laque noire, de velours violet et de métal poli.
        </p>
        <div data-h-fade className="pointer-events-auto mt-6 flex md:mt-7 flex-wrap items-start justify-center gap-3">
          <ExternalCta size="lg" />
          <a href="#plateformes" className="group hidden h-16 sm:inline-flex items-center gap-3 rounded-[14px] px-6 text-sm font-semibold uppercase tracking-[0.24em] text-snow/70 transition-colors hover:text-snow">
            Explorer
            <span className="grid h-8 w-8 place-items-center rounded-full border border-snow/20 transition-transform duration-500 group-hover:translate-y-1">↓</span>
          </a>
        </div>
      </div>

      {/* Coins */}
      <div data-h-fade className="pointer-events-none absolute bottom-6 left-8 z-10 hidden text-[11px] uppercase tracking-[0.3em] text-snow/40 md:block">
        <span className="serif-i normal-case tracking-normal text-blue-grad">N° 37</span> — cases sur la roue
      </div>
      <div data-h-fade className="pointer-events-none absolute bottom-6 right-8 z-10 hidden text-[11px] uppercase tracking-[0.3em] text-snow/40 md:block">
        {MIN_AGE}+ · Jeu responsable
      </div>
    </section>
  )
}
