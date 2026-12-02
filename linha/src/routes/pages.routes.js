import { Router } from 'express';
import { FABRICS } from '../config/site.js';
import { absolute } from '../seo/head.js';
import { store, website } from '../seo/schema.js';
import * as at from '../services/atelier.service.js';
import { documentHtml } from '../views/document.js';
import { initialData } from '../views/html.js';
import { HERO_POSTER, HERO_POSTER_SET, heroFabricsData, homeBody, homeDescription } from '../views/pages/home.js';

export function send(req, res, { status = 200, ...view }) {
  res.status(status).type('html').set('Cache-Control', 'no-cache').send(documentHtml({ ...view, path: req.path }));
}

export function sendPrivate(req, res, view) {
  res.set({ 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
  res.status(200).type('html').send(documentHtml({ ...view, bodyClass: `privado ${view.bodyClass ?? ''}`.trim(), page: { ...view.page, noindex: true }, path: req.path }));
}

export function notFoundPage(req, res) {
  send(req, res, {
    status: 404,
    bodyClass: 'privado',
    page: { title: 'Página não encontrada', description: 'Esta página não existe.', noindex: true },
    body: `<section class="perdido"><p class="mono ouro">Erro 404</p><h1>Esta costura <br><i>não leva a lado nenhum.</i></h1><p>A página que procuras mudou de sítio ou nunca existiu.</p><p class="heroi__ac"><a class="bt" href="/">Voltar ao início</a><a class="lk" href="/tecidos">Ver os tecidos</a></p></section>`,
  });
}

const router = Router();

router.get('/robots.txt', (req, res) => {
  res.type('text').send(['User-agent: *', 'Allow: /', 'Disallow: /api/', 'Disallow: /entrar', 'Disallow: /criar-conta', 'Disallow: /conta', 'Disallow: /atelier', '', `Sitemap: ${absolute('/sitemap.xml')}`].join('\n'));
});

router.get('/sitemap.xml', (req, res) => {
  const urls = ['/', '/tecidos', ...FABRICS.map((f) => `/tecidos/${f.slug}`), '/desenhar', '/marcar', '/como-funciona'];
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${absolute(p)}</loc></url>`).join('\n')}
</urlset>`);
});

router.get('/', async (req, res) => {
  send(req, res, {
    page: { description: homeDescription(), path: '/', schema: [website(), store()] },
    bodyClass: 'inicio',
    preload: [{ href: HERO_POSTER, srcset: HERO_POSTER_SET, sizes: '100vw' }],
    body: homeBody({ fabricsList: await at.fabricsWithStock() }),
    data: initialData({ fabrics: heroFabricsData() }),
    scripts: ['inicio'],
  });
});

export default router;
