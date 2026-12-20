/** Fallback sans WebGL : téléphone en CSS pur, léger et accessible. */
export function StaticPhone({ animate }: { animate: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center md:justify-end md:pr-[10vw]" aria-hidden>
      <div className="absolute h-[60vmin] w-[60vmin] rounded-full bg-white/10 blur-[90px]" />
      <div
        className={`relative aspect-[1/2.08] w-[46vmin] max-w-[260px] rounded-[2.6rem] p-[6px] ${animate ? 'animate-[phone-float_6s_ease-in-out_infinite]' : ''}`}
        style={{
          background: 'linear-gradient(135deg,#f5f5f7 0%,#8b8b90 30%,#e7e7ea 55%,#5d5d62 80%,#d9d9dd 100%)',
          boxShadow: '0 60px 120px -30px rgba(0,0,0,.9), 0 0 0 1px rgba(255,255,255,.2) inset',
          transform: 'rotate(-8deg)',
        }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[2.2rem] bg-[radial-gradient(circle_at_50%_42%,#3a3a3f_0%,#0b0b0d_55%,#060607_100%)]">
          <div className="absolute left-1/2 top-3 h-2 w-2 -translate-x-1/2 rounded-full bg-black" />
          <div className="absolute left-1/2 top-[42%] h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#c9c9cf_35%,#3a3a3e_80%)]" />
          <p className="absolute inset-x-0 top-[66%] text-center text-[11px] font-semibold tracking-[0.6em] text-white/90">NOCTA</p>
          <div className="absolute inset-x-6 bottom-10 h-10 rounded-2xl border border-white/10 bg-white/5" />
        </div>
      </div>
      <style>{`@keyframes phone-float{0%,100%{transform:rotate(-8deg) translateY(0)}50%{transform:rotate(-6deg) translateY(-14px)}}`}</style>
    </div>
  )
}
