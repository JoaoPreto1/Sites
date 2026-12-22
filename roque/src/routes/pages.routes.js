import { Router } from 'express';
import { absolute } from '../seo/head.js';

const router = Router();

router.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /conta\nDisallow: /direcao\n\nSitemap: ${absolute('/sitemap.xml')}\n`);
});

export function notFoundPage(req, res) {
  res.status(404).json({ error: 'Página não encontrada' });
}

export default router;
