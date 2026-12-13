import { Router } from 'express';
import { SITE } from '../config/site.js';
import { absolute } from '../seo/head.js';
import { breadcrumbs, faq, softwareApp, website } from '../seo/schema.js';
import { documentHtml } from '../views/document.js';
import * as A from '../views/pages/app.js';
import * as P from '../views/pages/publicas.js';

const router = Router();

const send = (res, opts, status = 200) => res.status(status).type('html').send(documentHtml(opts));

router.get('/', (req, res) => {
  send(res, {
    path: '/',
    page: { description: SITE.description, schema: [softwareApp(), website(), faq(P.perguntas)] },
    body: P.inicio(),
    bodyClass: 'pag-inicio',
  });
});

router.get('/entrar', (req, res) => {
  send(res, {
    path: '/entrar',
    page: { title: 'Entrar', description: 'Entre no Turno para fazer a escala, aprovar trocas ou ver os seus turnos. Experimente com as contas da Tasca do Largo.', schema: [breadcrumbs([['Entrar', '/entrar']])] },
    body: P.entrar(),
    scripts: ['entrar'],
    bodyClass: 'pag-porta',
  });
});

router.get('/experimentar', (req, res) => {
  send(res, {
    path: '/experimentar',
    page: { title: 'Experimentar 30 dias', description: 'Crie a conta do seu restaurante e faça a primeira escala hoje. 30 dias grátis, sem cartão, depois a partir de 2 € por pessoa da equipa.', schema: [breadcrumbs([['Experimentar', '/experimentar']])] },
    body: P.experimentar(),
    scripts: ['entrar'],
    bodyClass: 'pag-porta',
  });
});

router.get('/privacidade', (req, res) => {
  send(res, {
    path: '/privacidade',
    page: { title: 'Privacidade', description: 'Que dados o Turno guarda, o único cookie que usa e quem vê o quê dentro de cada restaurante.', schema: [breadcrumbs([['Privacidade', '/privacidade']])] },
    body: P.privacidade(),
  });
});

// App: estrutura no servidor, dados pelo módulo de cada página (com o token da sessão)
const APP = [
  ['/escala', 'gerente', 'Escala', A.escala, 'escala'],
  ['/aprovar', 'gerente', 'Trocas', A.trocasGerente, 'aprovar'],
  ['/horas', 'gerente', 'Horas', A.horas, 'horas'],
  ['/equipa', 'gerente', 'Equipa', A.equipa, 'equipa'],
  ['/semana', 'funcionario', 'A minha semana', A.semana, 'semana'],
  ['/ponto', 'funcionario', 'Ponto', A.ponto, 'ponto'],
  ['/trocas', 'funcionario', 'Trocas', A.trocasEquipa, 'trocas'],
];
for (const [path, role, title, view, script] of APP) {
  router.get(path, (req, res) => {
    res.set('X-Robots-Tag', 'noindex, nofollow');
    send(res, { path, role, page: { title, description: `${title} no Turno.`, noindex: true }, body: view(), scripts: [script] });
  });
}


router.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /escala\nDisallow: /horas\nDisallow: /equipa\nDisallow: /semana\nDisallow: /ponto\nDisallow: /trocas\nDisallow: /aprovar\n\nSitemap: ${absolute('/sitemap.xml')}\n`);
});

router.get('/sitemap.xml', (req, res) => {
  const hoje = new Date().toISOString().slice(0, 10);
  const urls = [['/', '1.0'], ['/experimentar', '0.8'], ['/entrar', '0.5'], ['/privacidade', '0.3']];
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, p]) => `  <url><loc>${absolute(u)}</loc><lastmod>${hoje}</lastmod><priority>${p}</priority></url>`).join('\n')}\n</urlset>\n`);
});

export function notFoundPage(req, res) {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Endpoint não encontrado' });
  send(res, { path: req.path, page: { title: 'Página não encontrada', description: 'Esta página não existe no Turno.', noindex: true }, body: P.naoEncontrada() }, 404);
}

export default router;
