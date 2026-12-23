// Passa as capturas dos projetos para webp. Usa o sharp do Pulso, que já está instalado,
// e as capturas da pasta do portefólio: node scripts/imagens.mjs <pasta do portefólio>
import { createRequire } from 'node:module';
import path from 'node:path';
import { repositorio } from '../src/data/projetos.js';

const sharp = createRequire(new URL('../../pulso/package.json', import.meta.url))('sharp');
const origem = path.join(process.argv[2], 'public', 'projects');
const caixa = (x, y, w, t, s, cor = '#1b2a4a') => `<rect x="${x}" y="${y}" width="${w}" height="110" rx="16" fill="${cor}"/><text x="${x + w / 2}" y="${y + 50}" class="t">${t}</text><text x="${x + w / 2}" y="${y + 82}" class="s">${s}</text>`;
const arquitetura = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="900"><style>text{font-family:Arial;text-anchor:middle;fill:#fff}.t{font-size:32px;font-weight:700}.s{font-size:21px;fill:#b9c8ee}path{stroke:#5b7cfa;stroke-width:5;fill:none}</style><rect width="1440" height="900" fill="#0c1428"/><path d="M470 230V330H720V400M970 230V330H720M720 510V590M220 670V590H1220V670M553 590V670M887 590V670"/>${caixa(330, 120, 280, 'Web', 'cliente')}${caixa(830, 120, 280, 'Mobile', 'cliente')}${caixa(480, 400, 480, 'API Gateway', 'uma só entrada', '#5b7cfa')}${[['auth', 'Node, Postgres'], ['users', 'GraphQL, Mongo'], ['catalog', 'FastAPI, Postgres'], ['bookings', 'Node, Mongo']].map(([t, s], i) => caixa(80 + i * 333, 670, 280, t, s)).join('')}</svg>`);

for (const p of repositorio.findAll()) {
  await Promise.all(
    p.legendas.flatMap((_, i) =>
      (i ? [960, 1300] : [480, 960, 1300]).map((l) =>
        sharp(p.slug === 'servicosgo' ? arquitetura : path.join(origem, `${p.slug}-${i + 1}.webp`))
          .resize(l, Math.round((l * 812) / 1300), { position: 'top' })
          .webp({ quality: 72 })
          .toFile(path.join(import.meta.dirname, '..', 'public', 'img', `${p.slug}-${i + 1}-${l}.webp`)),
      ),
    ),
  );
}
