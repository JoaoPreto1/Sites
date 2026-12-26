import express from 'express';
import helmet from 'helmet';
import compression from 'compression';
import { rateLimit } from 'express-rate-limit';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const publicDir = fileURLToPath(new URL('../public', import.meta.url));
const production = process.env.NODE_ENV === 'production';
export const port = Number(process.env.PORT) || 3028;
export const siteUrl = (process.env.SITE_URL || `http://localhost:${port}`).replace(/\/$/, '');

const page = (file) => readFileSync(`${publicDir}/${file}`, 'utf8').replaceAll('{{SITE}}', siteUrl);
const pages = { home: page('index.html'), missing: page('404.html') };
const html = (name) => (production ? pages[name] : page(name === 'home' ? 'index.html' : '404.html'));

export const app = express();
app.disable('x-powered-by');
if (production) app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        imgSrc: ["'self'", 'data:', 'blob:'],
        styleSrc: ["'self'"],
        styleSrcAttr: ["'unsafe-inline'"],
        scriptSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        upgradeInsecureRequests: production && siteUrl.startsWith('https://') ? [] : null,
      },
    },
    strictTransportSecurity: production ? { maxAge: 31536000, includeSubDomains: true } : false,
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  }),
);
app.use(compression());
app.use(rateLimit({ windowMs: 60_000, limit: 400, standardHeaders: 'draft-8', legacyHeaders: false }));

app.get('/', (req, res) => res.type('html').send(html('home')));
app.get('/robots.txt', (req, res) => res.type('text').send(`User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`));
app.get('/sitemap.xml', (req, res) =>
  res.type('xml').send(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}/</loc></url></urlset>`,
  ),
);
app.use(
  express.static(publicDir, {
    index: false,
    setHeaders(res, path) {
      if (/[\\/](fonts|img)[\\/]/.test(path)) res.set('Cache-Control', 'public, max-age=2592000');
      else res.set('Cache-Control', production ? 'public, max-age=86400' : 'no-cache');
    },
  }),
);
app.use((req, res) => res.status(404).type('html').send(html('missing')));
