import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';

/**
 * The intro (src/intro/boot.ts) is its own entry so it starts before the main React bundle has
 * downloaded and parsed. In dev it is injected here; for production scripts/build.mjs injects the
 * built file (from the manifest) ahead of the main script.
 */
function introEntry(): Plugin {
  return {
    name: 'intro-entry',
    apply: 'serve',
    transformIndexHtml: html => html.replace('<div id="root"></div>', '<div id="root"></div>\n    <script type="module" src="/src/intro/boot.ts"></script>'),
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), introEntry()],
  build: {
    manifest: true,
    rollupOptions: {
      input: { index: resolve(import.meta.dirname, 'index.html'), intro: resolve(import.meta.dirname, 'src/intro/boot.ts') },
    },
    // Never inline fonts as base64 into the render-blocking CSS; small images may still be inlined.
    assetsInlineLimit: (file: string) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined),
  },
});
