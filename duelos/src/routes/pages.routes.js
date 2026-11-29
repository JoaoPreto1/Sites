import { Router } from 'express';
import { CATEGORIAS, TIPOS } from '../config/site.js';
import { absolute } from '../seo/head.js';
import * as schema from '../seo/schema.js';
import * as duelos from '../services/duelos.service.js';
import { documentHtml } from '../views/document.js';
import { esc, preloadFoto } from '../views/html.js';
import * as pub from '../views/pages/publicas.js';
import * as conta from '../views/pages/conta.js';

const router = Router();

const render = (res, opts) => res.type('html').send(documentHtml(opts));

const privada = (res) => res.set('X-Robots-Tag', 'noindex, nofollow');

router.get('/', async (req, res) => {
  const [destaque, todos, horaDupla] = await Promise.all([duelos.destaque(), duelos.listar(), duelos.horaDupla()]);
  const abertos = todos.filter((d) => d.estado === 'aberto' && d.id !== destaque?.id);
  render(res, {
    path: '/',
    page: {
      description: destaque ? `${destaque.a.nome} ou ${destaque.b.nome}? ${destaque.pergunta} Vote de graça e veja o tubo do seu lado a encher. Um duelo por semana e um por dia.` : 'Votações "quem é melhor": um duelo por semana e um por dia.',
      schema: [schema.website(), schema.organizacao()],
    },
    body: pub.homeBody({ destaque, abertos, agendados: todos.filter((d) => d.estado === 'agendado'), fechados: todos.filter((d) => d.estado === 'fechado'), horaDupla }),
    scripts: ['duelo'],
    bodyClass: 'inicio',
    preload: destaque ? [preloadFoto(destaque.a.foto, '(max-width: 820px) 50vw, 40vw')] : [],
  });
});

router.get('/duelos', async (req, res) => {
  const categoria = CATEGORIAS.some((c) => c.slug === req.query.categoria) ? req.query.categoria : null;
  const nome = categoria ? CATEGORIAS.find((c) => c.slug === categoria).nome : null;
  render(res, {
    path: categoria ? `/duelos?categoria=${categoria}` : '/duelos',
    page: {
      title: nome ? `Duelos de ${nome.toLowerCase()}` : 'Todos os duelos',
      description: nome ? `Os duelos de ${nome.toLowerCase()}: abertos, em breve e os resultados dos que já fecharam.` : 'Todos os duelos: os abertos para votar, os que vêm aí e os resultados dos que já fecharam.',
      schema: [schema.migalhas([['Duelos', '/duelos']])],
    },
    body: pub.duelosBody({ duelos: await duelos.listar({ categoria }), categoria }),
  });
});

router.get('/duelos/:slug', async (req, res, next) => {
  if (!/^[a-z0-9-]{1,60}$/.test(req.params.slug)) return next();
  const d = await duelos.porSlug(req.params.slug).catch(() => null);
  if (!d) return next();
  const duelo = duelos.resumo(d);
  const outros = (await duelos.listar()).filter((x) => x.id !== duelo.id && x.estado !== 'fechado').slice(0, 4);
  render(res, {
    path: `/duelos/${duelo.slug}`,
    page: {
      title: `${duelo.a.nome} ou ${duelo.b.nome}?`,
      description: `${duelo.pergunta} ${TIPOS[duelo.tipo]} de ${duelo.categoriaNome.toLowerCase()}: ${duelo.a.nome} contra ${duelo.b.nome}. ${duelo.estado === 'fechado' ? 'Veja quem ganhou.' : 'Vote de graça e veja o tubo a encher.'}`,
      image: duelo.a.foto,
      type: 'article',
      schema: [schema.duelo(duelo), schema.migalhas([['Duelos', '/duelos'], [`${duelo.a.nome} vs ${duelo.b.nome}`, `/duelos/${duelo.slug}`]])],
    },
    body: pub.dueloBody({ duelo, outros, horaDupla: await duelos.horaDupla() }),
    scripts: ['duelo'],
    preload: [preloadFoto(duelo.a.foto, '(max-width: 820px) 50vw, 40vw')],
  });
});

router.get('/arquivo', async (req, res) => {
  render(res, {
    path: '/arquivo',
    page: { title: 'Arquivo de resultados', description: 'Quem ganhou cada duelo, com os votos grátis e os super-votos de cada lado.', schema: [schema.migalhas([['Arquivo', '/arquivo']])] },
    body: pub.arquivoBody({ fechados: await duelos.listar({ estado: 'fechado' }) }),
  });
});

router.get('/como-funciona', (req, res) => {
  render(res, {
    path: '/como-funciona',
    page: {
      title: 'Como funciona',
      description: 'Votos grátis, super-votos a 1 €, hora dupla, limites diários e pausa. Tudo o que precisa de saber antes de escolher um lado.',
      schema: [schema.perguntas(pub.FAQ), schema.migalhas([['Como funciona', '/como-funciona']])],
    },
    body: pub.comoBody(),
  });
});

for (const [path, title, description, body] of [
  ['/termos', 'Termos de utilização', 'As regras do Duelos: votos grátis, super-votos, idade mínima e limites.', pub.termosBody],
  ['/privacidade', 'Privacidade', 'Que dados o Duelos guarda, para quê e durante quanto tempo.', pub.privacidadeBody],
  ['/cookies', 'Cookies', 'As duas cookies necessárias que o Duelos usa, e para quê.', pub.cookiesBody],
]) {
  router.get(path, (req, res) => render(res, { path, page: { title, description, schema: [schema.migalhas([[title, path]])] }, body: body() }));
}

router.get('/super-voto/:slug', async (req, res, next) => {
  const d = await duelos.porSlug(String(req.params.slug)).catch(() => null);
  if (!d) return next();
  const duelo = duelos.resumo(d);
  if (duelo.estado !== 'aberto') return res.redirect(302, `/duelos/${duelo.slug}`);
  privada(res);
  const lado = req.query.lado === 'b' ? 'b' : 'a';
  render(res, {
    path: `/super-voto/${duelo.slug}`,
    page: { title: `Super-voto: ${duelo.a.nome} ou ${duelo.b.nome}`, description: 'Comprar super-votos para um duelo.', noindex: true },
    body: conta.superBody({ duelo, lado }),
    scripts: ['super-voto'],
  });
});

const contaPage = (path, title, body, script) =>
  router.get(path, (req, res) => {
    privada(res);
    render(res, { path, page: { title, description: `${title} no Duelos.`, noindex: true }, body: body(), scripts: [script] });
  });
contaPage('/entrar', 'Entrar', conta.loginBody, 'entrar');
contaPage('/criar-conta', 'Criar conta', conta.registerBody, 'criar-conta');
contaPage('/conta', 'A minha conta', conta.clientBody, 'conta');
contaPage('/equipa', 'Painel da equipa', conta.staffBody, 'equipa');

router.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /conta\nDisallow: /equipa\nDisallow: /entrar\nDisallow: /criar-conta\nDisallow: /super-voto/\nDisallow: /api/\n\nSitemap: ${absolute('/sitemap.xml')}\n`);
});

router.get('/sitemap.xml', async (req, res) => {
  const todos = await duelos.listar();
  const urls = [
    ['/', 'daily', '1.0'],
    ['/duelos', 'daily', '0.8'],
    ...CATEGORIAS.map((c) => [`/duelos?categoria=${c.slug}`, 'weekly', '0.5']),
    ['/arquivo', 'weekly', '0.6'],
    ['/como-funciona', 'monthly', '0.5'],
    ...todos.map((d) => [`/duelos/${d.slug}`, d.estado === 'fechado' ? 'monthly' : 'hourly', d.estado === 'fechado' ? '0.4' : '0.9']),
    ['/termos', 'yearly', '0.2'],
    ['/privacidade', 'yearly', '0.2'],
    ['/cookies', 'yearly', '0.2'],
  ];
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([p, f, pr]) => `  <url><loc>${esc(absolute(p))}</loc><changefreq>${f}</changefreq><priority>${pr}</priority></url>`).join('\n')}
</urlset>`);
});

export function notFoundPage(req, res) {
  if (req.method !== 'GET' || req.path.startsWith('/api')) return res.status(404).json({ error: 'Não encontrado' });
  res.status(404);
  privada(res);
  render(res, {
    path: req.path,
    page: { title: 'Página não encontrada', description: 'Esta página não existe.', noindex: true },
    body: `<header class="topo topo--404"><p class="topo__k">Erro 404</p><h1 class="topo__t">Este duelo não existe</h1><p class="topo__l">Pode ter mudado de endereço ou nunca ter existido.</p><p><a class="bt bt--cheio" href="/">Ver o duelo da semana</a></p></header>`,
  });
}

export default router;
