import { useEffect, useState } from 'react'
import { BRAND } from '../config/site'

/**
 * Voile de chargement (style lekru) : logo qui respire, puis fondu rapide (240 ms)
 * dès que les polices sont prêtes, 900 ms au plus.
 */
export function Intro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<'on' | 'out' | 'gone'>('on')

  useEffect(() => {
    let done = false
    const finish = () => {
      if (done) return
      done = true
      onDone()
      setPhase('out')
      setTimeout(() => setPhase('gone'), 240)
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finish()
    Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 900))]).then(() => setTimeout(finish, 60))
    const safety = setTimeout(finish, 3000)
    return () => clearTimeout(safety)
  }, [onDone])

  if (phase === 'gone') return null
  return (
    <div className={`fixed inset-0 z-[150] bg-ink transition-opacity duration-[240ms] ${phase === 'out' ? 'opacity-0' : 'opacity-100'}`} aria-hidden>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 animate-[kl-entre_.3s_ease_both]">
        <div className="grid h-20 w-20 place-items-center rounded-full border-[3px] border-dashed border-neon/80 bg-plum shadow-[0_0_60px_rgba(245,43,156,.35)] animate-[kl-souffle_1.6s_ease-in-out_infinite]">
          <span className="serif-i text-3xl text-snow">{BRAND.short}</span>
        </div>
        <div className="display flex overflow-hidden text-2xl tracking-[0.3em] text-snow">{BRAND.name.toUpperCase()}</div>
        <div className="rule w-48" />
      </div>
    </div>
  )
}
