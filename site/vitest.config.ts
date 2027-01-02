import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Astro keeps its Vite settings in astro.config.mjs; the tests need only the alias of the app's data.
export default defineConfig({
  resolve: { alias: { '@app': fileURLToPath(new URL('../app/src', import.meta.url)) } },
});
