// Copia o MapLibre e gera o three.js reduzido em public/vendor.
import fs from 'node:fs';
import { build } from 'esbuild';

const de = 'node_modules/maplibre-gl/dist/', para = 'public/vendor/';
fs.mkdirSync(para, { recursive: true });
for (const f of ['maplibre-gl.mjs', 'maplibre-gl-worker.mjs', 'maplibre-gl.css']) {
  const texto = fs.readFileSync(de + f, 'utf8').replace(/\n\/\/# sourceMappingURL=.*$/m, '');
  fs.writeFileSync(para + f, texto);
}
await build({ entryPoints: ['scripts/three.js'], bundle: true, minify: true, format: 'esm', legalComments: 'none', outfile: para + 'three.min.js' });
await build({ entryPoints: ['scripts/casas.worker.js'], bundle: true, minify: true, format: 'iife', legalComments: 'none', outfile: para + 'casas.worker.js' });
fs.copyFileSync('node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2', 'public/fonts/instrument-sans.woff2');
for (const f of fs.readdirSync(para)) console.log(f, Math.round(fs.statSync(para + f).size / 1024) + ' KB');
