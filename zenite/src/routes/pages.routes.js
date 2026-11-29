import { Router } from 'express';
import { AUDIENCES, SHOWS, SITE, showBySlug } from '../config/site.js';
import { absolute } from '../seo/head.js';
import { breadcrumbs, itemList, planetarium, sessionEvent, website } from '../seo/schema.js';
import * as program from '../services/program.service.js';
import { addDays, dayLong, dayShort, isIsoDay, nowLocal, today } from '../utils/dates.js';
import { documentHtml } from '../views/document.js';
import { initialData, srcsetOf } from '../views/html.js';
import { observatoryBody, schoolsBody, skyBody, visitBody } from '../views/pages/casa.js';
import { loginBody, registerBody, staffBody, visitorBody } from '../views/pages/conta.js';
import { POSTER_SIZES, homeBody, homeDescription, phaseIndex, posterSrcset } from '../views/pages/home.js';
import { bookingBody } from '../views/pages/reservar.js';
import { programBody, showBody } from '../views/pages/sessoes.js';

export function send(req, res, { status = 200, ...view }) {
  res.status(status).type('html').set('Cache-Control', 'no-cache').send(documentHtml({ ...view, path: req.path }));
}

// Páginas privadas: nunca indexadas nem guardadas em cache partilhada
function sendPrivate(req, res, view) {
  res.set({ 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store' });
  res.status(200).type('html').send(documentHtml({ ...view, bodyClass: `privado ${view.bodyClass ?? ''}`.trim(), page: { ...view.page, noindex: true }, path: req.path }));
}

export function notFoundPage(req, res) {
  send(req, res, {
    status: 404,
    page: { title: 'Página não encontrada', description: 'Esta página não existe.', noindex: true },
    body: `<section class="pg-cab pg-cab--404"><p class="num v">Erro 404</p><h1>Perdida<br>no espaço.</h1><p class="pg-cab__lead">A página que procuras mudou de órbita ou nunca existiu.</p><p class="heroi__ac"><a class="bt" href="/">Voltar ao início</a><a class="bt bt--linha" href="/sessoes">Ver as sessões</a></p></section>`,
  });
}

const artPreload = (name, sizes) => [{ href: `/img/arte/${name}-800.webp`, srcset: srcsetOf(name), sizes }];
const roofDaysOf = (list) => [...new Set(list.filter((s) => s.kind === 'telhado' && s.status === 'aberta').map((s) => s.date))];

// O primeiro dia (hoje ou a seguir) que ainda tem sessões por começar
async function nextDayWithSessions() {
  const now = nowLocal();
  for (let i = 0; i < 7; i++) {
    const date = addDays(today(), i);
    const list = await program.listDay(date);
    if (list.some((s) => `${s.date}T${s.time}` > now)) {
      return { date, list, label: i === 0 ? 'Hoje' : i === 1 ? 'Amanhã' : dayLong(date).replace(/^./, (c) => c.toUpperCase()) };
    }
  }
  return { date: today(), list: [], label: 'Hoje' };
}

const router = Router();

router.get('/robots.txt', (req, res) => {
  res.type('text').send(['User-agent: *', 'Allow: /', 'Disallow: /api/', 'Disallow: /entrar', 'Disallow: /criar-conta', 'Disallow: /reservar', 'Disallow: /conta', 'Disallow: /equipa', '', `Sitemap: ${absolute('/sitemap.xml')}`].join('\n'));
});

router.get('/sitemap.xml', (req, res) => {
  const urls = ['/', '/sessoes', ...SHOWS.map((s) => `/sessoes/${s.slug}`), '/ceu', '/observatorio', '/escolas', '/visitar'];
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${absolute(p)}</loc></url>`).join('\n')}
</urlset>`);
});

router.get('/', async (req, res) => {
  const [sky, next, week] = await Promise.all([program.skyTonight(), nextDayWithSessions(), program.listRange(today(), 8)]);
  const now = nowLocal();
  const hot = next.list.find((s) => s.bookable && `${s.date}T${s.time}` > now);
  const poster = phaseIndex(sky.moon);
  send(req, res, {
    page: { description: homeDescription(sky, next.list), path: '/', schema: [website(), planetarium(), ...next.list.filter((s) => !s.past).map(sessionEvent)] },
    bodyClass: 'inicio',
    preload: [{ href: `/img/arte/lua-fase-${poster}-800.webp`, srcset: posterSrcset(poster), sizes: POSTER_SIZES }],
    body: homeBody({ sky, day: next.list, dayLabel: next.label, hotId: hot?.id, roofDays: roofDaysOf(week), poster }),
    scripts: ['inicio'],
  });
});

router.get('/sessoes', async (req, res) => {
  const week = await program.weekDays();
  const asked = isIsoDay(req.query.dia) ? req.query.dia : null;
  const firstOpen = week.find((d) => d.open)?.date ?? today();
  const date = asked && week.some((d) => d.date === asked && d.open) ? asked : firstOpen;
  const audience = Object.hasOwn(AUDIENCES, req.query.publico) ? req.query.publico : '';
  const list = await program.listDay(date);
  send(req, res, {
    page: {
      title: date === today() ? 'Sessões de hoje' : `Sessões de ${dayShort(date)}`,
      description: `Programa do planetário Zénite para ${dayLong(date)}: ${list.length} sessões na cúpula e no telhado, com os lugares livres de cada uma.`,
      path: '/sessoes',
      schema: [breadcrumbs([['Início', '/'], ['Sessões', '/sessoes']]), itemList('Espetáculos', SHOWS.map((s) => [s.title, `/sessoes/${s.slug}`])), ...list.filter((s) => !s.past).map(sessionEvent)],
    },
    body: programBody({ date, week, list, audience }),
  });
});

router.get('/sessoes/:slug', async (req, res, next) => {
  const show = showBySlug(req.params.slug);
  if (!show) return next();
  const upcoming = await program.upcomingOfShow(show.slug, 8);
  send(req, res, {
    page: {
      title: show.title,
      description: `${show.lead} ${show.minutes} minutos, a partir dos ${show.minAge} anos, ${show.prices.adulto} € adulto. Próximas sessões e lugares livres no planetário Zénite.`,
      path: `/sessoes/${show.slug}`,
      image: show.art,
      schema: [breadcrumbs([['Início', '/'], ['Sessões', '/sessoes'], [show.title, `/sessoes/${show.slug}`]]), ...upcoming.slice(0, 6).map(sessionEvent)],
    },
    preload: artPreload(show.art, '(max-width: 760px) 100vw, 50vw'),
    body: showBody({ show, upcoming, index: SHOWS.indexOf(show) }),
  });
});

router.get('/ceu', async (req, res) => {
  const sky = await program.skyTonight();
  send(req, res, {
    page: {
      title: 'O céu hoje',
      description: `A Lua hoje: ${sky.moon.name.toLowerCase()}, ${sky.moon.illumination}% iluminada. Próxima lua cheia a ${dayShort(sky.nextFull)}, as fases do mês e as constelações a procurar nesta estação.`,
      schema: [breadcrumbs([['Início', '/'], ['O céu hoje', '/ceu']])],
    },
    body: skyBody({ sky, date: today() }),
  });
});

router.get('/observatorio', async (req, res) => {
  const [roof, upcoming] = await Promise.all([program.roofWeather(), program.upcomingOfShow('observacao', 6)]);
  send(req, res, {
    page: {
      title: 'Observatório',
      description: 'Noites de observação no telhado do planetário Zénite, às sextas e sábados às 21h, com um telescópio de 40 cm. No máximo vinte pessoas; se o céu estiver tapado, o bilhete é devolvido.',
      schema: [breadcrumbs([['Início', '/'], ['Observatório', '/observatorio']]), ...upcoming.map(sessionEvent)],
    },
    preload: artPreload('telescopio', '(max-width: 760px) 100vw, 50vw'),
    body: observatoryBody({ roof, upcoming }),
  });
});

router.get('/escolas', (req, res) => {
  send(req, res, {
    page: { title: 'Escolas', description: 'Visitas de estudo ao planetário Zénite para o pré-escolar, 1.º, 2.º e 3.º ciclos e secundário, de terça a sexta às 10h. Pedido de visita online.', schema: [breadcrumbs([['Início', '/'], ['Escolas', '/escolas']])] },
    body: schoolsBody(),
    data: initialData({ min: addDays(today(), 1), max: addDays(today(), 183) }),
    scripts: ['escolas'],
  });
});

router.get('/visitar', (req, res) => {
  send(req, res, {
    page: { title: 'Visitar', description: `Horário, preços, como chegar e acessibilidade do planetário Zénite, ${SITE.street}, ${SITE.city}. Fechado à segunda-feira.`, schema: [breadcrumbs([['Início', '/'], ['Visitar', '/visitar']]), planetarium()] },
    body: visitBody(),
  });
});

// Reservar: escolher bilhetes e lugares é público; a confirmação pede sessão (feita pelo JavaScript com a API)
router.get('/reservar', async (req, res, next) => {
  const id = typeof req.query.sessao === 'string' ? req.query.sessao.slice(0, 80) : '';
  let session;
  try {
    session = await program.getSession(id);
  } catch {
    return res.redirect(302, '/sessoes');
  }
  sendPrivate(req, res, {
    page: { title: 'Reservar', description: `Reservar lugares para ${session.title}, ${dayShort(session.date)} às ${session.time}.` },
    body: bookingBody({ session }),
    data: initialData({ session }),
    scripts: ['reservar'],
  });
});

router.get('/entrar', (req, res) => {
  sendPrivate(req, res, { page: { title: 'Entrar', description: 'Entrar na conta de visitante ou no painel da equipa.' }, body: loginBody(), scripts: ['entrar'] });
});

router.get('/criar-conta', (req, res) => {
  sendPrivate(req, res, { page: { title: 'Criar conta', description: 'Criar conta para reservar e guardar bilhetes.' }, body: registerBody(), scripts: ['criar-conta'] });
});

router.get('/conta', (req, res) => {
  sendPrivate(req, res, { page: { title: 'Os teus bilhetes', description: 'Bilhetes reservados e cancelamentos.' }, body: visitorBody(), scripts: ['conta'] });
});

router.get('/equipa', (req, res) => {
  sendPrivate(req, res, { page: { title: 'Painel da equipa', description: 'Sessões, entradas, programa, escolas e céu.' }, body: staffBody(), scripts: ['equipa'] });
});

export default router;
