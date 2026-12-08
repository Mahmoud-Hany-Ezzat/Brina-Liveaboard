// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://liveaboard-brina1-redsea.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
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
