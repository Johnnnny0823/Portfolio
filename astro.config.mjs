import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://johnnnny0823.github.io',
  base: '/Portfolio',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
