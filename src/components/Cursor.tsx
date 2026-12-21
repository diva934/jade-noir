import { useEffect, useState } from 'react'
import { AnimatePresence, m, useMotionValue, useSpring } from 'framer-motion'

/** Curseur personnalisé (ordinateur uniquement) : point + anneau, libellé contextuel via data-cursor. */
export function Cursor() {
  const [on] = useState(() => typeof window !== 'undefined' && matchMedia('(pointer: fine) and (hover: hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [label, setLabel] = useState<string | null>(null)
  const [hover, setHover] = useState(false)
  const [vis, setVis] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 380, damping: 34, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 380, damping: 34, mass: 0.6 })

  useEffect(() => {
    if (!on) return
    document.documentElement.classList.add('has-cursor')
    const mv = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVis(true)
      const t = e.target as Element
      const c = t.closest('[data-cursor]') as HTMLElement | null
      setLabel(c?.dataset.cursor || null)
      setHover(!!t.closest('a,button'))
    }
    const out = () => setVis(false)
    addEventListener('pointermove', mv, { passive: true })
    document.addEventListener('pointerleave', out)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      removeEventListener('pointermove', mv)
      document.removeEventListener('pointerleave', out)
    }
  }, [on, x, y])

  if (!on) return null
  const size = label ? 92 : hover ? 56 : 30
  return (
    <>
      <m.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[200] grid place-items-center rounded-full border border-jade-light/70"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%', background: label ? 'rgba(47,224,160,.92)' : 'transparent' }}
        animate={{ width: size, height: size, opacity: vis ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      >
        <AnimatePresence>
          {label && (
            <m.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} className="display text-[15px] text-ink" style={{ fontStretch: '75%' }}>
              {label}
            </m.span>
          )}
        </AnimatePresence>
      </m.div>
      <m.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[200] h-1.5 w-1.5 rounded-full bg-jade-light" style={{ x, y, translateX: '-50%', translateY: '-50%' }} animate={{ opacity: vis && !label ? 1 : 0 }} />
    </>
  )
}
