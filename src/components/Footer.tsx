import { BRAND_NAME, HELP_RESOURCE, MIN_AGE } from '../config/site'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative mt-10 border-t border-white/[0.07] px-5 pb-[max(env(safe-area-inset-bottom),2rem)] pt-16 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Jeu responsable */}
        <div className="glass mb-16 flex flex-col gap-5 rounded-3xl p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="flex items-start gap-5">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/30 text-lg font-semibold">
              {MIN_AGE}+
            </span>
            <div>
              <p className="font-medium">Jouer comporte des risques : endettement, isolement, dépendance.</p>
              <p className="mt-1 text-sm text-white/55">
                Interdit aux mineurs. Vérifiez la législation de votre pays. Besoin d'aide ?{' '}
                <a href={HELP_RESOURCE.url} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:decoration-white">
                  {HELP_RESOURCE.label}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="text-[clamp(3rem,12vw,9rem)] font-bold leading-none tracking-[-0.06em] text-chrome">{BRAND_NAME}</p>
          <nav aria-label="Liens légaux" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/50">
            <a href="/confidentialite.html" className="hover:text-white">Confidentialité</a>
            <a href="#top" className="hover:text-white">Haut de page ↑</a>
          </nav>
        </div>
        <div className="hairline my-8" />
        <p className="text-xs leading-relaxed text-white/35">
          © {year} {BRAND_NAME}. Ce site est indépendant et n'est affilié à aucun fabricant de smartphones ; le téléphone représenté est un modèle 3D générique.
          Les marques citées appartiennent à leurs propriétaires respectifs.
        </p>
      </div>
    </footer>
  )
}
