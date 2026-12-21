// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { discoveryFiles } from './src/lib/discovery.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://puzzle-v3-web.vercel.app/',
  integrations: [discoveryFiles()],
  vite: { plugins: [tailwindcss()] },
});
