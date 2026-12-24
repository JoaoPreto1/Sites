import express from 'express';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { env } from './config/env.js';
import apiRoutes from './routes/api.routes.js';
import pageRoutes, { notFoundPage } from './routes/pages.routes.js';
import { errorHandler } from './middleware/errors.js';

const publicDir = fileURLToPath(new URL('../public', import.meta.url));

export const app = express();

app.disable('x-powered-by');
// Atrás de um proxy (nginx, Render, Fly…) para o rate limit ver o IP real e o HTTPS ser detetado
if (env.isProduction) app.set('trust proxy', 1);

if (env.forceHttps) {
  app.use((req, res, next) => (req.secure ? next() : res.redirect(301, `https://${req.get('host')}${req.originalUrl}`)));
}

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        imgSrc: ["'self'", 'data:'],
        styleSrc: ["'self'"],
        styleSrcAttr: ["'unsafe-inline'"],
        fontSrc: ["'self'"],
        scriptSrc: ["'self'"],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameSrc: ["'none'"],
        frameAncestors: ["'none'"],
        formAction: ["'self'"],
        baseUri: ["'self'"],
        upgradeInsecureRequests: env.isProduction ? [] : null,
      },
    },
    strictTransportSecurity: env.isProduction ? { maxAge: 31536000, includeSubDomains: true } : false,
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  }),
);
app.use((req, res, next) => {
  res.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  next();
});
app.use(compression());
app.use(express.json({ limit: '20kb' }));
app.use(cookieParser());

// Cada zona recebe uma só folha de estilos: a base e o que é seu
const FOLHAS = { site: ['base', 'inicio', 'portas'], app: ['base', 'painel'] };
const juntar = (nomes) => nomes.map((n) => readFileSync(new URL(`../public/css/${n}.css`, import.meta.url), 'utf8')).join('\n');
const folhas = env.isProduction ? Object.fromEntries(Object.entries(FOLHAS).map(([k, v]) => [k, juntar(v)])) : null;
for (const nome of Object.keys(FOLHAS)) {
  app.get(`/css/${nome}.css`, (req, res) => {
    res.set('Cache-Control', env.isProduction ? 'public, max-age=31536000, immutable' : 'no-cache');
    res.type('css').send(folhas?.[nome] ?? juntar(FOLHAS[nome]));
  });
}

app.use('/api', apiRoutes);
app.use(pageRoutes);

app.use(
  express.static(publicDir, {
    index: false,
    setHeaders(res, path) {
      if (/[\\/](fonts|img|vendor)[\\/]/.test(path)) res.set('Cache-Control', 'public, max-age=31536000, immutable');
      else if (path.endsWith('.js')) res.set('Cache-Control', 'no-cache');
      else res.set('Cache-Control', 'public, max-age=86400');
    },
  }),
);
app.use(notFoundPage);
app.use(errorHandler);
