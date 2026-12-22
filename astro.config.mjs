// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { discoveryFiles } from './src/lib/discovery.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://puzzlemarketing.es/',
  integrations: [discoveryFiles()],
  vite: { plugins: [tailwindcss()] },
});
