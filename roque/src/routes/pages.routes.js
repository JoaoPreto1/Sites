import { Router } from 'express';
import { SITE } from '../config/site.js';
import { partidas as repoPartidas } from '../repositories/index.js';
import { absolute } from '../seo/head.js';
import * as schema from '../seo/schema.js';
import * as partidas from '../services/partidas.service.js';
import * as sala from '../services/sala.service.js';
import * as torneio from '../services/torneio.service.js';
import { hojeIso } from '../utils/tempo.js';
import { documentHtml } from '../views/document.js';
import { inicio } from '../views/pages/inicio.js';
import { naoEncontrada } from '../views/pages/outras.js';
import { cartaz } from '../views/partes.js';

const router = Router();
const send = (res, opts, status = 200) => res.status(status).type('html').send(documentHtml(opts));

router.get('/', async (req, res) => {
  const [destaque, ativo, noites, aulas, lista] = await Promise.all([repoPartidas.findById('opera-1858'), torneio.ativo(), sala.noites(), sala.listaAulas(), partidas.publicadas()]);
  send(res, {
    path: '/',
    page: { description: SITE.description, schema: [schema.clube(), schema.website()] },
    body: inicio({ destaque, torneio: await torneio.detalhe(ativo.id), noite: noites[0], aulas, partidas: lista.filter((p) => p.classica && p.id !== destaque.id).slice(0, 4) }),
    scripts: ['partida'],
    bodyClass: 'com-palco',
    preload: cartaz(destaque.id).preload,
  });
});

router.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /conta\nDisallow: /direcao\n\nSitemap: ${absolute('/sitemap.xml')}\n`);
});

router.get('/sitemap.xml', async (req, res) => {
  const lista = await partidas.publicadas();
  const urls = [['/', '1.0'], ['/torneio', '0.9'], ['/aulas', '0.9'], ['/mesas', '0.8'], ['/socio', '0.8'], ['/classificacao', '0.7'], ['/partidas', '0.7'], ...lista.filter((p) => p.classica).map((p) => [`/partidas/${p.id}`, '0.6']), ['/privacidade', '0.2']];
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, p]) => `  <url><loc>${absolute(u)}</loc><lastmod>${hojeIso()}</lastmod><priority>${p}</priority></url>`).join('\n')}\n</urlset>\n`);
});

export function notFoundPage(req, res) {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Endpoint não encontrado' });
  send(res, { path: req.path, page: { title: 'Página não encontrada', description: 'Esta página não existe no Roque.', noindex: true }, body: naoEncontrada() }, 404);
}

export default router;
