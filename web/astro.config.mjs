// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Dev-only pages (src/pages/dev/*) must never ship: remove them from the build output.
const stripDevPages = {
  name: 'strip-dev-pages',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      await rm(fileURLToPath(new URL('dev/', dir)), { recursive: true, force: true });
    },
  },
};

export default defineConfig({
  site: process.env.SITE_URL || 'https://alborz-khodro.example',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/dev/') }), stripDevPages],
  vite: {
    plugins: [tailwindcss()],
  },
});
