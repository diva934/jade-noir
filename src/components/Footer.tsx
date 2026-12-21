import { BRAND, HELP_RESOURCE, MIN_AGE, SOCIALS, safeHttps } from '../config/site'
import { Logo } from './Sidebar'

export function Footer() {
  const year = new Date().getFullYear()
  const socials = SOCIALS.map((s) => ({ ...s, href: safeHttps(s.url) }))
  return (
    <footer className="relative overflow-hidden px-4 pb-[max(env(safe-area-inset-bottom),1.5rem)] pt-10 md:px-8">
      {/* Jeu responsable */}
      <div id="aide" className="mx-auto mb-12 flex max-w-[1180px] scroll-mt-24 flex-col gap-5 rounded-3xl border border-electric/25 bg-[linear-gradient(120deg,rgba(53,191,255,.08),rgba(14,10,28,.9)_55%)] p-6 md:flex-row md:items-center md:p-8">
        <span className="rv grid h-16 w-16 shrink-0 place-items-center rounded-full border-2 border-electric/60 text-xl font-extrabold text-blue-grad">{MIN_AGE}+</span>
        <div style={{ ['--i' as string]: 1 }} className="rv flex-1">
          <p className="text-lg font-extrabold">Jouer doit rester un loisir</p>
          <p className="mt-1 max-w-2xl text-[14.5px] leading-relaxed text-snow/60">
            Fixe-toi un budget et une durée avant de commencer, et ne cherche jamais à « te refaire ». Les sites proposent des limites de dépôt et l’auto-exclusion : sers-t’en.
          </p>
        </div>
        <a href={HELP_RESOURCE.url} target="_blank" rel="noopener noreferrer" style={{ ['--i' as string]: 2 }} className="rv shrink-0 rounded-xl border border-electric/50 px-5 py-3 text-sm font-bold transition-colors duration-200 hover:bg-electric/10">
          {HELP_RESOURCE.label}
        </a>
      </div>

      <div className="relative mx-auto max-w-[1180px] rounded-3xl border border-snow/[0.06] bg-night/80 px-6 pb-6 pt-10 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div style={{ ['--i' as string]: 0 }} className="rv md:col-span-5">
            <Logo />
            <p className="mt-4 max-w-xs text-[14.5px] leading-relaxed text-snow/55">Les sites qu’on utilise, nos vidéos et la communauté {BRAND.name}, au même endroit.</p>
          </div>
          <div style={{ ['--i' as string]: 1 }} className="rv md:col-span-2">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-snow/40">Le site</p>
            <ul className="space-y-2 text-[14.5px] text-snow/75">
              {[
                ['#plateformes', 'Offres'],
                ['#videos', 'Vidéos'],
                ['#communaute', 'Communauté'],
              ].map(([h, l]) => (
                <li key={h}>
                  <a href={h} className="hover:text-snow">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div style={{ ['--i' as string]: 2 }} className="rv md:col-span-3">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-snow/40">Officiel</p>
            <ul className="space-y-2 text-[14.5px] text-snow/75">
              {socials.map((s) => (
                <li key={s.id}>
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-snow">{s.label}</a>
                  ) : (
                    <span className="text-snow/35">{s.label} · bientôt</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ ['--i' as string]: 3 }} className="rv md:col-span-2">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-snow/40">Aide</p>
            <ul className="space-y-2 text-[14.5px] text-snow/75">
              <li><a href="#aide" className="hover:text-snow">Jeu responsable</a></li>
              <li><a href="confidentialite.html" className="hover:text-snow">Confidentialité</a></li>
            </ul>
          </div>
        </div>

        <div className="rule mt-10" />
        <p className="pt-5 text-[12.5px] text-snow/45">
          © {year} {BRAND.name} · <a href="confidentialite.html" className="underline underline-offset-2 hover:text-snow">Confidentialité</a>
        </p>
        <p className="mt-2 text-[12px] leading-relaxed text-snow/35">
          {MIN_AGE}+ · Interdit aux mineurs. Les liens mènent vers des sites tiers indépendants : vérifie que leur accès est légal dans ton pays. Jouer comporte des risques : endettement, isolement, dépendance.
        </p>
      </div>
    </footer>
  )
}
