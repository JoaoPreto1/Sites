import { Router } from 'express';
import { env } from '../config/env.js';
import { SITE } from '../config/site.js';
import { PONTOS } from '../data/pontos.js';
import { lanternas } from '../repositories/index.js';
import { absolute } from '../seo/head.js';
import { documento } from '../views/document.js';
import * as v from '../views/paginas.js';

const router = Router();
const enviar = (res, o) => res.type('html').send(documento(o));
const migalhas = (nome, path) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Início', '/'], [nome, path]].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(p) })) });

router.get('/', async (req, res) => {
  const acesas = (await lanternas.findAll((l) => l.estado === 'acesa')).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  enviar(res, {
    path: '/', classe: 'inicio', scripts: ['inicio'], corpo: v.inicio({ lanternas: acesas }),
    head: `<link rel="preload" as="image" href="/img/capa-1280.webp" imagesrcset="/img/capa-800.webp 800w, /img/capa-1280.webp 1280w, /img/capa-1920.webp 1920w" imagesizes="100vw" media="(min-width: 641px)" fetchpriority="high">
  <link rel="preload" as="image" href="/img/capa-alta-540.webp" imagesrcset="/img/capa-alta-540.webp 540w, /img/capa-alta-900.webp 900w" imagesizes="100vw" media="(max-width: 640px)" fetchpriority="high">`,
    page: {
      description: SITE.descricao,
      schema: [
        { '@context': 'https://schema.org', '@type': 'WebApplication', name: SITE.nome, url: absolute('/'), description: SITE.descricao, applicationCategory: 'EducationalApplication', operatingSystem: 'Navegador com WebGL 2', inLanguage: 'pt-PT', isAccessibleForFree: true, image: absolute('/img/partilha.jpg') },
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
    path, corpo: v.descobrir(p), scripts: [],
    page: {
      title: p.titulo, description: `${p.sub}. ${p.texto[0]}`.slice(0, 158), type: 'article', image: `/img/pontos/${p.id}-1280.webp`,
      schema: [{ '@context': 'https://schema.org', '@type': 'Article', headline: p.titulo, description: p.sub, image: v.fotoPonto(p), inLanguage: 'pt-PT', mainEntityOfPage: absolute(path), publisher: { '@type': 'Organization', name: SITE.nome }, ...(p.fontes.length && { citation: p.fontes.map((f) => f[1]) }) }, migalhas(p.titulo, path)],
    },
  });
});

const simples = [
  ['/creditos', 'Créditos e fontes', 'Os modelos, as texturas, as letras e as fontes de cada facto do Boreal, com as licenças.', v.creditos, []],
  ['/privacidade', 'Privacidade', 'Que dados o Boreal guarda, para quê e durante quanto tempo.', v.privacidade, []],
  ['/entrar', 'Entrar', 'Entra para abrires o teu caderno do vale em qualquer aparelho.', v.entrar, ['conta'], true],
  ['/criar-conta', 'Criar conta', 'Cria uma conta para guardares os sítios que visitaste e as tuas notas.', v.criarConta, ['conta'], true],
  ['/caderno', 'O meu caderno', 'Os sítios que já visitaste e as tuas notas.', v.caderno, ['caderno'], true],
  ['/guarda', 'Guardar o lago', 'Aprovar as mensagens das lanternas.', v.guarda, ['guarda'], true],
];
for (const [path, title, description, vista, scripts, noindex = false] of simples) {
  router.get(path, (req, res) => enviar(res, { path, corpo: vista(), scripts, page: { title, description, noindex, schema: noindex ? [] : [migalhas(title, path)] } }));
}

router.get('/robots.txt', (req, res) => {
  res.type('text').send(`User-agent: *\nDisallow: /api/\nDisallow: /caderno\nDisallow: /guarda\n\nSitemap: ${env.siteUrl}/sitemap.xml\n`);
});
router.get('/sitemap.xml', (req, res) => {
  const urls = ['/', ...PONTOS.map((p) => `/descobrir/${p.id}`), '/creditos', '/privacidade'];
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${absolute(u)}</loc></url>`).join('\n')}\n</urlset>\n`);
});

export const notFoundPage = (req, res) => {
  if (!req.accepts('html')) return res.status(404).type('text').send('Não encontrado');
  res.status(404);
  enviar(res, { path: req.path, corpo: v.naoEncontrada(), page: { title: 'Página não encontrada', description: 'Esta página não existe.', noindex: true } });
};
export default router;
