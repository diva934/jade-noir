import { ACCESS, getExternalUrl } from '../config/site'
import { Bracket } from './Bracket'

/** Accès externe — désactivé tant que EXTERNAL_URL (src/config/site.ts) est vide. */
export function ExternalCta({ size = 'md', label = ACCESS.cta, note = true }: { size?: 'md' | 'lg'; label?: string; note?: boolean }) {
  const url = getExternalUrl()
  if (!url)
    return (
      <span className="inline-flex flex-col items-center gap-2">
        <Bracket size={size} disabled>
          {label}
        </Bracket>
        {note && <span className="text-[11px] uppercase tracking-[0.28em] text-smoke">Lien bientôt disponible</span>}
      </span>
    )
  return (
    <Bracket size={size} href={url} external>
      {label}
      <span className="sr-only"> (site externe, nouvel onglet)</span>
    </Bracket>
  )
}
