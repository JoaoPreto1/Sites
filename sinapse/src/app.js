import express from 'express';
import helmet from 'helmet';
import compression from 'compression';
import { rateLimit } from 'express-rate-limit';
import { fileURLToPath } from 'node:url';
import { env } from './config/env.js';
import { paginas, naoEncontrada } from './routes/paginas.js';
import { erro } from './views/paginas.js';

export const app = express();
app.disable('x-powered-by');
if (env.isProduction) app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        imgSrc: ["'self'", 'data:', 'blob:'],
        styleSrc: ["'self'"],
        scriptSrc: ["'self'"],
        connectSrc: ["'self'"],
        frameAncestors: ["'none'"],
        // só com HTTPS: em localhost impediria o site de abrir noutros aparelhos da rede
        upgradeInsecureRequests: env.siteUrl.startsWith('https:') ? [] : null,
      },
    },
    strictTransportSecurity: env.siteUrl.startsWith('https:') ? { maxAge: 31536000, includeSubDomains: true } : false,
  }),
);
// os ficheiros .bin do cérebro também valem a pena comprimir
app.use(compression({ filter: (req, res) => /\.bin$/.test(req.path) || compression.filter(req, res) }));

const parado = env.isProduction ? { maxAge: '30d' } : { maxAge: 0 };
app.use(express.static(fileURLToPath(new URL('../public', import.meta.url)), { index: false, ...parado, setHeaders: (res, f) => { if (/\.(js|css)$/.test(f)) res.set('Cache-Control', 'no-cache'); } }));

app.use(rateLimit({ windowMs: 60_000, limit: 240, standardHeaders: 'draft-8', legacyHeaders: false, message: 'Demasiados pedidos. Espera um minuto e tenta outra vez.' }));
app.use(paginas);
app.use(naoEncontrada);
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const estado = err.status >= 400 && err.status < 500 ? err.status : 500;
  if (estado === 500) console.error(err);
  res.status(estado).send(erro({ modo: 'fios', titulo: estado === 500 ? 'O site falhou' : 'Este endereço não está certo', texto: 'Tenta outra vez daqui a pouco ou volta ao início.' }));
});
