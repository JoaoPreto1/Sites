import { Router } from 'express';
import { param, validationResult } from 'express-validator';
import { env } from '../config/env.js';
import { repositorio } from '../data/projetos.js';
import { cerebelo, zonaPorId, zonas } from '../data/zonas.js';
import { lerModo } from '../middleware/modo.js';
import * as vista from '../views/paginas.js';

export const paginas = Router();
const comProjetos = () => zonas.map((z) => ({ ...z, projetos: repositorio.findByZona(z.id) }));

export const naoEncontrada = [
  ...lerModo,
  (req, res) => res.status(404).send(vista.erro({ modo: res.locals.modo, titulo: 'Esta página não existe', texto: 'O endereço pode ter mudado. No cérebro encontras todos os projetos.' })),
];

paginas.get('/robots.txt', (req, res) => res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${env.siteUrl}/sitemap.xml\n`));
paginas.get('/sitemap.xml', (req, res) => {
  const caminhos = ['/', '/projetos', '/sobre', ...repositorio.findAll().map((p) => `/projetos/${p.slug}`)];
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${caminhos.map((c) => `<url><loc>${env.siteUrl}${c}</loc></url>`).join('')}</urlset>`);
});

paginas.get('/', lerModo, (req, res) => res.send(vista.inicio({ zonas: comProjetos(), cerebelo, modo: res.locals.modo })));
paginas.get('/projetos', lerModo, (req, res) => res.send(vista.lista({ zonas: comProjetos(), modo: res.locals.modo })));
paginas.get('/sobre', lerModo, (req, res) => res.send(vista.sobre({ cerebelo, modo: res.locals.modo })));
paginas.get('/projetos/:slug', param('slug').isSlug().isLength({ max: 40 }), lerModo, (req, res, next) => {
  const projeto = validationResult(req).array().some((e) => e.path === 'slug') ? null : repositorio.findBySlug(req.params.slug);
  if (!projeto) return next();
  const todas = comProjetos(), i = todas.findIndex((z) => z.id === projeto.zona);
  res.send(vista.projeto({ projeto, zona: zonaPorId(projeto.zona), vizinhos: todas[i].projetos, seguinte: todas[(i + 1) % todas.length], modo: res.locals.modo }));
});
