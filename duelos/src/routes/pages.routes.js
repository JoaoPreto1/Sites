import { Router } from 'express';
import { CATEGORIAS, TIPOS } from '../config/site.js';
import { absolute } from '../seo/head.js';
import * as schema from '../seo/schema.js';
import * as comunidade from '../services/comunidade.service.js';
import * as duelos from '../services/duelos.service.js';
import { documentHtml } from '../views/document.js';
import { esc, preloadFoto } from '../views/html.js';
import * as pub from '../views/pages/publicas.js';
import * as conta from '../views/pages/conta.js';
import * as cri from '../views/pages/criadores.js';
import * as criadores from '../services/criadores.service.js';

const router = Router();

// Todas as páginas levam a hora dupla no cabeçalho
const render = async (res, opts) => res.type('html').send(documentHtml({ ...opts, horaDupla: await duelos.horaDupla() }));

const privada = (res) => res.set('X-Robots-Tag', 'noindex, nofollow');

const categoriaValida = (c) => (CATEGORIAS.some((x) => x.slug === c) ? c : null);

// Quantos duelos há em cada categoria (e quantos estão abertos)
function contar(todos) {
  const c = {};
  for (const d of todos) {
    c[d.categoria] ??= { total: 0, abertos: 0 };
    c[d.categoria].total++;
    if (d.estado === 'aberto') c[d.categoria].abertos++;
  }
  return c;
}

router.get('/', async (req, res) => {
  const [destaque, todos, horaDupla, atividade, sugestoes] = await Promise.all([duelos.destaque(), duelos.listar(), duelos.horaDupla(), duelos.atividadeRecente({ limite: 8 }), comunidade.listarSugestoes(null)]);
  const abertos = todos.filter((d) => d.estado === 'aberto' && d.id !== destaque?.id);
  await render(res, {
    path: '/',
    page: {
      description: destaque ? `${destaque.a.nome} ou ${destaque.b.nome}? ${destaque.pergunta} Vote de graça e veja o tubo do seu lado a encher. Um duelo por semana e um por dia.` : 'Votações "quem é melhor": um duelo por semana e um por dia.',
      schema: [schema.website(), schema.organizacao()],
    },
    body: pub.homeBody({ destaque, abertos: abertos.slice(0, 6), agendados: todos.filter((d) => d.estado === 'agendado'), fechados: todos.filter((d) => d.estado === 'fechado'), horaDupla, atividade, contagem: contar(todos), sugestoes: sugestoes.slice(0, 4) }),
    scripts: ['duelo'],
    bodyClass: 'inicio',
    preload: destaque ? [preloadFoto(destaque.a.foto, '(max-width: 820px) 50vw, 40vw')] : [],
  });
});

router.get('/duelos', async (req, res) => {
  const categoria = categoriaValida(req.query.categoria);
  const nome = categoria ? CATEGORIAS.find((c) => c.slug === categoria).nome : null;
  await render(res, {
    path: categoria ? `/duelos?categoria=${categoria}` : '/duelos',
    page: {
      title: nome ? `Duelos de ${nome.toLowerCase()}` : 'Todos os duelos',
      description: nome ? `Os duelos de ${nome.toLowerCase()}: abertos, em breve e os resultados dos que já fecharam.` : 'Todos os duelos: os abertos para votar, os que vêm aí e os resultados dos que já fecharam.',
      schema: [schema.migalhas([['Duelos', '/duelos'], ...(nome ? [[nome, `/duelos?categoria=${categoria}`]] : [])])],
    },
    body: pub.duelosBody({ duelos: await duelos.listar({ categoria }), categoria, contagem: contar(await duelos.listar()) }),
  });
});

router.get('/duelos/:slug', async (req, res, next) => {
  if (!/^[a-z0-9-]{1,60}$/.test(req.params.slug)) return next();
  const d = await duelos.porSlug(req.params.slug).catch(() => null);
  if (!d) return next();
  const duelo = duelos.resumo(d);
  // Duelos da comunidade à espera de revisão (ou rejeitados) não têm página pública
  if (['revisao', 'rejeitado'].includes(duelo.estado)) return next();
  const [todos, horaDupla, pontos, atividade, args] = await Promise.all([duelos.listar(), duelos.horaDupla(), duelos.historicoDe(d), duelos.atividadeRecente({ slug: d.slug, limite: 6 }), comunidade.argumentosDe(d.slug, null, null)]);
  const outros = todos.filter((x) => x.id !== duelo.id && x.estado !== 'fechado').slice(0, 3);
  await render(res, {
    path: `/duelos/${duelo.slug}`,
    page: {
      title: `${duelo.a.nome} ou ${duelo.b.nome}?`,
      description: `${duelo.pergunta} ${TIPOS[duelo.tipo]} de ${duelo.categoriaNome.toLowerCase()}: ${duelo.a.nome} contra ${duelo.b.nome}. ${duelo.estado === 'fechado' ? 'Veja quem ganhou e como foi a luta.' : 'Vote de graça, leia os argumentos e veja o tubo a encher.'}`,
      image: duelo.a.foto,
      type: 'article',
      schema: [schema.duelo(duelo), schema.migalhas([['Duelos', '/duelos'], [duelo.categoriaNome, `/duelos?categoria=${duelo.categoria}`], [`${duelo.a.nome} vs ${duelo.b.nome}`, `/duelos/${duelo.slug}`]])],
    },
    body: pub.dueloBody({ duelo, outros, horaDupla, pontos, atividade, args }),
    scripts: ['duelo'],
    preload: [preloadFoto(duelo.a.foto, '(max-width: 820px) 50vw, 40vw')],
  });
});

router.get('/arquivo', async (req, res) => {
  const categoria = categoriaValida(req.query.categoria);
  await render(res, {
    path: categoria ? `/arquivo?categoria=${categoria}` : '/arquivo',
    page: { title: 'Arquivo de resultados', description: 'Quem ganhou cada duelo, com os votos grátis e os super-votos de cada lado.', schema: [schema.migalhas([['Arquivo', '/arquivo']])] },
    body: pub.arquivoBody({ fechados: await duelos.listar({ estado: 'fechado', categoria }), categoria }),
  });
});

router.get('/como-funciona', async (req, res) => {
  await render(res, {
    path: '/como-funciona',
    page: {
      title: 'Como funciona',
      description: 'Votos grátis, super-votos a 1 €, hora dupla, limites diários e pausa. Tudo o que precisa de saber antes de escolher um lado.',
      schema: [schema.perguntas(pub.FAQ), schema.migalhas([['Como funciona', '/como-funciona']])],
    },
    body: pub.comoBody(),
    scripts: ['como-funciona'],
  });
});

router.get('/comunidade', async (req, res) => {
  const [lista, destaques] = await Promise.all([duelos.listar({ comunidade: true }), criadores.destaques(12)]);
  await render(res, {
    path: '/comunidade',
    page: { title: 'Comunidade: duelos criados por pessoas', description: 'Duelos criados pela comunidade. Qualquer pessoa com mais de 18 anos pode criar duelos e receber parte dos super-votos.', schema: [schema.migalhas([['Comunidade', '/comunidade']])] },
    body: cri.comunidadeBody({ criadores: destaques, abertos: lista.filter((d) => d.estado === 'aberto'), fechados: lista.filter((d) => d.estado === 'fechado') }),
  });
});

router.get('/criadores/:handle', async (req, res, next) => {
  if (!/^[a-z0-9_]{3,20}$/i.test(req.params.handle)) return next();
  const perfil = await criadores.perfilPublico(req.params.handle).catch(() => null);
  if (!perfil) return next();
  const c = perfil.criador;
  await render(res, {
    path: `/criadores/${c.handle}`,
    page: { title: `${c.nome} (@${c.handle})`, description: c.bio || `Os duelos criados por ${c.nome} no Duelos.`, type: 'profile', schema: [schema.perfil(c), schema.migalhas([['Comunidade', '/comunidade'], [c.nome, `/criadores/${c.handle}`]])] },
    body: cri.perfilBody(perfil),
    scripts: [],
  });
});

router.get('/sugerir', async (req, res) => {
  await render(res, {
    path: '/sugerir',
    page: { title: 'Sugerir um duelo', description: 'Sugira o próximo duelo e peça os que os outros sugeriram. Os mais pedidos passam a duelo.', schema: [schema.migalhas([['Sugerir', '/sugerir']])] },
    body: pub.sugerirBody({ sugestoes: await comunidade.listarSugestoes(null) }),
    scripts: ['sugerir'],
  });
});

router.get('/contacto', async (req, res) => {
  await render(res, {
    path: '/contacto',
    page: { title: 'Contacto', description: 'Fale com a equipa do Duelos: pagamentos, faturas, a sua conta ou ideias para o site.', schema: [schema.contacto(), schema.migalhas([['Contacto', '/contacto']])] },
    body: pub.contactoBody(),
    scripts: ['contacto'],
  });
});

for (const [path, title, description, body] of [
  ['/termos', 'Termos de utilização', 'As regras do Duelos: votos grátis, super-votos, argumentos, idade mínima e limites.', pub.termosBody],
  ['/privacidade', 'Privacidade', 'Que dados o Duelos guarda, para quê, durante quanto tempo e como os descarregar ou apagar.', pub.privacidadeBody],
  ['/cookies', 'Cookies', 'As duas cookies necessárias que o Duelos usa, e para quê.', pub.cookiesBody],
]) {
  router.get(path, async (req, res) => render(res, { path, page: { title, description, schema: [schema.migalhas([[title, path]])] }, body: body() }));
}

router.get('/super-voto/:slug', async (req, res, next) => {
  const d = await duelos.porSlug(String(req.params.slug)).catch(() => null);
  if (!d) return next();
  const duelo = duelos.resumo(d);
  if (duelo.estado !== 'aberto') return res.redirect(302, `/duelos/${duelo.slug}`);
  privada(res);
  const lado = req.query.lado === 'b' ? 'b' : 'a';
  await render(res, {
    path: `/super-voto/${duelo.slug}`,
    page: { title: `Super-voto: ${duelo.a.nome} ou ${duelo.b.nome}`, description: 'Comprar super-votos para um duelo.', noindex: true },
    body: conta.superBody({ duelo, lado }),
    scripts: ['super-voto'],
  });
});

const contaPage = (path, title, body, script) =>
  router.get(path, async (req, res) => {
    privada(res);
    await render(res, { path, page: { title, description: `${title} no Duelos.`, noindex: true }, body: body(), scripts: [script] });
  });
contaPage('/entrar', 'Entrar', conta.loginBody, 'entrar');
contaPage('/criar-conta', 'Criar conta', conta.registerBody, 'criar-conta');
contaPage('/conta', 'A minha conta', conta.clientBody, 'conta');
contaPage('/equipa', 'Painel da equipa', conta.staffBody, 'equipa');
contaPage('/criador', 'Painel do criador', cri.criadorBody, 'criador');

router.get('/robots.txt', (req, res) => {
  // "/conta" também apanharia "/contacto" (as regras são por prefixo): o $ diz que é só essa página
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /conta$\nDisallow: /equipa\nDisallow: /criador$\nDisallow: /entrar\nDisallow: /criar-conta\nDisallow: /super-voto/\nDisallow: /api/\n\nSitemap: ${absolute('/sitemap.xml')}\n`);
});

router.get('/sitemap.xml', async (req, res) => {
  const todos = await duelos.listar();
  const urls = [
    ['/', 'daily', '1.0'],
    ['/duelos', 'daily', '0.8'],
    ...CATEGORIAS.map((c) => [`/duelos?categoria=${c.slug}`, 'weekly', '0.5']),
    ['/arquivo', 'weekly', '0.6'],
    ['/sugerir', 'daily', '0.6'],
    ['/comunidade', 'daily', '0.7'],
    ...(await criadores.destaques(100)).map((c) => [`/criadores/${c.handle}`, 'weekly', '0.4']),
    ['/como-funciona', 'monthly', '0.5'],
    ['/contacto', 'yearly', '0.3'],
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

export async function notFoundPage(req, res) {
  if (req.method !== 'GET' || req.path.startsWith('/api')) return res.status(404).json({ error: 'Não encontrado' });
  res.status(404);
  privada(res);
  await render(res, { path: req.path, page: { title: 'Página não encontrada', description: 'Esta página não existe.', noindex: true }, body: pub.erroBody() });
}

export default router;
