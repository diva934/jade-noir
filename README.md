# NOCTA — Landing page immersive

Vite · React 19 · TypeScript · Tailwind CSS 4 · React Three Fiber · GSAP · Framer Motion

## Démarrer

```bash
npm install
npm run dev        # développement
npm run build      # production → dist/
npm run preview    # tester le build
```

## Configuration — `src/config/site.ts`

| Constante | Rôle |
|---|---|
| `EXTERNAL_URL` | Lien de destination. Vide = boutons désactivés (« Lien bientôt disponible »). Seul `https://` est accepté. |
| `BRAND_NAME` | Nom affiché. |
| `PARTNER_LOGO_SRC` | Logo de la section « Accès » (fichier dans `public/`). N'utilisez un logo tiers qu'avec l'accord de son titulaire. |
| `PRESENTATION` | Titre, description et libellé du bouton. |
| `HELP_RESOURCE` | Ressource d'aide affichée dans le bandeau « jeu responsable ». |

## SEO

Définir le domaine au build pour générer `sitemap.xml`, l'URL canonique et les balises `og:url` / `og:image` :

```bash
VITE_SITE_URL=https://votre-domaine.com npm run build
```

Sans cette variable, aucune URL absolue n'est inventée (seul `robots.txt` est produit).

## Architecture

```
src/
  config/site.ts            configuration centrale
  hooks/useCapabilities.ts  WebGL, prefers-reduced-motion, tactile, petit écran
  hooks/pointer.ts          position souris partagée (sans re-render)
  components/
    Hero.tsx                titre GSAP, parallaxe ScrollTrigger, chargement différé de la 3D
    three/HeroScene.tsx     scène R3F : téléphone, objets chromés, particules, éclairage procédural
    three/Phone.tsx         smartphone générique en primitives (aucune marque)
    StaticPhone.tsx         fallback CSS si WebGL indisponible
    Statement / Marquee / Principles / Presentation / Footer
    GlowButton, ExternalCta, Cursor, Nav
public/confidentialite.html  modèle de politique de confidentialité (à compléter)
```

## Performance & accessibilité

- Three.js est dans un chunk séparé, chargé au repos du navigateur ; le rendu s'arrête quand la hero sort de l'écran.
- Mobile : moins d'objets et de particules, DPR plafonné, pas d'ombres de contact ni d'antialiasing.
- `prefers-reduced-motion` : rotation, flottement, particules et animations de scroll désactivés.
- Aucun HDR ni police distante : tout est servi depuis le domaine.
- Curseur personnalisé uniquement sur pointeur fin (souris).
