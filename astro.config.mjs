import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { noindexPaths } from './src/lib/noindex.mjs';

export default defineConfig({
  site: 'https://decolaseo.com.br',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !noindexPaths().some((p) => page === `https://decolaseo.com.br${p}`),
    }),
  ],
});
