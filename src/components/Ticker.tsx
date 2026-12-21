const A = ['Roulette', 'Blackjack', 'Baccara', 'Poker', 'Craps', 'Punto banco']
const SUITS = ['♠', '♦', '♣', '♥']

/** Deux bandeaux croisés : feutre plein et contour, sens opposés — transition hero → plateformes. */
export function Ticker() {
  const row = (outline: boolean) =>
    [0, 1].map((k) => (
      <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
        {A.map((w, i) => (
          <span key={i} className="flex items-center">
            <span
              className={`display px-6 text-[clamp(2.4rem,6vw,4.6rem)] ${outline ? 'text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.35)]' : 'text-snow'}`}
              style={{ fontStretch: '64%' }}
            >
              {w}
            </span>
            <span className={`text-2xl ${i % 2 ? 'text-electric' : outline ? 'text-snow/30' : 'text-ink/70'}`}>{SUITS[i % 4]}</span>
          </span>
        ))}
      </div>
    ))
  return (
    <div className="relative z-10 -my-6 h-[190px] overflow-hidden md:h-[240px]" role="presentation">
      <div className="absolute left-[-5%] top-[38%] w-[110%] -rotate-[4deg] border-y border-snow/10 bg-ink py-3">
        <div className="marquee marquee-rev flex w-max" style={{ ['--dur' as string]: '55s' }}>
          {row(true)}
        </div>
      </div>
      <div className="felt absolute left-[-5%] top-[22%] w-[110%] rotate-[2.5deg] py-3 shadow-[0_20px_60px_-10px_rgba(0,0,0,.8)]">
        <div className="marquee relative flex w-max" style={{ ['--dur' as string]: '42s' }}>
          {row(false)}
        </div>
      </div>
    </div>
  )
}
