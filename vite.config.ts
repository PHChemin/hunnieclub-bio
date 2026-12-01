import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import { seo } from './scripts/seo-plugin'
import { site } from './src/site.config'

/**
 * Publicação de preview (ex.: preview.phcdev.com.br) sem mexer no config final:
 *   SITE_URL      → troca a URL canônica, do Open Graph, do robots e do sitemap
 *   SITE_NOINDEX  → "true" bloqueia buscadores
 * Sem as variáveis, vale `site.url` de src/site.config.ts.
 */
const siteUrl = process.env.SITE_URL || site.url
const noindex = process.env.SITE_NOINDEX === 'true'

/**
 * base: './' keeps asset paths relative so the site works both on
 * username.github.io/repo and on a custom domain at the apex.
 */
export default defineConfig({
  base: process.env.VITE_BASE_PATH || './',
  plugins: [react(), tailwindcss(), seo({ ...site, url: siteUrl }, { noindex })],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
