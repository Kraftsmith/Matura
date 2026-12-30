// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** Where the pages are served from; the app lives under /app/ on the same host (Spec - Landing §3.1). */
const SITE_URL = process.env.SITE_URL ?? 'https://maturaenglish.pl';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));

/** The fonts, pictures and recordings of the app, served from the root in `astro dev`; the build copies them (scripts/copy-public.mjs). */
const appPublic = {
  name: 'app-public',
  /** @param {import('vite').ViteDevServer} server */
  configureServer(server) {
    const root = here('../app/public').replaceAll('\\', '/');
    server.middlewares.use((req, _res, next) => {
      const path = new URL(req.url ?? '/', 'http://localhost').pathname;
      try {
        if (statSync(`${root}${decodeURIComponent(path)}`).isFile()) req.url = `/@fs/${encodeURI(root).replace(/^\//, '')}${path}`;
      } catch {
        /* not a file of the app */
      }
      next();
    });
  },
};

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'never',
  // The site and the app are one Vercel deployment: the site is the root of dist/, the app is dist/app/.
  outDir: '../app/dist',
  build: { format: 'file' },
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/potwierdz') && !page.includes('/wypisz') && !page.endsWith('/404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss(), appPublic],
    resolve: {
      // Components are imported from ../app/src; they must see this project's React, not a second copy.
      // No aliases to node_modules for that: `astro dev` then runs React's CommonJS as a module and fails.
      dedupe: ['react', 'react-dom', 'react/jsx-runtime', 'lucide-react', 'canvas-confetti'],
      alias: {
        '@app': here('../app/src'),
      },
    },
    server: { fs: { allow: [here('..')] } },
  },
});
