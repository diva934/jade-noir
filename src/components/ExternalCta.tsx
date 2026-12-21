import { ACCESS, getExternalUrl, safeHttps } from '../config/site'
import { Bracket, type Accent } from './Bracket'

/**
 * Accès externe — désactivé tant qu'aucune URL https n'est configurée.
 * `url` permet à une carte d'avoir son propre lien ; sinon EXTERNAL_URL (src/config/site.ts).
 */
export function ExternalCta({
  size = 'md',
  label = ACCESS.cta,
  note = true,
  accent = 'pink',
  url: own,
  className = '',
}: {
  size?: 'md' | 'lg'
  label?: string
  note?: boolean
  accent?: Accent
  url?: string
  className?: string
}) {
  const url = own !== undefined ? safeHttps(own) : getExternalUrl()
  if (!url)
    return (
      <span className="inline-flex flex-col items-center gap-2">
        <Bracket size={size} accent={accent} disabled className={className}>
          {label}
        </Bracket>
        {note && <span className="text-[11px] uppercase tracking-[0.28em] text-smoke">Lien bientôt disponible</span>}
      </span>
    )
  return (
    <Bracket size={size} accent={accent} href={url} external className={className}>
      {label}
      <span className="sr-only"> (site externe, nouvel onglet)</span>
    </Bracket>
  )
}
