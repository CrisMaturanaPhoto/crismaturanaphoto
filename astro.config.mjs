import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.crismaturana.com',
  compressHTML: true,
  build: {
    assets: '_assets',
  },
  integrations: [sitemap({ filter: (page) => !page.includes('/novios-2027-2028') && !page.includes('/temporada-chile') && !page.includes('/nomad-sessions') && !page.includes('/sesiones-nomadas') && !page.includes('/vietnam-de-norte-a-sur-2027') })],
});
