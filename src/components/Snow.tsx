import { useEffect, useRef } from 'react'

/**
 * Fond du site : neige qui tombe lentement sur noir.
 * Dessinée sur un canvas à la définition de l'écran (nette en Retina / 4K).
 * Trois plans : poussière fine, flocons moyens, quelques gros flocons flous au premier plan.
 * prefers-reduced-motion : image fixe.
 */
type Flake = { x: number; y: number; r: number; vy: number; amp: number; freq: number; ph: number; a: number; soft: boolean }

export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    if (!ctx) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let dpr = 1
    let flakes: Flake[] = []
    let sprite: HTMLCanvasElement

    // Flocon doux pré-rendu (dégradé radial), réutilisé pour tous les flocons flous
    const makeSprite = () => {
      const s = document.createElement('canvas')
      s.width = s.height = 64
      const g = s.getContext('2d')!
      const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32)
      grd.addColorStop(0, 'rgba(255,255,255,1)')
      grd.addColorStop(0.35, 'rgba(255,255,255,.75)')
      grd.addColorStop(1, 'rgba(255,255,255,0)')
      g.fillStyle = grd
      g.fillRect(0, 0, 64, 64)
      return s
    }

    const spawn = (anyY: boolean): Flake => {
      const t = Math.random()
      // 70 % poussière, 25 % moyens, 5 % gros flous
      const layer = t < 0.7 ? 0 : t < 0.95 ? 1 : 2
      const r = layer === 0 ? 0.5 + Math.random() * 0.9 : layer === 1 ? 1.3 + Math.random() * 1.2 : 3 + Math.random() * 3.5
      return {
        x: Math.random() * w,
        y: anyY ? Math.random() * h : -10 - Math.random() * 40,
        r,
        vy: layer === 0 ? 9 + Math.random() * 10 : layer === 1 ? 16 + Math.random() * 14 : 26 + Math.random() * 18,
        amp: 6 + Math.random() * (layer === 2 ? 26 : 14),
        freq: 0.15 + Math.random() * 0.35,
        ph: Math.random() * Math.PI * 2,
        a: layer === 0 ? 0.35 + Math.random() * 0.4 : layer === 1 ? 0.55 + Math.random() * 0.4 : 0.35 + Math.random() * 0.35,
        soft: layer !== 0,
      }
    }

    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2.5)
      w = innerWidth
      h = innerHeight
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const target = Math.round(Math.min(420, (w * h) / 4200))
      if (flakes.length > target) flakes.length = target
      while (flakes.length < target) flakes.push(spawn(true))
    }

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h)
      const ts = time / 1000
      for (const f of flakes) {
        const x = f.x + Math.sin(ts * f.freq + f.ph) * f.amp
        ctx.globalAlpha = f.a
        if (f.soft) {
          const d = f.r * 2.6
          ctx.drawImage(sprite, x - d / 2, f.y - d / 2, d, d)
        } else {
          ctx.fillStyle = '#fff'
          ctx.beginPath()
          ctx.arc(x, f.y, f.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
    }

    sprite = makeSprite()
    resize()
    addEventListener('resize', resize)

    if (reduced) {
      draw(0)
      return () => removeEventListener('resize', resize)
    }

    let raf = 0
    let last = performance.now()
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]
        f.y += f.vy * dt
        if (f.y - f.r * 3 > h) flakes[i] = spawn(false)
      }
      draw(now)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
}
