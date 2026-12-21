import { COMMUNITY, SOCIALS, safeHttps } from '../config/site'
import { Icon } from './Icon'

/** « Rejoins la commu » : grand bloc Discord + autres réseaux. Liens vides = « Bientôt ». */
export function Community() {
  const discord = SOCIALS.find((s) => s.id === 'discord')
  const discordUrl = safeHttps(discord?.url)
  const others = SOCIALS.filter((s) => s.id !== 'discord')

  return (
    <section id="communaute" className="relative scroll-mt-20 px-4 py-16 md:px-8 md:py-24" aria-labelledby="commu-title">
      <div className="mx-auto max-w-[1180px]">
        <p style={{ ['--i' as string]: 0 }} className="rv mb-2 text-[12px] font-bold uppercase tracking-[0.22em] text-electric">Communauté</p>
        <h2 id="commu-title" style={{ ['--i' as string]: 1 }} className="rv display mb-8 text-[clamp(2.2rem,5vw,3.6rem)]">
          Rejoins la <span className="serif-i text-blue-grad">commu</span>
        </h2>

        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          {/* Discord */}
          <div className="relative overflow-hidden rounded-3xl border border-violet/40 bg-[radial-gradient(120%_100%_at_0%_0%,#3b1a7a,#160b2e_55%,#0d0a1a)] p-6 md:p-9">
            <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(100,39,181,.7),transparent)] blur-xl" />
            <img src="img/chip2.webp" alt="" aria-hidden loading="lazy" className="pointer-events-none absolute -right-10 bottom-4 hidden w-60 rotate-12 opacity-90 animate-[bob_6.5s_ease-in-out_infinite] md:block" />
            <div style={{ ['--i' as string]: 2 }} className="rv relative flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet animate-[flotte_4s_ease-in-out_infinite] shadow-[0_10px_30px_-8px_#6427B5]">
                <Icon name="discord" className="h-6 w-6" stroke={1.8} />
              </span>
              <p className="text-2xl font-extrabold md:text-3xl">{COMMUNITY.title}</p>
            </div>
            <ul className="relative mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2 md:max-w-[34rem]">
              {COMMUNITY.perks.map((p, i) => (
                <li key={p.title} style={{ ['--i' as string]: 3 + i }} className="rv border-l-2 border-neon/60 pl-4">
                  <p className="font-bold">{p.title}</p>
                  <p className="mt-0.5 text-[14px] leading-snug text-snow/60">{p.text}</p>
                </li>
              ))}
            </ul>
            <div style={{ ['--i' as string]: 7 }} className="rv relative mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              {discordUrl ? (
                <a href={discordUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-13 items-center gap-2.5 rounded-xl bg-snow px-6 py-3.5 font-extrabold uppercase tracking-wide text-ink transition-transform duration-200 ease-out-expo hover:-translate-y-0.5">
                  Rejoindre le Discord <Icon name="arrow" className="h-4 w-4" stroke={2.4} />
                </a>
              ) : (
                <span aria-disabled className="inline-flex cursor-not-allowed items-center gap-2.5 rounded-xl bg-snow/20 px-6 py-3.5 font-extrabold uppercase tracking-wide text-snow/60">
                  Lien bientôt disponible
                </span>
              )}
              <span className="text-[13px] text-snow/50">{COMMUNITY.note}</span>
            </div>
          </div>

          {/* Autres réseaux */}
          <div className="grid gap-4">
            {others.map((s, k) => {
              const d = (n: number) => ({ ['--i' as string]: 3 + k * 2 + n })
              const url = safeHttps(s.url)
              const inner = (
                <>
                  <span style={d(0)} className="rv grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-snow/10 bg-snow/[0.05]">
                    <Icon name={s.id} className="h-6 w-6" />
                  </span>
                  <span style={d(1)} className="rv min-w-0 flex-1">
                    <span className="block text-lg font-extrabold">{s.label}</span>
                    <span className="block text-[14px] leading-snug text-snow/55">{s.desc}</span>
                  </span>
                  {url ? (
                    <Icon name="arrow" className="h-5 w-5 shrink-0 text-snow/50 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-snow" />
                  ) : (
                    <span className="shrink-0 rounded-md bg-snow/10 px-2 py-0.5 text-[11.5px] font-semibold text-snow/60">Bientôt</span>
                  )}
                </>
              )
              const cls = 'group flex items-center gap-4 rounded-3xl border border-snow/10 bg-[linear-gradient(135deg,rgba(53,191,255,.08),rgba(14,10,28,.9)_60%)] p-5 transition-[border-color,transform] duration-[250ms] ease-out-expo md:p-6'
              return url ? (
                <a key={s.id} href={url} target="_blank" rel="noopener noreferrer" className={`${cls} hover:-translate-y-0.5 hover:border-electric/50`}>
                  {inner}
                </a>
              ) : (
                <div key={s.id} className={cls}>
                  {inner}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
