import { BRAND } from '../config/site'
import { Icon } from './Icon'

const TILES: { href: string; title: string; text: string; art: string[]; cover?: string; tone: string; glow: string }[] = [
  { href: '#plateformes', title: 'Les offres', text: 'Les deux sites qu’on recommande, avec leurs conditions.', art: ['img/vip.webp', 'img/chip6.webp'], tone: 'from-[#5b1450] to-[#1b0a26]', glow: 'rgba(245,43,156,.45)' },
  { href: '#videos', title: 'Les vidéos', text: 'Nos sessions en vidéo, du dépôt au retrait.', art: [], cover: 'img/roulette-closeup.webp', tone: 'from-[#3a1a78] to-[#120a26]', glow: 'rgba(100,39,181,.6)' },
  { href: '#communaute', title: 'La commu', text: 'Le Discord, pour poser ses questions et suivre les annonces.', art: ['img/chip2.webp', 'img/chip7.webp'], tone: 'from-[#123d66] to-[#0a0f22]', glow: 'rgba(53,191,255,.4)' },
  { href: '#aide', title: 'Jouer sereinement', text: 'Limites, outils et numéros d’aide.', art: ['img/roulette.webp'], tone: 'from-[#2d1a52] to-[#0e0a1c]', glow: 'rgba(217,182,106,.35)' },
]

/** « Tout au même endroit » : quatre tuiles qui renvoient vers les sections. */
export function Hub() {
  return (
    <section className="relative px-4 py-16 md:px-8 md:py-24" aria-labelledby="hub-title">
      <div className="mx-auto max-w-[1180px]">
        <p style={{ ['--i' as string]: 0 }} className="rv mb-2 text-[12px] font-bold uppercase tracking-[0.22em] text-violet-200">{BRAND.name}</p>
        <h2 id="hub-title" style={{ ['--i' as string]: 1 }} className="rv display mb-8 text-[clamp(2.2rem,5vw,3.6rem)]">
          Tout au même <span className="serif-i text-neon-grad">endroit</span>
        </h2>
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {TILES.map((t, i) => (
            <a
              key={t.title}
              href={t.href}
              className={`group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl border border-snow/10 bg-gradient-to-b p-4 transition-[transform,border-color,box-shadow] duration-[250ms] ease-out-expo hover:-translate-y-1 hover:border-violet/50 hover:shadow-[0_0_0_1px_rgba(100,39,181,.25),0_24px_50px_-24px_rgba(100,39,181,.7)] md:p-5 ${t.tone}`}
            >
              {t.cover && (
                <>
                  <img src={t.cover} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[30%_50%] transition-transform duration-500 ease-out-expo group-hover:scale-105" />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#120a26] via-[#120a26]/50 to-transparent" />
                </>
              )}
              <span aria-hidden className="absolute inset-x-0 top-0 h-2/3 opacity-70 transition-opacity duration-[250ms] group-hover:opacity-100" style={{ background: `radial-gradient(60% 60% at 50% 40%, ${t.glow}, transparent)` }} />
              {t.art.map((src, k) => (
                <img
                  key={src}
                  style={{ ['--i' as string]: i + k }}
                  src={src}
                  alt=""
                  loading="lazy"
                  className={`rv pointer-events-none absolute left-1/2 top-[6%] w-[78%] -translate-x-1/2 drop-shadow-[0_20px_30px_rgba(0,0,0,.5)] transition-transform duration-500 ease-out-expo group-hover:-translate-y-2 group-hover:scale-105 ${k === 1 ? 'left-[74%] top-[30%] w-[36%] rotate-12 group-hover:rotate-6' : ''}`}
                />
              ))}
              <span style={{ ['--i' as string]: i + 2 }} className="rv relative">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-[17px] font-extrabold md:text-xl">{t.title}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-snow/20 transition-[background-color,color,transform] duration-200 group-hover:translate-x-0.5 group-hover:border-snow/60 group-hover:bg-snow group-hover:text-ink">
                    <Icon name="arrow" className="h-3.5 w-3.5" stroke={2.2} />
                  </span>
                </span>
                <span className="mt-1 hidden text-[13.5px] leading-snug text-snow/60 sm:block">{t.text}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
