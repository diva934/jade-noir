import { BRAND } from '../config/site'
import { Icon } from './Icon'

const TILES = [
  { href: '#plateformes', title: 'Les offres', text: 'Les deux sites qu’on recommande, avec leurs conditions.', art: ['art/chips.webp', 'art/cards.webp'], tone: 'from-[#5b1450] to-[#1b0a26]', glow: 'rgba(245,43,156,.45)' },
  { href: '#videos', title: 'Les vidéos', text: 'Nos sessions en vidéo, du dépôt au retrait.', art: ['art/roulette.webp'], tone: 'from-[#3a1a78] to-[#120a26]', glow: 'rgba(100,39,181,.6)' },
  { href: '#communaute', title: 'La commu', text: 'Le Discord, pour poser ses questions et suivre les annonces.', art: ['art/dice.webp'], tone: 'from-[#123d66] to-[#0a0f22]', glow: 'rgba(53,191,255,.4)' },
  { href: '#aide', title: 'Jouer sereinement', text: 'Limites, outils et numéros d’aide.', art: ['art/chest.webp'], tone: 'from-[#2d1a52] to-[#0e0a1c]', glow: 'rgba(217,182,106,.35)' },
]

/** « Tout au même endroit » : quatre tuiles qui renvoient vers les sections. */
export function Hub() {
  return (
    <section className="relative px-4 py-16 md:px-8 md:py-24" aria-labelledby="hub-title">
      <div className="mx-auto max-w-[1180px]">
        <p data-reveal className="mb-2 text-[12px] font-bold uppercase tracking-[0.22em] text-violet-200">{BRAND.name}</p>
        <h2 id="hub-title" data-reveal className="display mb-8 text-[clamp(2.2rem,5vw,3.6rem)]">
          Tout au même <span className="serif-i text-neon-grad">endroit</span>
        </h2>
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {TILES.map((t) => (
            <a
              key={t.title}
              href={t.href}
              data-reveal
              className={`group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl border border-snow/10 bg-gradient-to-b p-4 transition-[transform,border-color] duration-500 hover:-translate-y-1.5 hover:border-snow/25 md:p-5 ${t.tone}`}
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-2/3 opacity-70 transition-opacity duration-500 group-hover:opacity-100" style={{ background: `radial-gradient(60% 60% at 50% 40%, ${t.glow}, transparent)` }} />
              {t.art.map((src, k) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  loading="lazy"
                  className={`pointer-events-none absolute left-1/2 top-[6%] w-[78%] -translate-x-1/2 drop-shadow-[0_20px_30px_rgba(0,0,0,.5)] transition-transform duration-700 ease-out-expo group-hover:-translate-y-2 group-hover:scale-105 ${k === 1 ? 'left-[72%] top-[24%] w-[46%] rotate-12 group-hover:rotate-6' : ''}`}
                />
              ))}
              <span className="relative">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-[17px] font-extrabold md:text-xl">{t.title}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-snow/20 transition-colors group-hover:border-snow/60 group-hover:bg-snow group-hover:text-ink">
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
