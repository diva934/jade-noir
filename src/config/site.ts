/**
 * ─────────────────────────────────────────────────────────────
 *  CONFIGURATION CENTRALE DU SITE
 * ─────────────────────────────────────────────────────────────
 */

/**
 * Lien externe de destination. Vide = boutons d'accès désactivés.
 * Seules les URL en https:// sont acceptées. Ne jamais inventer cette URL.
 */
export const EXTERNAL_URL = "";

/** Marque fictive de l'univers. */
export const BRAND = { name: "Jade Noir", short: "JN", tagline: "Maison de jeu fictive" };

/**
 * Logo de la destination externe (section « Accès »), fichier placé dans /public.
 * N'utilisez un logo tiers qu'avec l'autorisation de son titulaire. Vide = emplacement réservé.
 */
export const PARTNER_LOGO_SRC = "";
export const PARTNER_LOGO_ALT = "Logo du partenaire";

/** Textes de la section accès — sans promesse de gain. */
export const ACCESS = {
  title: ["La table", "est mise."],
  description:
    "Le bouton ci-dessous mène à une plateforme tierce indépendante, avec ses propres conditions d'utilisation et sa propre politique de confidentialité. Vérifiez que son accès est légal dans votre pays avant de continuer.",
  cta: "Entrer",
  /** Points d'information affichés sous le texte (à adapter). */
  facts: ["Réservé aux personnes majeures", "Ouverture dans un nouvel onglet", "Aucune donnée collectée ici"],
};

export const MIN_AGE = 18;

/** Ressource d'aide du bandeau « jeu responsable » (à adapter selon le pays visé). */
export const HELP_RESOURCE = {
  label: "Joueurs Info Service — 09 74 75 13 13",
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
