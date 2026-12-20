import { Cursor } from './components/Cursor'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Statement } from './components/Statement'
import { Marquee } from './components/Marquee'
import { Principles } from './components/Principles'
import { Presentation } from './components/Presentation'
import { Footer } from './components/Footer'
import './hooks/pointer'
import { domAnimation, LazyMotion } from 'framer-motion'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
    <div className="grain relative">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Aller au contenu
      </a>
      <Cursor />
      <Nav />
      <main id="main">
        <Hero />
        <Statement />
        <Marquee />
        <Principles />
        <Presentation />
      </main>
      <Footer />
    </div>
    </LazyMotion>
  )
}
