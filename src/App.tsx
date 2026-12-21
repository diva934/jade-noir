import { useCallback, useLayoutEffect, useState } from 'react'
import { domAnimation, LazyMotion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useCapabilities } from './hooks/useCapabilities'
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

gsap.registerPlugin(ScrollTrigger)

/** Apparitions génériques : [data-reveal] (fondu montant) et [data-lines] (lignes masquées). */
function useReveals() {
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-lines]').forEach((h) => {
        gsap.from(h.querySelectorAll(':scope > span > span'), { yPercent: 110, rotate: 2, duration: 1.4, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 85%', once: true } })
      })
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.from(els, { y: 40, opacity: 0, duration: 1.2, stagger: 0.08, ease: 'expo.out', overwrite: true }),
      })
    })
    return () => ctx.revert()
  }, [])
}

export default function App() {
  const caps = useCapabilities()
  const [started, setStarted] = useState(false)
  const start = useCallback(() => setStarted(true), [])
  useSmoothScroll(!caps.reducedMotion && !caps.coarse)
  useReveals()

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
