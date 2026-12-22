import express from 'express';
import helmet from 'helmet';
import compression from 'compression';
import { fileURLToPath } from 'node:url';
import { env } from './config/env.js';
import api from './routes/api.routes.js';
import paginas, { naoEncontrada } from './routes/paginas.routes.js';
import { fichaHtml } from './views/pagina.js';
import { ficha } from './services/mapa.service.js';

const MAPAS = 'https://tiles.openfreemap.org';
const RELEVO = 'https://s3.amazonaws.com';

export const app = express();
app.disable('x-powered-by');
if (env.isProduction) app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        imgSrc: ["'self'", 'data:', 'blob:', MAPAS, RELEVO],
        styleSrc: ["'self'"],
        styleSrcAttr: ["'unsafe-inline'"],
        fontSrc: ["'self'"],
        scriptSrc: ["'self'"],
        workerSrc: ["'self'", 'blob:'],
        connectSrc: ["'self'", MAPAS, RELEVO],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        formAction: ["'self'"],
        baseUri: ["'self'"],
        upgradeInsecureRequests: env.isProduction && env.siteUrl.startsWith('https') ? [] : null,
      },
    },
    strictTransportSecurity: env.isProduction ? { maxAge: 31536000, includeSubDomains: true } : false,
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  }),
);
app.use((req, res, next) => {
  res.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(self), payment=()');
  next();
});
app.use(compression());

// O mesmo HTML da ficha serve a página e o painel
app.get('/ficha/:classe/:id', (req, res) => {
  const f = ficha(req.params.classe, req.params.id);
  if (!f) return res.status(404).json({ erro: 'Não encontrámos esse sítio.' });
  res.json({ html: fichaHtml(f), nome: f.nome, classe: f.classe, tipo: f.tipo, centro: f.centro, caixa: f.caixa, linhas: f.linhas });
});
app.use('/api', api);
app.use(express.static(fileURLToPath(new URL('../public', import.meta.url)), {
  index: false,
  setHeaders(res, caminho) {
    if (/[\\/](fonts|img|vendor)[\\/]/.test(caminho)) res.set('Cache-Control', 'public, max-age=604800');
    else res.set('Cache-Control', 'no-cache');
  },
}));
app.use(paginas);
app.use(naoEncontrada);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ erro: 'Ocorreu um erro inesperado.' });
});
