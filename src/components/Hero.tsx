import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useCapabilities } from '../hooks/useCapabilities'
import { scrollState } from '../three/shared'
import { ExternalCta } from './ExternalCta'
import { MIN_AGE, activePromotion, safeHttps, validVideos, type Promotion } from '../config/site'
import { Icon } from './Icon'
import { Bracket } from './Bracket'
import { openVideo } from './Videos'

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


/** Bandeau « dernière vidéo » en haut du hero (affiché seulement si une vidéo est configurée). */
function LatestVideo() {
  const v = validVideos()[0]
  if (!v) return null
  return (
    <button
      type="button"
      data-h-fade
      onClick={() => openVideo(v)}
      className="pointer-events-auto mx-auto flex w-full max-w-[720px] items-center gap-3 rounded-2xl border border-violet/50 bg-[linear-gradient(90deg,rgba(100,39,181,.35),rgba(14,10,28,.85)_60%)] p-2 pr-3 text-left shadow-[0_14px_34px_-22px_#6427B5] backdrop-blur-md transition-[border-color,transform] hover:-translate-y-px hover:border-violet md:gap-4"
    >
      <span className="relative grid aspect-video w-[104px] shrink-0 place-items-center overflow-hidden rounded-lg bg-[radial-gradient(120%_90%_at_30%_10%,#4b1d86,#160b2a)] md:w-[124px]">
        {v.thumb && <img src={v.thumb} alt="" className="absolute inset-0 h-full w-full object-cover" />}
        <span className="relative grid h-8 w-8 place-items-center rounded-full bg-ink/75 text-[11px]">▶</span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-violet-200">
          <span className="h-1.5 w-1.5 rounded-full bg-neon" /> Dernière vidéo YouTube
        </span>
        <span className="mt-1 line-clamp-2 block text-[13.5px] font-bold leading-snug md:truncate md:text-[15px]">{v.title}</span>
        {v.meta && <span className="mt-0.5 hidden truncate text-[12.5px] text-snow/50 md:block">{v.meta}</span>}
      </span>
      <span className="hidden h-9 shrink-0 items-center gap-2 rounded-lg border border-violet/60 bg-ink px-3.5 text-[12.5px] font-extrabold uppercase md:inline-flex">
        Regarder <Icon name="arrow" className="h-3.5 w-3.5" stroke={2.4} />
      </span>
    </button>
  )
}

function useCountdown(endsAt: string) {
  const end = Date.parse(endsAt)
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const left = Math.max(0, end - now)
  return { done: left === 0, d: Math.floor(left / 864e5), h: Math.floor(left / 36e5) % 24, m: Math.floor(left / 6e4) % 60, s: Math.floor(left / 1e3) % 60 }
}

/** Opération promotionnelle réelle (config/site.ts → PROMOTION). */
function PromoBlock({ p }: { p: Promotion }) {
  const c = useCountdown(p.endsAt)
  const cta = safeHttps(p.ctaUrl)
  const pad = (n: number) => String(n).padStart(2, '0')
  return (
    <>
      <p data-h-fade className="mb-3 text-[13px] font-bold uppercase tracking-[0.32em] text-violet-200 md:mb-4">{p.kicker}</p>
      <h1 id="hero-title" className="w-full">
        <span data-h-big className="display block overflow-hidden text-[clamp(3.6rem,13vw,9rem)] [text-shadow:0_0_80px_rgba(245,43,156,.3)]">
          <span className="text-metal inline-block pb-[0.04em]">{p.prize}</span>
        </span>
        {p.prizeSub && (
          <span className="block overflow-hidden pb-[0.15em]">
            <span data-h-serif className="serif-i inline-block -mt-[0.1em] text-[clamp(1.8rem,4.6vw,3.6rem)] leading-none text-neon-grad pb-[0.14em]">{p.prizeSub}</span>
          </span>
        )}
      </h1>
      <div data-h-fade className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-snow/10 bg-ink/60 p-2 backdrop-blur-md" role="timer" aria-live="off">
        {c.done ? (
          <span className="px-3 py-1 text-sm font-semibold">Tirage terminé</span>
        ) : (
          <>
            <span className="hidden px-2 text-[11px] font-bold uppercase tracking-[0.24em] text-snow/60 sm:inline">Tirage dans</span>
            {[
              [c.d, 'j'],
              [pad(c.h), 'h'],
              [pad(c.m), 'm'],
              [pad(c.s), 's'],
            ].map(([v, u]) => (
              <span key={u as string} className="min-w-[3.1rem] rounded-lg border border-snow/10 bg-snow/[0.05] px-2 py-1.5 font-bold tabular-nums">
                {v}
                <span className="ml-0.5 text-[11px] text-snow/50">{u}</span>
              </span>
            ))}
          </>
        )}
      </div>
      <p data-h-fade className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-snow/75 md:text-base">{p.condition}</p>
      {p.resultNote && <p data-h-fade className="mt-1.5 text-[13px] text-snow/50">{p.resultNote}</p>}
      <div data-h-fade className="pointer-events-auto mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
        {cta ? (
          <Bracket href={cta} external accent="violet" size="lg">
            {p.ctaLabel}
          </Bracket>
        ) : (
          <Bracket href={p.rulesUrl} accent="violet" size="lg">
            {p.ctaLabel}
          </Bracket>
        )}
        <a href={p.rulesUrl} className="text-sm font-semibold text-snow/70 underline decoration-snow/30 underline-offset-4 hover:text-snow">
          Lire le règlement
        </a>
      </div>
    </>
  )
}

export function Hero({ start }: { start: boolean }) {
  const caps = useCapabilities()
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(true)
  const [fontsOk, setFontsOk] = useState(false)
  const use3D = caps.webgl
  const promo = activePromotion()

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
      <div className="pointer-events-none absolute inset-x-0 top-[76px] z-20 px-3 md:top-[84px] md:px-8">
        <LatestVideo />
      </div>

      <div data-h-copy className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-end px-5 pb-[max(env(safe-area-inset-bottom),2.2rem)] text-center md:pb-[7vh]">
        {promo ? (
          <PromoBlock p={promo} />
        ) : (
          <>
            <p data-h-fade className="eyebrow mb-4 md:mb-6">Bonus, vidéos et communauté</p>
            <h1 id="hero-title" className="w-full">
              <span data-h-big className="display block overflow-hidden text-[clamp(4.6rem,17vw,11.5rem)] [text-shadow:0_0_80px_rgba(245,43,156,.25)]">
                <span className="text-metal inline-block pb-[0.04em]">La nuit</span>
              </span>
              <span className="block overflow-hidden pb-[0.15em]">
                <span data-h-serif className="serif-i inline-block -mt-[0.1em] text-[clamp(2rem,5vw,4.4rem)] leading-none text-snow/90">
                  se joue en <span className="text-neon-grad pr-[0.05em]">néon</span>
                </span>
              </span>
            </h1>
            <p data-h-fade className="mx-auto mt-3 max-w-[24rem] text-[15px] leading-relaxed text-snow/65 md:mt-5 md:text-base">
              Les sites qu’on utilise nous-mêmes, nos sessions en vidéo et un Discord pour en parler. Rien d’autre.
            </p>
            <div data-h-fade className="pointer-events-auto mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:mt-7">
              <ExternalCta size="lg" />
              <a href="#plateformes" className="group hidden items-center gap-2 text-sm font-semibold text-snow/70 transition-colors hover:text-snow sm:inline-flex">
                Voir les offres <Icon name="arrowDown" className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-0.5" stroke={2} />
              </a>
            </div>
          </>
        )}
      </div>

      {/* Coins */}
      <div data-h-fade className="pointer-events-none absolute bottom-6 right-8 z-10 hidden text-[11px] uppercase tracking-[0.3em] text-snow/40 md:block">
        {MIN_AGE}+ · Jeu responsable
      </div>
    </section>
  )
}
