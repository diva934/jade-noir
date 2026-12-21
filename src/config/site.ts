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

/** Renvoie l'URL si elle est valide et en https, sinon null. */
export function safeHttps(raw: string | undefined): string | null {
  const v = (raw ?? "").trim();
  if (!v) return null;
  try {
    const u = new URL(v);
    return u.protocol === "https:" ? u.toString() : null;
  } catch {
    return null;
  }
}

/** URL externe globale (EXTERNAL_URL) si valide. */
export function getExternalUrl(): string | null {
  return safeHttps(EXTERNAL_URL);
}

/* ─────────────────────────────────────────────────────────────
 *  DEUX GRANDES CARTES — section « Plateformes »
 *  Chaque carte est indépendante : logo, accroche, colonnes,
 *  pastilles, bouton principal, boutons secondaires, note.
 *  N'y inscrivez que des informations réelles et vérifiables
 *  (une offre doit être réelle, en cours, et accompagnée de ses conditions).
 * ───────────────────────────────────────────────────────────── */

export type CardIcon = "lock" | "bolt" | "shield" | "ticket" | "clock" | "info" | "play" | "heart" | "check";

export type OfferCard = {
  id: string;
  /** Couleur de la carte : rose néon ou bleu électrique. */
  theme: "pink" | "blue";
  /** Pastille en haut à droite (facultative). */
  badge?: { icon?: CardIcon; label: string };
  /** Logo : image dans /public (ex. "/logos/partenaire.svg") ; sinon le texte est affiché en grand. */
  logo: { src?: string; alt: string; text: string };
  /** Accroche : valeur en couleur + mot en blanc | petite étiquette. */
  headline: { accent: string; main: string; tag?: string };
  /** Colonnes d'informations (2 ou 3). L'icône est facultative. */
  columns: { icon?: CardIcon; label: string; value: string; sub?: string }[];
  /** Petites pastilles sous les colonnes. */
  chips?: string[];
  /** Bouton principal. url vide = utilise EXTERNAL_URL ; aucune URL = bouton désactivé. */
  cta: { label: string; url?: string };
  /** Boutons secondaires : ouvrent un encart d'information, ou un lien si url est renseignée. */
  secondary?: { icon?: CardIcon; label: string; info?: string; url?: string }[];
  /** Note sous la carte (facultative). */
  footnote?: { label: string; url?: string };
};

export const OFFER_CARDS: OfferCard[] = [
  {
    id: "carte-1",
    theme: "pink",
    logo: { alt: "Logo partenaire", text: "Partenaire" },
    headline: { accent: "18+", main: "Accès", tag: "Réservé aux majeurs" },
    columns: [
      { label: "Ouverture", value: "Nouvel onglet", sub: "lien direct" },
      { label: "Connexion", value: "HTTPS", sub: "chiffrée" },
    ],
    chips: ["Vérifiez la loi de votre pays", "Conditions du site partenaire"],
    cta: { label: "Accéder au site" },
    secondary: [
      { icon: "info", label: "Conditions", info: "Les conditions d'utilisation applicables sont celles du site partenaire. Lisez-les avant de créer un compte." },
      { icon: "heart", label: "Jeu responsable", info: "Fixez-vous un budget et une durée avant de jouer. Besoin d'aide : Joueurs Info Service, 09 74 75 13 13." },
    ],
    footnote: { label: "Aucune promesse de gain sur cette page" },
  },
  {
    id: "carte-2",
    theme: "blue",
    badge: { icon: "shield", label: "18+ uniquement" },
    logo: { alt: "Logo partenaire", text: "Partenaire" },
    headline: { accent: "0", main: "Traceur", tag: "Sur cette page" },
    columns: [
      { icon: "lock", label: "Connexion", value: "HTTPS" },
      { icon: "bolt", label: "Accès", value: "Direct" },
      { icon: "check", label: "Données", value: "Aucune" },
    ],
    chips: ["Nouvel onglet"],
    cta: { label: "Créer mon compte" },
    secondary: [
      { icon: "play", label: "Comment ça marche", info: "Le bouton ouvre le site partenaire dans un nouvel onglet. L'inscription et les conditions se font directement chez lui." },
      { icon: "shield", label: "Confidentialité", url: "confidentialite.html" },
    ],
    footnote: { label: "Jouer comporte des risques", url: "https://www.joueurs-info-service.fr/" },
  },
];
