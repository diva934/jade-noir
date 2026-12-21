import { BRAND, HELP_RESOURCE, MIN_AGE } from '../config/site'
import { Logo } from './Header'

export function Footer() {
  const year = 2026
  return (
    <footer className="relative overflow-hidden border-t border-ivory/[0.06] bg-night px-4 pb-[max(env(safe-area-inset-bottom),1.5rem)] pt-20 md:px-8">
      <div aria-hidden className="absolute -right-32 bottom-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(14,138,95,.25),transparent)]" />
      <div className="relative mx-auto max-w-[1360px]">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="serif-i mt-6 max-w-xs text-2xl leading-snug text-ivory/70">Une maison de jeu imaginaire. Le reste se joue ailleurs, en conscience.</p>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Navigation</p>
            <ul className="space-y-2 text-ivory/70">
              {[['#salons', 'Salons'], ['#maison', 'La maison'], ['#rituel', 'Rituel'], ['#acces', 'Accès']].map(([h, l]) => (
                <li key={h}>
                  <a href={h} className="transition-colors hover:text-jade-light">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="eyebrow mb-5">Jeu responsable</p>
            <div className="flex gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-gold/60 font-bold text-gold">{MIN_AGE}+</span>
              <p className="text-sm leading-relaxed text-ivory/60">
                Jouer comporte des risques : endettement, isolement, dépendance. Interdit aux mineurs. Besoin d’aide ?{' '}
                <a href={HELP_RESOURCE.url} target="_blank" rel="noopener noreferrer" className="text-ivory underline decoration-jade-light/50 underline-offset-4 hover:decoration-jade-light">
                  {HELP_RESOURCE.label}
                </a>
              </p>
            </div>
          </div>
        </div>

        <p aria-hidden className="display mt-20 select-none whitespace-nowrap text-center text-[23.5vw] leading-[0.78] text-metal opacity-90 md:text-[20.5vw] xl:text-[18.5rem]" style={{ fontStretch: '62%' }}>
          {BRAND.name}
        </p>

        <div className="rule mt-8" />
        <div className="flex flex-col gap-3 py-6 text-xs text-ivory/40 md:flex-row md:items-center md:justify-between">
          <p>© {year} {BRAND.name} — univers fictif. Aucune offre, aucun gain, aucun compteur sur ce site.</p>
          <nav aria-label="Liens légaux" className="flex gap-6">
            <a href="confidentialite.html" className="hover:text-ivory">Confidentialité</a>
            <a href="#top" className="hover:text-ivory">Haut de page ↑</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
