import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { YOUTUBE_CHANNEL_URL, safeHttps, validVideos, type Video } from '../config/site'
import { Icon } from './Icon'

/* ───── Lecteur : une seule fenêtre pour tout le site ───── */
let current: Video | null = null
const subs = new Set<() => void>()
export function openVideo(v: Video | null) {
  current = v
  subs.forEach((f) => f())
}
const subscribe = (f: () => void) => (subs.add(f), () => subs.delete(f))

export function VideoPlayer() {
  const v = useSyncExternalStore(subscribe, () => current)
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!v) return
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.documentElement.style.overflow = 'hidden'
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && openVideo(null)
    addEventListener('keydown', esc)
    return () => {
      removeEventListener('keydown', esc)
      document.documentElement.style.overflow = ''
      prev?.focus()
    }
  }, [v])
  return (
    <AnimatePresence>
      {v && (
        <m.div
          key="player"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] grid place-items-center bg-ink/85 p-3 backdrop-blur-md md:p-10"
          onClick={() => openVideo(null)}
          role="dialog"
          aria-modal
          aria-label={v.title}
        >
          <m.div initial={{ scale: 0.94, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, opacity: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="truncate text-sm font-semibold text-snow/80">{v.title}</p>
              <button ref={closeRef} type="button" onClick={() => openVideo(null)} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-snow/15 hover:border-snow/40" aria-label="Fermer la vidéo">
                <Icon name="close" className="h-4 w-4" stroke={2} />
              </button>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-snow/10 bg-black shadow-[0_40px_120px_-30px_rgba(100,39,181,.8)]">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
                title={v.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <p className="mt-3 text-center text-[11.5px] text-snow/40">Lecture via YouTube (mode confidentialité renforcée). Rien n’est chargé avant votre clic.</p>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}

/* ───── Section « Les dernières vidéos » ───── */
function Poster({ v, i }: { v: Video; i: number }) {
  return (
    <button
      type="button"
      onClick={() => openVideo(v)}
      className="group w-[78vw] max-w-[340px] shrink-0 snap-start text-left sm:w-[44vw] lg:w-auto lg:max-w-none"
    >
      <span className="relative block aspect-video overflow-hidden rounded-2xl border border-snow/10 bg-[radial-gradient(120%_90%_at_20%_0%,#5a1f9a,#1a0b33_55%,#0e0a1c)] transition-[border-color,transform] duration-200 ease-out-expo group-hover:-translate-y-[3px] group-hover:border-violet/70">
        {v.thumb ? (
          <img src={v.thumb} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.04]" />
        ) : (
          <span aria-hidden className="serif-i absolute -bottom-6 -right-2 text-[9rem] leading-none text-snow/[0.06]">{String(i + 1).padStart(2, '0')}</span>
        )}
        <span className="absolute inset-0 grid place-items-center">
          <span style={{ ['--i' as string]: i }} className="rv grid h-14 w-14 place-items-center rounded-full bg-ink/70 backdrop-blur transition-transform duration-[250ms] ease-out-expo group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-snow" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
      </span>
      <span style={{ ['--i' as string]: i }} className="rv mt-3 line-clamp-2 block text-[15px] font-bold leading-snug">{v.title}</span>
      {v.meta && <span className="mt-1 block text-[13px] text-snow/50">{v.meta}</span>}
    </button>
  )
}

export function Videos() {
  const videos = validVideos()
  const channel = safeHttps(YOUTUBE_CHANNEL_URL)
  const row = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const onScroll = () => {
    const r = row.current
    if (!r) return
    setEdge({ start: r.scrollLeft < 8, end: r.scrollLeft + r.clientWidth > r.scrollWidth - 8 })
  }
  useEffect(onScroll, [videos.length])
  const go = (dir: number) => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.85, behavior: 'smooth' })
  const paused = useRef(false)
  useEffect(() => {
    const r = row.current
    if (!r || videos.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => {
      if (paused.current || document.hidden || r.scrollWidth <= r.clientWidth + 4) return
      const card = r.firstElementChild as HTMLElement | null
      const step = card ? card.offsetWidth + 16 : r.clientWidth * 0.85
      if (r.scrollLeft + r.clientWidth >= r.scrollWidth - 8) r.scrollTo({ left: 0, behavior: 'smooth' })
      else r.scrollBy({ left: step, behavior: 'smooth' })
    }, 4500)
    return () => clearInterval(t)
  }, [videos.length])

  return (
    <section id="videos" className="relative scroll-mt-20 px-4 py-16 md:px-8 md:py-24" aria-labelledby="videos-title">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p style={{ ['--i' as string]: 0 }} className="rv mb-2 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.22em] text-[#ff7cc8]">
              <Icon name="youtube" className="h-4 w-4" /> Sur YouTube
            </p>
            <h2 id="videos-title" style={{ ['--i' as string]: 1 }} className="rv display text-[clamp(2.2rem,5vw,3.6rem)]">
              Les dernières <span className="serif-i text-neon-grad">vidéos</span>
            </h2>
          </div>
          <div style={{ ['--i' as string]: 2 }} className="rv flex items-center gap-2">
            {channel && (
              <a href={channel} target="_blank" rel="noopener noreferrer" className="mr-1 hidden text-sm font-semibold text-snow/70 hover:text-snow sm:inline">
                Toutes les vidéos
              </a>
            )}
            {videos.length > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} disabled={edge.start} className="grid h-11 w-11 place-items-center rounded-xl border border-snow/15 transition-[border-color,transform] duration-200 ease-out-expo hover:-translate-y-px hover:border-snow/40 disabled:opacity-30" aria-label="Vidéos précédentes">
                  <Icon name="chevL" stroke={2.2} />
                </button>
                <button type="button" onClick={() => go(1)} disabled={edge.end} className="grid h-11 w-11 place-items-center rounded-xl border border-snow/15 transition-[border-color,transform] duration-200 ease-out-expo hover:-translate-y-px hover:border-snow/40 disabled:opacity-30" aria-label="Vidéos suivantes">
                  <Icon name="chevR" stroke={2.2} />
                </button>
              </>
            )}
          </div>
        </div>

        {videos.length ? (
          <div
            ref={row}
            onScroll={onScroll}
            onPointerEnter={() => (paused.current = true)}
            onPointerLeave={() => (paused.current = false)}
            onFocus={() => (paused.current = true)}
            onBlur={() => (paused.current = false)}
            className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:-mx-8 md:px-8 lg:mx-0 lg:grid lg:auto-cols-[calc((100%-2rem)/3)] lg:grid-flow-col lg:gap-4 lg:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {videos.map((v, i) => (
              <Poster key={v.id} v={v} i={i} />
            ))}
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-2xl border border-dashed border-snow/15 bg-snow/[0.02] px-6 py-12 text-center md:py-16">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(245,43,156,.14),transparent)]" />
            <Icon name="video" className="rv relative mx-auto h-8 w-8 text-snow/40" />
            <p style={{ ['--i' as string]: 1 }} className="rv relative mt-4 text-lg font-bold">Les premières vidéos arrivent.</p>
            <p style={{ ['--i' as string]: 2 }} className="rv relative mx-auto mt-1 max-w-sm text-sm text-snow/55">Elles s’afficheront ici dès leur mise en ligne.</p>
          </div>
        )}
      </div>
    </section>
  )
}
