import { Router } from 'express';
import { EXPEDITIONS, LEVELS, expeditionBySlug } from '../config/site.js';
import { absolute } from '../seo/head.js';
import { agency, breadcrumbs, event, faq, trip, website } from '../seo/schema.js';
import * as exp from '../services/expedition.service.js';
import { dayMonth } from '../utils/dates.js';
import { documentHtml } from '../views/document.js';
import { initialData, preloadPhoto } from '../views/html.js';
import { FAQ, calendarBody, guidesBody, prepBody } from '../views/pages/casa.js';
import { clientBody, loginBody, registerBody, staffBody } from '../views/pages/conta.js';
import { detailBody, listBody } from '../views/pages/expedicoes.js';
import { HERO_SIZES, heroSrcset, homeBody, homeDescription } from '../views/pages/home.js';
import { bookingBody } from '../views/pages/reservar.js';

export function send(req, res, { status = 200, ...view }) {
  res.status(status).type('html').set('Cache-Control', 'no-cache').send(documentHtml({ ...view, path: req.path }));
}

function sendPrivate(req, res, view) {
  res.set({ 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
  res.status(200).type('html').send(documentHtml({ ...view, bodyClass: `privado ${view.bodyClass ?? ''}`.trim(), page: { ...view.page, noindex: true }, path: req.path }));
}

export function notFoundPage(req, res) {
  send(req, res, {
    status: 404,
    bodyClass: 'privado',
    page: { title: 'Página não encontrada', description: 'Esta página não existe.', noindex: true },
    body: `<section class="perdido"><p class="mono">Erro 404</p><h1>Saíste<br>do trilho.</h1><p>A página que procuras mudou de sítio ou nunca existiu.</p><p class="heroi__ac"><a class="bt" href="/">Voltar ao início</a><a class="bt bt--linha" href="/expedicoes">Ver as expedições</a></p></section>`,
  });
}

async function nextBySlug() {
  const out = {};
  for (const e of EXPEDITIONS) out[e.slug] = await exp.nextDepartureOf(e.slug);
  return out;
}

const router = Router();

router.get('/robots.txt', (req, res) => {
  res.type('text').send(['User-agent: *', 'Allow: /', 'Disallow: /api/', 'Disallow: /entrar', 'Disallow: /criar-conta', 'Disallow: /reservar', 'Disallow: /conta', 'Disallow: /equipa', '', `Sitemap: ${absolute('/sitemap.xml')}`].join('\n'));
});

router.get('/sitemap.xml', (req, res) => {
  const urls = ['/', '/expedicoes', ...EXPEDITIONS.map((e) => `/expedicoes/${e.slug}`), '/calendario', '/guias', '/preparacao'];
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${absolute(p)}</loc></url>`).join('\n')}
</urlset>`);
});

router.get('/', async (req, res) => {
  const all = await exp.listDepartures();
  const upcoming = all.filter((d) => d.status !== 'cancelada').slice(0, 6);
  const next = all.find((d) => d.bookable) ?? null;
  send(req, res, {
    page: { description: homeDescription(next), path: '/', schema: [website(), agency(), ...upcoming.slice(0, 4).map(event)] },
    bodyClass: 'inicio',
    preload: [{ href: '/img/fotos/heroi-frente-800.webp', srcset: heroSrcset(), sizes: HERO_SIZES }],
    body: homeBody({ upcoming, next, nextByslug: await nextBySlug() }),
    scripts: ['inicio'],
  });
});

router.get('/expedicoes', async (req, res) => {
  const level = LEVELS.find((l) => String(l.n) === req.query.nivel)?.n ?? null;
  send(req, res, {
    page: {
      title: level ? `Expedições de nível ${level}` : 'Expedições',
      description: 'As expedições da Cume: Pico (Açores), Picos da Europa, Gran Paradiso, Grossglockner e Mont Blanc, com o nível, os dias e o preço de cada uma.',
      path: '/expedicoes',
      schema: [breadcrumbs([['Início', '/'], ['Expedições', '/expedicoes']])],
    },
    preload: [preloadPhoto('glaciar')],
    body: listBody({ level, nextByslug: await nextBySlug() }),
  });
});

router.get('/expedicoes/:slug', async (req, res, next) => {
  const e = expeditionBySlug(req.params.slug);
  if (!e) return next();
  const departures = await exp.listDepartures({ slug: e.slug });
  send(req, res, {
    page: {
      title: `${e.name}, ${e.summit} m`,
      description: `${e.lead} ${e.days} dias, nível ${e.level} de 4, desde ${e.price} €. Plano dia a dia, perfil de altitude e as próximas saídas com lugares livres.`,
      path: `/expedicoes/${e.slug}`,
      image: e.photos[0],
      schema: [trip(e, departures), breadcrumbs([['Início', '/'], ['Expedições', '/expedicoes'], [e.name, `/expedicoes/${e.slug}`]])],
    },
    preload: [preloadPhoto(e.photos[0])],
    body: detailBody({ e, departures }),
  });
});

router.get('/calendario', async (req, res) => {
  const slug = expeditionBySlug(req.query.expedicao)?.slug ?? null;
  const departures = (await exp.listDepartures({ slug })).filter((d) => d.status !== 'cancelada');
  send(req, res, {
    page: { title: 'Calendário de saídas', description: `As próximas saídas da Cume, mês a mês, com os lugares livres de cada uma.${departures[0] ? ` A próxima é a ${dayMonth(departures[0].start)}.` : ''}`, path: '/calendario', schema: [breadcrumbs([['Início', '/'], ['Calendário', '/calendario']]), ...departures.slice(0, 6).map(event)] },
    preload: [preloadPhoto('fila')],
    body: calendarBody({ departures, slug }),
  });
});

router.get('/guias', (req, res) => {
  send(req, res, {
    page: { title: 'Guias', description: 'Os quatro guias da Cume: dois guias de alta montanha UIAGM e dois de média montanha, nunca mais de quatro pessoas por guia nos glaciares.', schema: [breadcrumbs([['Início', '/'], ['Guias', '/guias']])] },
    preload: [preloadPhoto('aresta')],
    body: guidesBody(),
  });
});

router.get('/preparacao', (req, res) => {
  send(req, res, {
    page: { title: 'Preparação', description: 'Os quatro níveis das expedições, um plano de treino de oito semanas e as respostas sobre tempo, seguro, material e cancelamento.', schema: [breadcrumbs([['Início', '/'], ['Preparação', '/preparacao']]), faq(FAQ)] },
    preload: [preloadPhoto('subida')],
    body: prepBody(),
  });
});

router.get('/reservar', async (req, res) => {
  const id = typeof req.query.saida === 'string' ? req.query.saida.slice(0, 80) : '';
  let d;
  try {
    d = await exp.getDeparture(id);
  } catch {
    return res.redirect(302, '/calendario');
  }
  const e = expeditionBySlug(d.slug);
  sendPrivate(req, res, {
    page: { title: `Reservar ${e.name}`, description: `Reservar lugares na expedição ${e.name}, partida a ${dayMonth(d.start)}.` },
    body: bookingBody({ d }),
    data: initialData({ departure: d, price: e.price, level: e.level }),
    scripts: ['reservar'],
  });
});

router.get('/entrar', (req, res) => sendPrivate(req, res, { page: { title: 'Entrar', description: 'Entrar na conta.' }, body: loginBody(), scripts: ['entrar'] }));
router.get('/criar-conta', (req, res) => sendPrivate(req, res, { page: { title: 'Criar conta', description: 'Criar conta para reservar.' }, body: registerBody(), scripts: ['criar-conta'] }));
router.get('/conta', (req, res) => sendPrivate(req, res, { page: { title: 'As tuas expedições', description: 'Reservas, participantes e lista de preparação.' }, body: clientBody(), scripts: ['conta'] }));
router.get('/equipa', (req, res) => sendPrivate(req, res, { page: { title: 'Painel da equipa', description: 'Saídas, participantes, pagamentos e condições.' }, body: staffBody(), scripts: ['equipa'] }));

export default router;
