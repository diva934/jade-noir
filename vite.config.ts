import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv, type Plugin } from 'vite'

/**
 * Génère robots.txt + sitemap.xml et injecte l'URL canonique au build,
 * à partir de VITE_SITE_URL (ex. VITE_SITE_URL=https://mon-domaine.com).
 * Sans cette variable, aucune URL absolue n'est inventée.
 */
function seo(siteUrl: string): Plugin {
  const base = siteUrl.replace(/\/+$/, '')
  return {
    name: 'seo-files',
    transformIndexHtml(html) {
      if (!base) return html.replace(/\s*<!--SEO_ABSOLUTE-->/, '')
      return html.replace(
        '<!--SEO_ABSOLUTE-->',
        `<link rel="canonical" href="${base}/" />\n    <meta property="og:url" content="${base}/" />\n    <meta property="og:image" content="${base}/og-image.jpg" />\n    <meta name="twitter:image" content="${base}/og-image.jpg" />`,
      )
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${base ? `Sitemap: ${base}/sitemap.xml\n` : ''}`,
      })
      if (!base) return
      const pages = ['/', '/confidentialite.html']
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
          .map((p) => `  <url><loc>${base}${p}</loc><lastmod>${today}</lastmod></url>`)
          .join('\n')}\n</urlset>\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    base: './',
    plugins: [react(), tailwindcss(), seo(env.VITE_SITE_URL ?? '')],
    build: {
      target: 'es2022',
      chunkSizeWarningLimit: 1200,
    },
  }
})
