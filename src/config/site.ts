/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURATION CENTRALE DU SITE
 *  Tout ce qui doit être personnalisé se trouve ici.
 * ─────────────────────────────────────────────────────────────
 */

/**
 * Lien externe de destination.
 * Laisser vide tant que l'URL définitive n'est pas connue :
 * les boutons d'accès restent alors désactivés.
 * Seules les URL en https:// sont acceptées.
 */
export const EXTERNAL_URL = "";

/** Nom affiché de la marque (texte, pas de logo tiers). */
export const BRAND_NAME = "NOCTA";

/**
 * Logo de la destination externe (section présentation).
 * Chemin vers un fichier placé dans /public, ex. "/logo-partenaire.svg".
 * N'utilisez un logo tiers que si vous avez l'autorisation de son titulaire.
 * Vide = emplacement réservé affiché.
 */
export const PARTNER_LOGO_SRC = "";
export const PARTNER_LOGO_ALT = "Logo du partenaire";

/** Textes de la section présentation (à adapter, sans promesse de gain). */
export const PRESENTATION = {
  eyebrow: "Destination",
  title: "Une plateforme de divertissement en ligne.",
  description:
    "Ce bouton vous redirige vers un site tiers indépendant, soumis à ses propres conditions d'utilisation et à sa propre politique de confidentialité. Vérifiez que son accès est légal dans votre pays avant de continuer.",
  cta: "Accéder au site",
};

/** Âge minimum affiché dans les mentions. */
export const MIN_AGE = 18;

/** Ressource d'aide affichée dans le bandeau de jeu responsable. */
export const HELP_RESOURCE = {
  label: "Joueurs Info Service — 09 74 75 13 13 (appel non surtaxé)",
  url: "https://www.joueurs-info-service.fr/",
};

/** Renvoie l'URL externe si elle est valide (https), sinon null. */
export function getExternalUrl(): string | null {
  const raw = EXTERNAL_URL.trim();
  if (!raw) return null;
  try {
    const u = new URL(raw);
    return u.protocol === "https:" ? u.toString() : null;
  } catch {
    return null;
  }
}
