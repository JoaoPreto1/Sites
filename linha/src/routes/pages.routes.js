import { Router } from 'express';
import { APPOINTMENTS, FABRICS, GARMENTS, PATTERNS, SEASONS, TAILORS } from '../config/site.js';
import { absolute } from '../seo/head.js';
import { breadcrumbs, fabricList, faq, fabricProduct, store, website } from '../seo/schema.js';
import { FAQ, howBody } from '../views/pages/como.js';
import { clientBody, loginBody, registerBody, staffBody } from '../views/pages/conta.js';
import { bookingBody } from '../views/pages/marcar.js';
import { designBody, stateFrom } from '../views/pages/desenhar.js';
import { detailBody as fabricBody, listBody as fabricsBody } from '../views/pages/tecidos.js';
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

router.get('/tecidos', async (req, res) => {
  const pattern = PATTERNS[req.query.padrao] ? req.query.padrao : null;
  const season = SEASONS[req.query.estacao] ? req.query.estacao : null;
  const all = await at.fabricsWithStock();
  // Um tecido de "todo o ano" também serve no verão e no inverno
  const list = all.filter((f) => (!pattern || f.pattern === pattern) && (!season || f.season === season || (season !== 'todo' && f.season === 'todo')));
  send(req, res, {
    page: {
      title: pattern ? `Tecidos: ${PATTERNS[pattern].toLowerCase()}` : 'Tecidos',
      description: `Os ${all.length} tecidos do atelier, de Biella, Huddersfield, das Hébridas e da Covilhã: composição, peso, estação e os metros que ainda temos de cada um.`,
      path: '/tecidos',
      schema: [fabricList(), breadcrumbs([['Início', '/'], ['Tecidos', '/tecidos']])],
    },
    body: fabricsBody({ list, pattern, season, total: all.length }),
  });
});

router.get('/tecidos/:slug', async (req, res, next) => {
  if (!FABRICS.some((f) => f.slug === req.params.slug)) return next();
  const f = await at.fabricWithStock(req.params.slug);
  const all = await at.fabricsWithStock();
  const near = all.filter((o) => o.slug !== f.slug && (o.pattern === f.pattern || o.season === f.season));
  const others = (near.length >= 4 ? near : [...near, ...all.filter((o) => o.slug !== f.slug && !near.includes(o))]).slice(0, 4);
  send(req, res, {
    page: {
      title: `${f.name}, ${f.weight} g/m`,
      description: `${f.note} ${f.composition}, de ${f.origin}. Um fato por medida neste tecido custa ${(GARMENTS[0].price + f.extra).toLocaleString('pt-PT')} €.`,
      path: `/tecidos/${f.slug}`,
      schema: [fabricProduct(f), breadcrumbs([['Início', '/'], ['Tecidos', '/tecidos'], [f.name, `/tecidos/${f.slug}`]])],
    },
    body: fabricBody({ f, others }),
    data: initialData({ fabric: { slug: f.slug, pattern: f.pattern, base: f.base, line: f.line } }),
    scripts: ['tecido'],
  });
});

router.get('/desenhar', async (req, res) => {
  const state = stateFrom(req.query);
  const fabrics = await at.fabricsWithStock();
  send(req, res, {
    page: {
      title: 'Desenhar uma peça por medida',
      description: `Escolhe a peça, o tecido, a lapela, o fecho, o forro e os bolsos e vê o preço na hora. Fatos por medida desde ${GARMENTS[0].price.toLocaleString('pt-PT')} €, prontos em seis semanas.`,
      path: '/desenhar',
      schema: [breadcrumbs([['Início', '/'], ['Desenhar', '/desenhar']])],
    },
    bodyClass: 'fixo',
    body: designBody({ state, quote: at.quote(state), fabrics }),
    data: initialData({
      fabrics: fabrics.map(({ slug, name, pattern, base, line, metres, tierLabel, extra }) => ({ slug, name, pattern, base, line, metres, tierLabel, extra })),
      garments: GARMENTS.map(({ slug, name, options, metres }) => ({ slug, name, options, metres })),
    }),
    scripts: ['desenhar'],
  });
});

router.get('/marcar', (req, res) => {
  const type = APPOINTMENTS[req.query.tipo] ? req.query.tipo : 'consulta';
  send(req, res, {
    page: {
      title: 'Marcar consulta ou prova',
      description: 'Marca a primeira consulta, uma prova ou o levantamento do fato no atelier do Chiado: escolhe o dia, a hora e o alfaiate. Terça a sábado, das 10h às 19h.',
      path: '/marcar',
      schema: [breadcrumbs([['Início', '/'], ['Marcar', '/marcar']])],
    },
    bodyClass: 'fixo',
    body: bookingBody({ days: at.bookableDays(21), type }),
    data: initialData({ types: APPOINTMENTS, tailors: TAILORS.map(({ id, name }) => ({ id, name })) }),
    scripts: ['marcar'],
  });
});

router.get('/como-funciona', (req, res) => {
  send(req, res, {
    page: {
      title: 'Como funciona',
      description: `Três visitas ao atelier e seis semanas: a primeira consulta, as provas e o levantamento. Preços de cada peça, o que está incluído e as perguntas mais frequentes.`,
      path: '/como-funciona',
      schema: [breadcrumbs([['Início', '/'], ['Como funciona', '/como-funciona']]), faq(FAQ)],
    },
    body: howBody(),
  });
});

router.get('/entrar', (req, res) => sendPrivate(req, res, { page: { title: 'Entrar', description: 'Entrar na conta do atelier.' }, body: loginBody(), scripts: ['entrar'] }));
router.get('/criar-conta', (req, res) => sendPrivate(req, res, { page: { title: 'Criar conta', description: 'Criar conta para encomendar e marcar provas.' }, body: registerBody(), scripts: ['criar-conta'] }));
router.get('/conta', (req, res) => sendPrivate(req, res, { page: { title: 'A minha conta', description: 'Encomendas, provas marcadas e medidas.' }, body: clientBody(), scripts: ['conta'] }));
router.get('/atelier', (req, res) => sendPrivate(req, res, { page: { title: 'Painel do atelier', description: 'Agenda, encomendas e tecidos.' }, body: staffBody(), scripts: ['atelier'] }));

export default router;
