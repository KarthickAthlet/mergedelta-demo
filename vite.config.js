import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Three static pages, so MergeDelta can measure more than one route.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        menu: resolve(import.meta.dirname, 'menu.html'),
        visit: resolve(import.meta.dirname, 'visit.html'),
      },
    },
  },
});
