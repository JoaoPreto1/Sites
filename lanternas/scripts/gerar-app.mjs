// Gera public/sw.js: o service worker com as rotas do servidor lá dentro, para a app funcionar no telemóvel sem o computador.
// Corre sozinho antes do "npm run dev" e do "npm start".
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const sw = (f) => `${raiz}src/sw/${f}`;

// troca as peças do Node (Express, ficheiros) pelas versões do telemóvel
const trocas = {
  name: 'trocas',
  setup(b) {
    b.onResolve({ filter: /^express$/ }, () => ({ path: sw('express.js') }));
    b.onResolve({ filter: /^express-validator$/ }, () => ({ path: sw('validador.js') }));
    b.onResolve({ filter: /\/plataforma\.js$/ }, (a) => (a.importer.includes('services') ? { path: sw('plataforma.js') } : undefined));
  },
};

const r = await build({
  entryPoints: [sw('app.js')],
  bundle: true,
  format: 'iife',
  globalName: 'LanternasApp',
  platform: 'browser',
  target: 'chrome100',
  charset: 'utf8',
  write: false,
  logLevel: 'warning',
  plugins: [trocas],
});
const codigo = r.outputFiles[0].text;

// ficheiros que a app guarda logo ao instalar
const lista = (pasta, prefixo) =>
  readdirSync(`${raiz}public/${pasta}`, { recursive: true })
    .map((f) => f.replace(/\\/g, '/'))
    .filter((f) => /\.[a-z0-9]+$/i.test(f))
    .map((f) => `${prefixo}${f}`);
const BASE = [
  '/offline.html',
  '/manifest.webmanifest',
  ...lista('css', '/css/'),
  ...lista('js', '/js/'),
  ...lista('fonts', '/fonts/'),
  ...lista('img', '/img/'),
  '/vendor/hanzi-writer.js',
  '/vendor/three.module.js',
  '/wenkai/lxgwwenkai-regular.css',
];

const versao = createHash('sha1').update(codigo).update(JSON.stringify(BASE)).update(readFileSync(sw('carregador.js'))).digest('hex').slice(0, 10);
// a versão também muda quando muda o css ou o js das páginas
const hashPublico = createHash('sha1');
for (const f of BASE.filter((f) => /^\/(css|js)\//.test(f))) hashPublico.update(readFileSync(`${raiz}public${f}`));
const final = readFileSync(sw('carregador.js'), 'utf8')
  .replace('__VERSAO__', `${versao}-${hashPublico.digest('hex').slice(0, 6)}`)
  .replace('__BASE__', JSON.stringify(BASE));

writeFileSync(`${raiz}public/sw.js`, `${final}\n// ---------- As rotas do servidor (geradas a partir de src/) ----------\nfunction arrancarApp() {\n${codigo}\nreturn LanternasApp;\n}\n`);
console.log(`public/sw.js gerado (${Math.round((final.length + codigo.length) / 1024)} KB, ${BASE.length} ficheiros base)`);
