import { useCallback, useEffect, useState } from 'react'
import { domAnimation, LazyMotion } from 'framer-motion'
import { Intro } from './components/Intro'
import { Cursor } from './components/Cursor'
import { Sidebar, SIDEBAR_W } from './components/Sidebar'
import { Hero } from './components/Hero'
import { OfferCards } from './components/OfferCards'
import { Videos, VideoPlayer } from './components/Videos'
import { Hub } from './components/Hub'
import { Community } from './components/Community'
import { Footer } from './components/Footer'
import { Snow } from './components/Snow'
import './three/shared'

/**
 * Apparitions au défilement (style lekru) : chaque .rv reçoit .in dès qu'il entre à l'écran.
 * Un élément découvert en défilant reçoit aussi .rv-go le temps du fondu (il garde ensuite ses transitions de survol).
 * Une rangée qui défile sur le côté révèle toutes ses cartes avec la première.
 */
function useReveals(armed: boolean) {
  useEffect(() => {
    if (!armed) return
    const known = new WeakSet<Element>()
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        const el = e.target as HTMLElement
        const atLoad = !known.has(el)
        known.add(el)
        if (!e.isIntersecting) return
        io.unobserve(el)
        if (!atLoad) {
          const done = () => {
            el.classList.remove('rv-go')
            el.removeEventListener('transitionend', end)
          }
          const end = (ev: TransitionEvent) => ev.target === el && ev.propertyName === 'opacity' && done()
          el.addEventListener('transitionend', end)
          setTimeout(done, 1300)
          el.classList.add('rv-go')
        }
        el.classList.add('in')
        const row = el.parentElement
        if (row && row.scrollWidth > row.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(row).overflowX))
          row.querySelectorAll(':scope > .rv:not(.in)').forEach((f) => {
            io.unobserve(f)
            known.add(f)
            f.classList.add('in')
          })
      }),
    )
    const arm = () => document.querySelectorAll('.rv:not(.in)').forEach((el) => io.observe(el))
    arm()
    // éléments ajoutés plus tard (panneaux, carrousel)
    const mo = new MutationObserver(arm)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [armed])
}

export default function App() {
  const [started, setStarted] = useState(false)
  const start = useCallback(() => setStarted(true), [])
  useReveals(started)

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="grain relative">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-lg focus:bg-neon focus:px-4 focus:py-2 focus:text-ink">
          Aller au contenu
        </a>
        <Snow />
        <Intro onDone={start} />
        <Cursor />
        <Sidebar show={started} />
        <div className={`relative z-[1] ${SIDEBAR_W}`}>
          <main id="main">
            <Hero start={started} />
            <OfferCards />
            <Videos />
            <Hub />
            <Community />
          </main>
          <Footer />
        </div>
        <VideoPlayer />
      </div>
    </LazyMotion>
  )
}
