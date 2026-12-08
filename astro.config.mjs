// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Defaults are for the real domain. The GitHub Pages workflow overrides them
  // (e.g. https://mahmoud-hany-ezzat.github.io + /Brina-Liveaboard).
  site: process.env.SITE_URL || 'https://liveaboard-brina1-redsea.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // English at the root, translations in /it/, /ru/, /de/: adds hreflang alternates to the sitemap.
      i18n: { defaultLocale: 'en', locales: { en: 'en', it: 'it', ru: 'ru', de: 'de' } },
    }),
  ],
  build: {
    // Inline small stylesheets so first paint needs no extra request.
    inlineStylesheets: 'auto',
  },
  image: {
    responsiveStyles: true,
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});
