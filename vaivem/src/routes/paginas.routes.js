import { Router } from 'express';
import { env } from '../config/env.js';
import { pagina } from '../views/pagina.js';
import { fichaDe } from '../services/ficha.service.js';
import { linhas } from '../data/stcp.js';
import { estacoes, linhas as linhasMetro } from '../data/metro.js';
import { gares, linhas as linhasComboio } from '../data/comboios.js';
import { historia } from '../data/historia.js';
import { ruas, lugares } from '../data/porto.js';

const router = Router();

router.get('/', (req, res) => res.send(pagina({ caminho: '/' })));
router.get('/en', (req, res) => res.send(pagina({ caminho: '/', ingles: true })));

router.get(['/:classe/:id', '/en/:classe/:id'], async (req, res, next) => {
  const { classe, id } = req.params;
  const f = await fichaDe(classe, id);
  if (!f) return next();
  res.send(pagina({ ficha: f, caminho: `/${classe}/${id}`, ingles: req.path.startsWith('/en/') }));
});

router.get('/robots.txt', (req, res) => res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${env.siteUrl}/sitemap.xml\n`));

let mapaDoSite;
router.get('/sitemap.xml', (req, res) => {
  mapaDoSite ??= `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${['/', ...ruas.map((r) => `/rua/${r.id}`), ...lugares.filter((l) => l.conhecido).map((l) => `/lugar/${l.id}`), ...historia.map((h) => `/historia/${h.id}`), ...linhas.filter((l) => l.padroes.length).map((l) => `/linha/${l.id}`), ...linhasMetro.map((l) => `/metro/${l.id}`), ...estacoes.map((e) => `/estacao/${e.id}`), ...linhasComboio.map((l) => `/comboio/${l.id}`), ...gares.filter((g) => g.noMapa).map((g) => `/gare/${g.id}`)].flatMap((u) => { const pt = env.siteUrl + u, en = `${env.siteUrl}/en${u === '/' ? '' : u}`, l = `<xhtml:link rel="alternate" hreflang="pt" href="${pt}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/>`; return [pt, en].map((x) => `<url><loc>${x}</loc>${l}</url>`); }).join('\n')}\n</urlset>`;
  res.type('application/xml').send(mapaDoSite);
});

export const naoEncontrada = (req, res) =>
  res.status(404).send(pagina({ caminho: '/', ingles: req.path.startsWith('/en/') }).replace(/<link rel="alternate"[^>]*>\n/g, '').replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex">').replace(/(id="aviso"[^>]*>)/, req.path.startsWith('/en/') ? '$1That address does not exist. Search for the street or place here.' : '$1Esse endereço não existe. Procura aqui a rua ou o lugar.'));

export default router;
