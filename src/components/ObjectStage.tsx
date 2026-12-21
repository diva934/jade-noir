import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Objets du hero : rendus détourés (public/img), animés en 2D.
 * x / y : position du centre en % du hero ; w : largeur (vw, bornée par max en px) ;
 * depth : force de la parallaxe (souris + défilement) ; blur : profondeur de champ.
 * Les largeurs max restent sous la moitié de la définition des images pour rester nettes sur écran Retina.
 */
type Obj = { src: string; x: number; y: number; w: number; max: number; depth: number; rot: number; blur?: number; float: number; mobile?: boolean; z?: number; mx?: number; my?: number; mw?: number }

const OBJECTS: Obj[] = [
  // arrière-plan (flou)
  { src: 'img/chip1.webp', x: 30, y: 13, w: 11, max: 300, depth: 0.25, rot: -6, blur: 3, float: 9 },
  { src: 'img/chip7.webp', x: 72, y: 10, w: 8, max: 220, depth: 0.3, rot: 10, blur: 2.5, float: 11 },
  { src: 'img/chip5.webp', x: 88, y: 58, w: 7, max: 180, depth: 0.35, rot: -14, blur: 2, float: 8, mobile: true, mx: 18, my: 50, mw: 16 },
  // plan moyen
  { src: 'img/chip4.webp', x: 10, y: 66, w: 14, max: 300, depth: 0.6, rot: 8, float: 7 },
  { src: 'img/chip6.webp', x: 89, y: 26, w: 12, max: 250, depth: 0.7, rot: -10, float: 6.5, mobile: true },
  { src: 'img/chip8.webp', x: 74, y: 92, w: 13, max: 340, depth: 0.8, rot: 6, float: 7.5 },
  // premier plan
  { src: 'img/chip2.webp', x: 9, y: 26, w: 19, max: 470, depth: 1.25, rot: -8, float: 6, mobile: true, z: 2 },
  { src: 'img/vip.webp', x: 88, y: 72, w: 15, max: 520, mobile: true, mx: 78, my: 49, mw: 34, depth: 1.5, rot: 12, float: 5.5, z: 2 },
  { src: 'img/chip3.webp', x: 20, y: 90, w: 10, max: 220, depth: 1.1, rot: 14, float: 6.8, z: 2 },
]

export function ObjectStage({ start, reducedMotion }: { start: boolean; reducedMotion: boolean }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || !start) return
    const layers = gsap.utils.toArray<HTMLElement>('[data-depth]', el)
    const ctx = gsap.context(() => {
      // entrée
      gsap.from(layers, {
        opacity: 0,
        scale: 0.6,
        y: (i) => 120 + i * 10,
        duration: reducedMotion ? 0.01 : 1.8,
        stagger: 0.06,
        ease: 'expo.out',
        delay: 0.25,
      })
      if (reducedMotion) return
      // parallaxe au défilement
      layers.forEach((l) => {
        const d = Number(l.dataset.depth)
        gsap.to(l, { yPercent: -40 * d, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
      })
    }, el)

    if (reducedMotion || matchMedia('(pointer: coarse)').matches) return () => ctx.revert()
    // parallaxe à la souris
    const movers = layers.map((l) => ({
      d: Number(l.dataset.depth),
      x: gsap.quickTo(l.firstElementChild, 'x', { duration: 1.2, ease: 'power3.out' }),
      y: gsap.quickTo(l.firstElementChild, 'y', { duration: 1.2, ease: 'power3.out' }),
    }))
    const move = (e: PointerEvent) => {
      const nx = e.clientX / innerWidth - 0.5
      const ny = e.clientY / innerHeight - 0.5
      movers.forEach((m) => {
        m.x(-nx * 46 * m.d)
        m.y(-ny * 30 * m.d)
      })
    }
    addEventListener('pointermove', move, { passive: true })
    return () => {
      removeEventListener('pointermove', move)
      ctx.revert()
    }
  }, [start, reducedMotion])

  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute inset-0 select-none" style={{ visibility: start ? 'visible' : 'hidden' }}>
      {/* Roulette centrale */}
      <div data-depth="0.45" className="absolute left-1/2 top-[13%] z-[1] w-[min(92vw,640px)] -translate-x-1/2 sm:top-[8%] md:top-[5%] md:w-[min(38vw,540px)]">
        <div>
          <div className={reducedMotion ? '' : 'animate-[hero-drift_7s_ease-in-out_infinite]'}>
            <div className="absolute inset-x-[8%] bottom-[2%] h-[30%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(245,43,156,.45),rgba(100,39,181,.25)_55%,transparent)] blur-2xl" />
            <img src="img/roulette.webp" alt="" width={2134} height={1458} decoding="async" fetchPriority="high" className="relative w-full drop-shadow-[0_50px_60px_rgba(0,0,0,.55)]" />
          </div>
        </div>
      </div>

      {OBJECTS.map((o) => (
        <div
          key={o.src}
          data-depth={o.depth}
          className={`absolute left-[var(--mx)] top-[var(--my)] w-[var(--mw)] md:left-[var(--x)] md:top-[var(--y)] md:w-[var(--w)] ${o.mobile ? '' : 'hidden md:block'}`}
          style={{
            ['--x' as string]: `${o.x}%`,
            ['--y' as string]: `${o.y}%`,
            ['--w' as string]: `clamp(64px, ${o.w}vw, ${o.max}px)`,
            ['--mx' as string]: `${o.mx ?? o.x}%`,
            ['--my' as string]: `${o.my ?? o.y}%`,
            ['--mw' as string]: o.mw ? `${o.mw}vw` : `clamp(64px, ${o.w}vw, ${o.max}px)`,
            zIndex: o.z ?? 0,
            translate: '-50% -50%',
          }}
        >
          <div>
            <div
              className={reducedMotion ? '' : 'animate-[hero-bob_var(--t)_ease-in-out_infinite]'}
              style={{ ['--t' as string]: `${o.float}s`, ['--r' as string]: `${o.rot}deg`, rotate: `${o.rot}deg`, animationDelay: `-${(o.x % 7).toFixed(1)}s` }}
            >
              <img
                src={o.src}
                alt=""
                decoding="async"
                className="w-full drop-shadow-[0_30px_30px_rgba(0,0,0,.45)]"
                style={o.blur ? { filter: `blur(${o.blur}px) brightness(.8)` } : undefined}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
