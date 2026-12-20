import { m } from 'framer-motion'
import { MIN_AGE, PARTNER_LOGO_ALT, PARTNER_LOGO_SRC, PRESENTATION } from '../config/site'
import { ExternalCta } from './ExternalCta'

/** Section de présentation de la destination externe. */
export function Presentation() {
  return (
    <section id="acces" className="relative px-4 py-24 md:px-8 md:py-36" aria-labelledby="acces-title">
      <m.div
        initial={{ opacity: 0, y: 80, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="glass relative mx-auto max-w-6xl overflow-hidden rounded-[32px] md:rounded-[44px]"
      >
        {/* Lumières */}
        <div aria-hidden className="absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full bg-white/[0.08] blur-[110px]" />
        <div aria-hidden className="absolute -bottom-48 -left-24 h-[420px] w-[420px] rounded-full bg-white/[0.05] blur-[100px]" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

        <div className="relative grid gap-12 p-7 sm:p-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:p-16">
          {/* Emplacement du logo */}
          <div className="flex flex-col gap-6">
            <span className="text-[11px] uppercase tracking-[0.42em] text-white/50">03 — {PRESENTATION.eyebrow}</span>
            <div className="relative grid aspect-[4/3] w-full max-w-sm place-items-center overflow-hidden rounded-3xl border border-white/10 bg-ink/60">
              <div aria-hidden className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:16px_16px]" />
              {PARTNER_LOGO_SRC ? (
                <img src={PARTNER_LOGO_SRC} alt={PARTNER_LOGO_ALT} className="relative max-h-[45%] max-w-[65%] object-contain" loading="lazy" decoding="async" />
              ) : (
                <div className="relative flex flex-col items-center gap-3 text-white/35">
                  <div className="grid h-16 w-16 place-items-center rounded-2xl border border-dashed border-white/25">
                    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden>
                      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <span className="text-xs uppercase tracking-[0.3em]">Logo</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h2 id="acces-title" className="text-[clamp(2.1rem,4.8vw,3.9rem)] font-semibold leading-[1] tracking-[-0.04em]">
              {PRESENTATION.title}
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/60">{PRESENTATION.description}</p>

            <ul className="mt-8 grid gap-3 text-sm text-white/70">
              {[`Accès réservé aux ${MIN_AGE} ans et plus`, 'Ouverture dans un nouvel onglet sécurisé', 'Aucune donnée collectée sur cette page'].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <ExternalCta />
            </div>
          </div>
        </div>
      </m.div>
    </section>
  )
}
