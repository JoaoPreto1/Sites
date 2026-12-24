import { Router } from 'express';
import { SITE } from '../config/site.js';
import { PERGUNTAS } from '../data/historia.js';
import { apiLimiter } from '../middleware/limits.js';
import { negocios, ofertas, servicos } from '../repositories/index.js';
import { absolute } from '../seo/head.js';
import { breadcrumbs, faq, softwareApp, website } from '../seo/schema.js';
import { expirar, mensagem } from '../services/vagas.service.js';
import { diaTexto, hhmm, quando } from '../utils/tempo.js';
import { documentHtml } from '../views/document.js';
import * as A from '../views/pages/app.js';
import * as P from '../views/pages/publicas.js';

const router = Router();
const send = (res, opts, status = 200) => res.status(status).type('html').send(documentHtml(opts));
const semIndice = (res) => res.set({ 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' });

router.get('/', (req, res) =>
  send(res, {
    path: '/',
    page: { description: SITE.description, schema: [softwareApp(), website(), faq(PERGUNTAS)] },
    body: P.inicio(),
    scripts: ['inicio'],
    head: `<link rel="preload" as="image" type="image/webp" media="(max-width: 759px)" imagesrcset="/img/fila-tel-412.webp 412w, /img/fila-tel-640.webp 640w, /img/fila-tel-824.webp 824w" imagesizes="100vw" fetchpriority="high">
  <link rel="preload" as="image" type="image/webp" media="(min-width: 760px)" imagesrcset="/img/fila-1080.webp 1080w, /img/fila-1440.webp 1440w, /img/fila-2160.webp 2160w" imagesizes="100vw" fetchpriority="high">`,
  }),
);

const PUBLICAS = [
  ['/entrar', 'Entrar', 'Entre no painel da Cadeira Vazia para ver a agenda, desmarcar uma hora e seguir a lista de espera. Há negócios de exemplo para experimentar.', P.entrar, ['entrar']],
  ['/experimentar', 'Experimentar 30 dias', 'Crie a conta do seu negócio e comece a encher as horas desmarcadas hoje. São 30 dias grátis, sem cartão.', P.experimentar, ['entrar']],
  ['/privacidade', 'Privacidade', 'Que dados a Cadeira Vazia guarda, quem os vê e porque só há um cookie.', P.privacidade, []],
];
for (const [path, title, description, vista, scripts] of PUBLICAS) router.get(path, (req, res) => send(res, { path, page: { title, description, schema: [breadcrumbs([[title, path]])] }, body: vista(), scripts }));

// A lista de espera pública de cada negócio
router.get('/lista/:slug', async (req, res, next) => {
  const n = await negocios.findOne((x) => x.slug === req.params.slug);
  if (!n) return next();
  const meus = await servicos.findAll((s) => s.negocioId === n.id && !s.retirado);
  send(res, { path: `/lista/${n.slug}`, page: { title: `Lista de espera, ${n.nome}`, description: `Deixe o seu nome na lista de espera de ${n.nome} e seja avisado quando alguém desmarcar uma hora em que possa vir.`, schema: [breadcrumbs([[n.nome, `/lista/${n.slug}`]])] }, body: P.lista(n, meus), scripts: ['lista'] });
});

// O convite que o cliente abre no telemóvel
const FECHADO = {
  aceite: ['Esta hora já é tua', 'Já tinhas dito que sim. Até já!'],
  recusada: ['Já tinhas respondido', 'A hora passou à pessoa seguinte. Continuas na lista.'],
  expirou: ['A hora passou à pessoa seguinte', 'O tempo para responder acabou. Continuas na lista e avisamos-te da próxima.'],
  cancelada: ['Esta hora deixou de estar disponível', 'Avisamos-te quando abrir outra.'],
};
router.get('/vaga/:token', apiLimiter, async (req, res, next) => {
  semIndice(res);
  const primeira = await ofertas.findOne((o) => o.token === req.params.token && o.esperaId);
  if (!primeira) return next();
  await expirar(primeira.negocioId);
  const oferta = await ofertas.findById(primeira.id);
  const { vaga, antiga, prof, servico } = await mensagem(oferta);
  const negocio = await negocios.findById(oferta.negocioId);
  const dia = diaTexto(vaga.inicio);
  const troca = antiga?.estado === 'marcada' ? antiga : null;
  const body = oferta.estado === 'enviada'
    ? P.convite({ oferta, vaga, antiga: troca, prof, servico, negocio, textos: { vaga: `${dia === 'hoje' ? 'já hoje' : dia} às ${hhmm(vaga.inicio)}`, curto: dia === 'hoje' ? 'vou hoje' : 'vou nessa hora', antiga: troca && quando(troca.inicio), antigaDia: troca && diaTexto(troca.inicio) } })
    : P.conviteFechado(...FECHADO[oferta.estado]);
  send(res, { path: '/vaga', page: { title: `Uma hora em ${negocio.nome}`, description: 'Abriu uma hora. Diga se pode vir.', noindex: true }, body, scripts: oferta.estado === 'enviada' ? ['vaga'] : [], so: true, bodyClass: 'pag-convite' });
});

// Painel: a estrutura vem do servidor e os dados pelo módulo de cada página, com o token da sessão
for (const [path, title, vista, script] of [['/agenda', 'Agenda', A.agenda, 'agenda'], ['/espera', 'À espera', A.espera, 'espera'], ['/cadeias', 'Cadeias', A.cadeias, 'cadeias'], ['/definicoes', 'Definições', A.definicoes, 'definicoes']]) {
  router.get(path, (req, res) => {
    res.set('X-Robots-Tag', 'noindex, nofollow');
    send(res, { path, app: true, page: { title, description: `${title} no painel da Cadeira Vazia.`, noindex: true }, body: vista(), scripts: [script] });
  });
}

router.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /vaga/\nDisallow: /agenda\nDisallow: /espera\nDisallow: /cadeias\nDisallow: /definicoes\n\nSitemap: ${absolute('/sitemap.xml')}\n`);
});
router.get('/sitemap.xml', async (req, res) => {
  const hoje = new Date().toISOString().slice(0, 10);
  const urls = [['/', '1.0'], ['/experimentar', '0.8'], ['/entrar', '0.5'], ['/lista/barbearia-do-duarte', '0.4'], ['/lista/clinica-da-praca', '0.4'], ['/privacidade', '0.3']];
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, p]) => `  <url><loc>${absolute(u)}</loc><lastmod>${hoje}</lastmod><priority>${p}</priority></url>`).join('\n')}\n</urlset>\n`);
});

export function notFoundPage(req, res) {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Endpoint não encontrado' });
  send(res, { path: req.path, page: { title: 'Página não encontrada', description: 'Esta página não existe na Cadeira Vazia.', noindex: true }, body: P.naoEncontrada() }, 404);
}
export default router;
