import { Router } from 'express';
import QRCode from 'qrcode';
import { env } from '../config/env.js';
import { SITE } from '../config/site.js';
import { CATALOGO } from '../data/catalogo.js';
import { plans, users } from '../repositories/index.js';
import { absolute } from '../seo/head.js';
import { breadcrumbs, faq, howTo, itemList, webApp, website } from '../seo/schema.js';
import { planoParaIcs } from '../services/calendar.service.js';
import * as W from '../services/wger.service.js';
import { documentHtml } from '../views/document.js';
import * as A from '../views/pages/app.js';
import * as Pub from '../views/pages/publicas.js';

const router = Router();

const send = (res, opts, status = 200) => res.status(status).type('html').send(documentHtml(opts));
const privada = (res) => res.set('X-Robots-Tag', 'noindex, nofollow');

// QR do endereço do site (SVG, cores do site), feito uma vez
let qrSvg;
async function qr() {
  qrSvg ??= (await QRCode.toString(absolute('/?pwa=1'), { type: 'svg', margin: 1, errorCorrectionLevel: 'M', color: { dark: '#070b1e', light: '#ffffff' } })).replace('<svg', '<svg aria-hidden="true" focusable="false"');
  return qrSvg;
}

// ---------- públicas ----------

router.get('/', async (req, res) => {
  const destaques = Pub.usadosComImagem(W).slice(0, 8).map(W.resumo);
  send(res, {
    path: '/',
    page: { description: SITE.description, schema: [webApp(), website()] },
    body: Pub.inicio({ qr: await qr(), destaques }),
    scripts: ['inicio'],
    bodyClass: 'pag-inicio',
  });
});

router.get('/exercicios', (req, res) => {
  const q = req.query;
  const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
  const filtros = {
    q: str(q.q, 60),
    material: W.EQUIPMENT[q.material] ? q.material : '',
    musculo: W.MUSCULOS().includes(q.musculo) ? q.musculo : '',
    categoria: W.CATEGORIAS().includes(q.categoria) ? q.categoria : '',
    imagem: q.imagem === 'true',
  };
  const pagina = Math.min(999, Math.max(1, Number.parseInt(q.pagina, 10) || 1));
  const resultado = W.procurar({ ...filtros, pagina });
  const filtrado = Object.values(filtros).some(Boolean) || pagina > 1;
  send(res, {
    path: '/exercicios',
    page: {
      title: 'Exercícios para fazer em casa',
      description: `${W.status().total} exercícios para fazer em casa, com imagens, vídeos e músculos trabalhados, da base de dados aberta wger.de. Filtra por material e músculo.`,
      noindex: filtrado,
      schema: [breadcrumbs([['Exercícios', '/exercicios']]), itemList(resultado.itens)],
    },
    body: Pub.exercicios({ resultado, filtros, musculos: W.MUSCULOS(), categorias: W.CATEGORIAS(), status: W.status() }),
  });
});

router.get('/exercicios/:id', (req, res, next) => {
  if (!/^\d{1,6}$/.test(req.params.id)) return next();
  const e = W.wgerById(req.params.id);
  if (!e) return next();
  const nosso = CATALOGO.find((c) => c.wger === e.id);
  const nome = nosso?.nome ?? e.name;
  const parecidos = W.procurar({ categoria: e.category, imagem: true, porPagina: 60 })
    .itens.filter((x) => x.id !== e.id && x.musculos.some((m) => e.muscles.includes(m)))
    .slice(0, 4);
  send(res, {
    path: `/exercicios/${e.id}`,
    page: {
      title: nome,
      description: `Como fazer ${nome.toLowerCase()} em casa: ${e.muscles.length ? `trabalha ${e.muscles.join(', ').toLowerCase()}. ` : ''}${e.steps[0] ? e.steps[0].slice(0, 110) : 'Passos, músculos e material'}.`,
      image: e.images[0] ? `/img/wger/${e.images[0].id}-640.webp` : undefined,
      type: 'article',
      schema: [breadcrumbs([['Exercícios', '/exercicios'], [nome, `/exercicios/${e.id}`]]), e.steps.length ? howTo(e, nome) : null],
    },
    preload: e.images[0] ? [{ href: `/img/wger/${e.images[0].id}-320.webp`, srcset: `/img/wger/${e.images[0].id}-320.webp 320w, /img/wger/${e.images[0].id}-640.webp 640w`, sizes: '(max-width: 700px) 100vw, 640px' }] : [],
    body: Pub.exercicio({ e, nome, nosso, parecidos }),
  });
});

router.get('/criar', (req, res) => {
  send(res, {
    path: '/criar',
    page: { title: 'Criar plano de treino em casa', description: 'Cria um plano de treino em casa à tua medida: peso, condição física, esforço, limitações, material e objetivo. Vês o plano antes de criar conta.', schema: [breadcrumbs([['Criar plano', '/criar']])] },
    body: Pub.criar(),
    scripts: ['criar'],
  });
});

router.get('/sincronizar', async (req, res) => {
  send(res, {
    path: '/sincronizar',
    page: { title: 'Telemóvel, relógio e calendário', description: 'Instala o Pulso no telemóvel sem loja de apps, usa-o sem rede, põe os treinos no calendário e no relógio, e exporta tudo em ficheiros. E o que não dá (Apple Saúde, Google Fit).', schema: [breadcrumbs([['Telemóvel e relógio', '/sincronizar']]), faq(Pub.FAQ_SYNC)] },
    body: Pub.sincronizar({ qr: await qr() }),
    scripts: ['sincronizar'],
  });
});

router.get('/creditos', (req, res) => {
  send(res, {
    path: '/creditos',
    page: { title: 'Créditos e licenças', description: 'De onde vêm os exercícios, as imagens e os vídeos do Pulso (wger.de), com a licença e o autor de cada um.', schema: [breadcrumbs([['Créditos', '/creditos']])] },
    body: Pub.creditos({ lista: W.creditos(), status: W.status() }),
  });
});

// ---------- app (privadas) ----------

const app = (path, title, body, script, extra = {}) => (req, res) => {
  privada(res);
  send(res, { path, page: { title, description: `${title} no Pulso.`, noindex: true }, body: body(), scripts: [script], app: true, ...extra });
};

router.get('/hoje', app('/hoje', 'Treino de hoje', A.hoje, 'hoje'));
router.get('/plano', app('/plano', 'O meu plano', A.plano, 'plano'));
router.get('/progresso', app('/progresso', 'Progresso', A.progresso, 'progresso'));
router.get('/conta', app('/conta', 'A minha conta', A.conta, 'conta'));
router.get('/painel', (req, res) => {
  privada(res);
  send(res, { path: '/painel', page: { title: 'Painel da equipa', description: 'Painel da equipa do Pulso.', noindex: true }, body: A.painel(), scripts: ['painel'] });
});
router.get('/entrar', (req, res) => {
  privada(res);
  send(res, { path: '/entrar', page: { title: 'Entrar', description: 'Entra para abrir o teu plano de treino.', noindex: true }, body: A.entrar(), scripts: ['auth'] });
});
router.get('/criar-conta', (req, res) => {
  privada(res);
  send(res, { path: '/criar-conta', page: { title: 'Criar conta', description: 'Cria uma conta para guardar o teu plano de treino.', noindex: true }, body: A.entrar({ registar: true }), scripts: ['auth'] });
});
router.get('/offline', (req, res) => {
  privada(res);
  send(res, { path: '/offline', page: { title: 'Sem rede', description: 'Sem rede.', noindex: true }, body: A.offline() });
});

// ---------- calendário subscrito (link secreto) ----------

router.get('/cal/:token.ics', async (req, res, next) => {
  if (!/^[\w-]{20,40}$/.test(req.params.token)) return next();
  const u = await users.findOne((x) => x.calToken === req.params.token && x.active);
  if (!u) return next();
  const plano = await plans.findOne((p) => p.userId === u.id && p.ativo);
  privada(res);
  res.type('text/calendar; charset=utf-8').set('Cache-Control', 'private, max-age=900').send(planoParaIcs(plano ?? { id: 'vazio', dias: [], semanas: 0, inicio: '2026-01-01', hora: '18:30' }));
});

// ---------- imagens da wger (webp com medidas fixas) ----------

router.get('/img/wger/:ficheiro', async (req, res, next) => {
  const m = /^(\d{1,7})-(\d{3})\.webp$/.exec(req.params.ficheiro);
  if (!m) return next();
  try {
    const buf = await W.imagem(Number(m[1]), Number(m[2]));
    res.type('image/webp').set('Cache-Control', 'public, max-age=31536000, immutable').send(buf);
  } catch (err) {
    if (err.status === 404) return next();
    next(err);
  }
});

// ---------- SEO e PWA ----------

router.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /cal/\nDisallow: /hoje\nDisallow: /plano\nDisallow: /progresso\nDisallow: /conta\nDisallow: /painel\n\nSitemap: ${absolute('/sitemap.xml')}\n`);
});

router.get('/sitemap.xml', (req, res) => {
  const fixas = ['/', '/exercicios', '/criar', '/sincronizar', '/creditos'];
  const exs = W.procurar({ porPagina: 2000 }).itens.map((e) => `/exercicios/${e.id}`);
  const dia = W.status().fetchedAt.slice(0, 10);
  const url = (p) => `<url><loc>${absolute(p)}</loc><lastmod>${dia}</lastmod></url>`;
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...fixas, ...exs].map(url).join('')}</urlset>`);
});

router.get('/manifest.webmanifest', (req, res) => {
  res.type('application/manifest+json').set('Cache-Control', 'public, max-age=86400').json({
    name: 'Pulso · treino em casa',
    short_name: 'Pulso',
    description: SITE.description,
    lang: 'pt-PT',
    start_url: '/hoje?origem=app',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#070b1e',
    theme_color: '#070b1e',
    categories: ['health', 'fitness', 'sports'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Treino de hoje', url: '/hoje', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'O meu plano', url: '/plano', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
    ],
  });
});

export function notFoundPage(req, res) {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Endpoint não encontrado' });
  privada(res);
  send(res, { path: req.path, page: { title: 'Página não encontrada', description: 'Esta página não existe.', noindex: true }, body: A.naoEncontrada() }, 404);
}

export default router;
export { env };
