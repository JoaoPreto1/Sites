import { Router } from 'express';
import { QUOTAS, SITE } from '../config/site.js';
import { partidas as repoPartidas, torneios } from '../repositories/index.js';
import { absolute } from '../seo/head.js';
import * as schema from '../seo/schema.js';
import * as partidas from '../services/partidas.service.js';
import * as sala from '../services/sala.service.js';
import * as torneio from '../services/torneio.service.js';
import { hojeIso } from '../utils/tempo.js';
import { posicao } from '../../public/js/shared/xadrez.js';
import { documentHtml } from '../views/document.js';
import { inicio } from '../views/pages/inicio.js';
import * as C from '../views/pages/clube.js';
import * as O from '../views/pages/outras.js';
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

router.get(['/torneio', '/torneio/:id'], async (req, res, next) => {
  const lista = await torneios.findAll();
  const id = req.params.id ?? (await torneio.ativo()).id;
  if (!lista.some((t) => t.id === id)) return next();
  const t = await torneio.detalhe(id);
  send(res, {
    path: `/torneio/${id}`,
    page: { title: t.nome, description: `${t.nome} do Roque: sistema suíço em ${t.rondas} rondas, com emparelhamento automático, posições de cada mesa e quadro de resultados.`, schema: [t.datas.length && schema.torneio(t), schema.breadcrumbs([[t.nome, `/torneio/${id}`]])] },
    body: C.torneio(t, lista.filter((o) => o.id !== id)),
  });
});

router.get('/classificacao', async (req, res) => {
  send(res, {
    path: '/classificacao',
    page: { title: 'Classificação Elo', description: 'O Elo de todos os sócios do Roque, com a evolução do último ano e uma conta para saber quantos pontos estão em jogo.', schema: [schema.breadcrumbs([['Classificação', '/classificacao']])] },
    body: C.classificacao(await torneio.ranking()),
    scripts: ['classificacao'],
  });
});

router.get('/jogadores/:id', async (req, res, next) => {
  const j = await torneio.jogador(req.params.id);
  if (!j) return next();
  send(res, { path: `/jogadores/${j.id}`, page: { title: j.nome, description: `Elo e partidas de ${j.nome} no Roque.`, noindex: true }, body: C.jogador(j) });
});

router.get('/partidas', async (req, res) => {
  send(res, {
    path: '/partidas',
    page: { title: 'Partidas para rever', description: 'Partidas históricas e dos sócios do Roque, para rever lance a lance num tabuleiro 3D, com notas em português.', schema: [schema.breadcrumbs([['Partidas', '/partidas']])] },
    body: C.partidas(await partidas.publicadas()),
  });
});

router.get('/partidas/:id', async (req, res, next) => {
  const lista = await partidas.publicadas();
  const p = lista.find((x) => x.id === req.params.id);
  if (!p) return next();
  send(res, {
    path: `/partidas/${p.id}`,
    page: { title: p.titulo, description: `${p.brancas} contra ${p.pretas}, ${p.local}, ${p.ano}. ${p.resumo}`.slice(0, 158), noindex: !p.classica, schema: p.classica ? [schema.partida(p), schema.breadcrumbs([['Partidas', '/partidas'], [p.titulo, `/partidas/${p.id}`]])] : [] },
    body: C.partida(p, lista.filter((x) => x.id !== p.id && x.classica).slice(0, 4)),
    scripts: ['partida'],
    bodyClass: 'com-palco',
    preload: p.classica ? cartaz(p.id).preload : [],
  });
});

// Exercícios de mate num lance: a posição antes do último lance das partidas que acabam em mate
const EXERCICIOS = ['legal-1750', 'viena-1910', 'opera-1858', 'imortal-1851', 'sempre-viva-1852'];
router.get('/aulas', async (req, res) => {
  const [lista, clas] = await Promise.all([sala.listaAulas(), Promise.all(EXERCICIOS.map((id) => repoPartidas.findById(id)))]);
  send(res, {
    path: '/aulas',
    page: { title: 'Aulas de xadrez', description: 'Aulas de xadrez em Braga para crianças e adultos: primeiros lances, táticas, finais de torre e análise em grupo. Inscrição na página.', schema: [schema.cursos(lista), schema.breadcrumbs([['Aulas', '/aulas']])] },
    body: C.aulas(lista, clas.map((p) => ({ titulo: p.titulo, estado: posicao(p.lances.map((l) => l.uci), p.lances.length - 1), pista: p.lances.at(-1).uci.slice(0, 2) }))),
    scripts: ['aulas'],
  });
});

router.get('/mesas', async (req, res) => {
  send(res, {
    path: '/mesas',
    page: { title: 'Guardar mesa', description: 'Escolhe a noite e a mesa para jogar xadrez em Braga. Podes vir sem ser sócio e sem par.', schema: [schema.breadcrumbs([['Mesas', '/mesas']])] },
    body: C.mesas(await sala.noites()),
    scripts: ['mesas'],
  });
});

const simples = [
  ['/entrar', { title: 'Entrar', description: 'Entra na tua conta do Roque para ver a próxima partida, escrever resultados e guardar jogos.' }, () => O.entrar(), 'entrar'],
  ['/socio', { title: 'Fazer-me sócio', description: 'Junta-te ao Roque, clube de xadrez em Braga: 12 € por mês, ou 6 € até aos 18 anos. Joga todas as noites e entra nos torneios.' }, (req) => O.socio(Object.hasOwn(QUOTAS, req.query.quota) ? req.query.quota : 'socio'), 'entrar'],
  ['/privacidade', { title: 'Privacidade', description: 'Que dados o Roque guarda, o que se vê no site e o único cookie que usa.' }, () => O.privacidade()],
];
for (const [path, page, body, script] of simples) {
  router.get(path, (req, res) => send(res, { path, page: { ...page, schema: [schema.breadcrumbs([[page.title, path]])] }, body: body(req), scripts: script ? [script] : [] }));
}

// Áreas com sessão: a estrutura vem do servidor e os dados da API
for (const [path, title, body, script] of [['/conta', 'A minha conta', O.conta, 'conta'], ['/conta/partida', 'Nova partida', O.novaPartida, 'nova'], ['/direcao', 'Direção', O.direcao, 'direcao']]) {
  router.get(path, (req, res) => {
    res.set('X-Robots-Tag', 'noindex, nofollow');
    send(res, { path, page: { title, description: `${title}, no Roque.`, noindex: true }, body: body(), scripts: [script] });
  });
}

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
  send(res, { path: req.path, page: { title: 'Página não encontrada', description: 'Esta página não existe no Roque.', noindex: true }, body: O.naoEncontrada() }, 404);
}

export default router;
