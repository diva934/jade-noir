import { getExternalUrl, PRESENTATION } from '../config/site'
import { Arrow, GlowButton } from './GlowButton'

/**
 * Bouton d'accès externe.
 * Désactivé tant que EXTERNAL_URL n'est pas renseignée (src/config/site.ts).
 */
export function ExternalCta({ variant = 'solid', label }: { variant?: 'solid' | 'ghost'; label?: string }) {
  const url = getExternalUrl()
  const text = label ?? PRESENTATION.cta

  if (!url) {
    return (
      <div className="flex flex-col items-start gap-2">
        <GlowButton variant={variant} disabled>
          {text}
          <Arrow />
        </GlowButton>
        <span className="pl-1 text-xs text-mist">Lien bientôt disponible</span>
      </div>
    )
  }
  return (
    <GlowButton variant={variant} href={url} external>
      {text}
      <Arrow />
      <span className="sr-only">(ouvre un site externe dans un nouvel onglet)</span>
    </GlowButton>
  )
}
