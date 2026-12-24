import { Router } from 'express';
import { env } from '../config/env.js';
import { SITE } from '../config/site.js';
import { PONTOS } from '../data/pontos.js';
import { SITES } from '../data/sites.js';
import { absolute } from '../seo/head.js';
import { documento } from '../views/document.js';
import * as v from '../views/paginas.js';

const router = Router();
const enviar = (res, o) => res.type('html').send(documento(o));
const migalhas = (nome, path) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Início', '/'], [nome, path]].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(p) })) });

router.get('/', (req, res) => {
  enviar(res, {
    path: '/', classe: 'inicio', scripts: ['inicio'], corpo: v.inicio(),
    head: `<link rel="preload" as="image" href="/img/capa-1280.webp" imagesrcset="/img/capa-800.webp 800w, /img/capa-1280.webp 1280w, /img/capa-1920.webp 1920w" imagesizes="100vw" media="(min-width: 641px)" fetchpriority="high">
  <link rel="preload" as="image" href="/img/capa-alta-540.webp" imagesrcset="/img/capa-alta-540.webp 540w, /img/capa-alta-900.webp 900w" imagesizes="100vw" media="(max-width: 640px)" fetchpriority="high">`,
    page: {
      description: SITE.descricao,
      schema: [
        { '@context': 'https://schema.org', '@type': 'WebApplication', name: SITE.nome, url: absolute('/'), description: SITE.descricao, applicationCategory: 'DesignApplication', operatingSystem: 'Navegador com WebGL 2', inLanguage: 'pt-PT', isAccessibleForFree: true, image: absolute('/img/partilha.jpg') },
        { '@context': 'https://schema.org', '@type': 'ItemList', name: SITE.lista.sub, itemListElement: PONTOS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.titulo, url: absolute(`/descobrir/${p.id}`) })) },
      ],
    },
  });
});

router.get('/descobrir/:id', (req, res, next) => {
  const p = PONTOS.find((x) => x.id === req.params.id);
  if (!p) return next();
  const path = `/descobrir/${p.id}`;
  enviar(res, {
    path, corpo: v.descobrir(p), scripts: p.id === 'bloco' ? ['bilhete'] : [],
    page: {
      title: p.titulo, description: `${p.sub}. ${p.texto[0]}`.slice(0, 158), type: 'article', image: `/img/pontos/${p.id}-1280.webp`,
      schema: [{ '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.titulo, description: p.sub, image: absolute(`/img/pontos/${p.id}-1280.webp`), inLanguage: 'pt-PT', url: absolute(path), author: { '@type': 'Person', name: 'João Preto' }, ...(p.ligacao && { sameAs: p.ligacao.url }) }, migalhas(p.titulo, path)],
    },
  });
});

router.get('/sites', (req, res) => {
  enviar(res, { path: '/sites', corpo: v.sites(), page: { title: 'Todos os sites', description: `Os ${SITES.length} sites feitos até agora, do mais novo ao mais antigo, com imagem e uma frase sobre cada um.`, schema: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Todos os sites', itemListElement: SITES.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.nome, url: x.url })) }, migalhas('Todos os sites', '/sites')] } });
});

const simples = [
  ['/creditos', 'Créditos', 'Os modelos 3D, as texturas, as letras e as ferramentas usadas no Tampo, com as licenças.', v.creditos, []],
  ['/privacidade', 'Privacidade', 'Que dados o Tampo guarda, para quê e durante quanto tempo.', v.privacidade, []],
  ['/entrar', 'Abrir a gaveta', 'Entrada do dono da mesa para ler os bilhetes.', v.entrar, ['conta'], true],
  ['/gaveta', 'A gaveta', 'Os bilhetes deixados no bloco amarelo.', v.gaveta, ['gaveta'], true],
];
for (const [path, title, description, vista, scripts, noindex = false] of simples) {
  router.get(path, (req, res) => enviar(res, { path, corpo: vista(), scripts, page: { title, description, noindex, schema: noindex ? [] : [migalhas(title, path)] } }));
}

router.get('/robots.txt', (req, res) => {
  res.type('text').send(`User-agent: *\nDisallow: /api/\nDisallow: /gaveta\n\nSitemap: ${env.siteUrl}/sitemap.xml\n`);
});
router.get('/sitemap.xml', (req, res) => {
  const urls = ['/', ...PONTOS.map((p) => `/descobrir/${p.id}`), '/sites', '/creditos', '/privacidade'];
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${absolute(u)}</loc></url>`).join('\n')}\n</urlset>\n`);
});

export const notFoundPage = (req, res) => {
  if (!req.accepts('html')) return res.status(404).type('text').send('Não encontrado');
  res.status(404);
  enviar(res, { path: req.path, corpo: v.naoEncontrada(), page: { title: 'Página não encontrada', description: 'Esta página não existe.', noindex: true } });
};
export default router;
