// Production build: client bundle, then a build-time prerender of the page into dist/index.html.
// Accepts the same `--base=/Portfolio/` flag as `vite build` (used by the GitHub Pages workflow).
import { build } from 'vite';
import { readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const baseArg = process.argv.find(arg => arg.startsWith('--base='));
const base = baseArg ? baseArg.slice('--base='.length) : undefined;
const root = resolve(import.meta.dirname, '..');
const ssrOut = resolve(root, 'dist-ssr');

await build({ root, base, logLevel: 'info' });
await build({ root, base, logLevel: 'warn', build: { ssr: 'src/entry-server.tsx', outDir: ssrOut, emptyOutDir: true } });

const { render } = await import(pathToFileURL(resolve(ssrOut, 'entry-server.js')).href);
const html = render();
const indexPath = resolve(root, 'dist/index.html');
const template = await readFile(indexPath, 'utf8');
if (!template.includes('<div id="root"></div>')) throw new Error('dist/index.html: #root placeholder not found');
let page = template.replace('<div id="root"></div>', `<div id="root" data-prerendered>${html}</div>`);

// Inject the intro entry ahead of the main bundle (and preload what it imports), using the manifest.
const manifest = JSON.parse(await readFile(resolve(root, 'dist/.vite/manifest.json'), 'utf8'));
const intro = manifest['src/intro/boot.ts'];
if (!intro) throw new Error('manifest: src/intro/boot.ts entry missing');
const prefix = base ?? './';
const preloads = (intro.imports ?? []).map(key => `<link rel="modulepreload" crossorigin href="${prefix}${manifest[key].file}">`).join('');
const introCss = (intro.css ?? []).map(file => `<link rel="stylesheet" crossorigin href="${prefix}${file}">`).join('');
page = page.replace('<script type="module" crossorigin', `${introCss}${preloads}<script type="module" crossorigin src="${prefix}${intro.file}"></script>\n    <script type="module" crossorigin`);

// Inline the entry stylesheets (main + intro) so the first paint does not wait for extra requests.
for (const link of page.match(/<link rel="stylesheet" crossorigin href="[^"]+\.css">/g) ?? []) {
  const href = link.match(/href="([^"]+)"/)[1];
  const file = resolve(root, 'dist', href.replace(base ?? './', '').replace(/^\.?\//, ''));
  const css = await readFile(file, 'utf8');
  page = page.replace(link, `<style>${css}</style>`);
  console.log(`Inlined ${Math.round(css.length / 1024)} KB of CSS (${href.split('/').pop()})`);
}
await writeFile(indexPath, page);
await rm(ssrOut, { recursive: true, force: true });
console.log(`Prerendered ${Math.round(html.length / 1024)} KB of HTML into dist/index.html (base: ${base ?? './'})`);
