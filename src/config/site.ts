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
  /** Logos des moyens de paiement (rangée avant le bouton). N'affichez que ceux réellement acceptés par la plateforme. */
  payments?: { src: string; alt: string }[];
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
    payments: [
      { src: "logos/mastercard.webp", alt: "Mastercard" },
      { src: "logos/applepay-blanc.webp", alt: "Apple Pay" },
    ],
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
    logo: { src: "logos/stake-blanc.webp", alt: "Stake", text: "Stake" },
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

/* ─────────────────────────────────────────────────────────────
 *  RÉSEAUX — barre latérale, section « Communauté », pied de page
 *  url vide = bouton grisé « Bientôt ». N'inscrivez que vos vrais liens.
 * ───────────────────────────────────────────────────────────── */

export type SocialId = "discord" | "youtube" | "x" | "twitch" | "instagram" | "tiktok" | "kick";

export type Social = {
  id: SocialId;
  label: string;
  /** Une ligne qui dit ce qu'on y trouve. */
  desc: string;
  url: string;
};

export const SOCIALS: Social[] = [
  { id: "discord", label: "Discord", desc: "Le salon de la commu, les annonces en premier", url: "" },
  { id: "youtube", label: "YouTube", desc: "Les sessions en vidéo, les rediffs", url: "" },
  { id: "x", label: "X / Twitter", desc: "Les annonces au fil de l'eau", url: "" },
];

export function socialUrl(id: SocialId): string | null {
  return safeHttps(SOCIALS.find((s) => s.id === id)?.url);
}

/** Bloc Discord de la section « Communauté ». Pas de chiffres inventés : ajoutez-en seulement s'ils sont réels. */
export const COMMUNITY = {
  title: "Le serveur Discord",
  perks: [
    { title: "Annonces", text: "Les nouveautés et les liens passent ici en premier." },
    { title: "Salons", text: "On discute des sessions, on partage ses parties." },
    { title: "Entraide", text: "Une question sur un site ou un dépôt ? Quelqu'un répond." },
    { title: "Jeu responsable", text: "Un salon dédié, avec les numéros d'aide épinglés." },
  ],
  note: "Gratuit · réservé aux 18 ans et plus",
};

/* ─────────────────────────────────────────────────────────────
 *  VIDÉOS YOUTUBE
 *  id = les 11 caractères après « watch?v= ». La vidéo ne se charge
 *  qu'au clic (youtube-nocookie), rien n'est envoyé à Google avant.
 *  thumb (facultatif) = image locale dans /public, ex. "videos/ma-video.webp".
 * ───────────────────────────────────────────────────────────── */

export type Video = { id: string; title: string; meta?: string; thumb?: string };

export const YOUTUBE_CHANNEL_URL = "";
export const YOUTUBE_VIDEOS: Video[] = [];

export function validVideos(): Video[] {
  return YOUTUBE_VIDEOS.filter((v) => /^[\w-]{11}$/.test(v.id));
}

/* ─────────────────────────────────────────────────────────────
 *  OPÉRATION PROMOTIONNELLE (facultative)
 *  Ne la remplissez que si l'opération est réelle : lot réellement
 *  remis, dates fixées, organisateur identifié, règlement publié.
 *  Sans règlement (rulesUrl), le bloc ne s'affiche pas.
 *  Le compte à rebours est calculé sur endsAt, rien n'est simulé.
 * ───────────────────────────────────────────────────────────── */

export type Promotion = {
  kicker: string; // ex. "Concours de Noël"
  prize: string; // ex. "Une console" — nom générique, pas de visuel de marque sans autorisation
  prizeSub?: string; // ex. "à gagner"
  prizeImage?: string; // image libre de droits dans /public
  endsAt: string; // ISO, ex. "2026-12-24T20:00:00+01:00"
  condition: string; // conditions de participation, en clair
  resultNote?: string; // ex. "Tirage filmé, résultat publié le 25 décembre"
  rulesUrl: string; // règlement complet (obligatoire)
  ctaLabel: string;
  ctaUrl?: string;
};

export const PROMOTION: Promotion | null = null;

export function activePromotion(): Promotion | null {
  const p = PROMOTION as Promotion | null;
  if (!p || !p.rulesUrl.trim() || Number.isNaN(Date.parse(p.endsAt))) return null;
  return p;
}
