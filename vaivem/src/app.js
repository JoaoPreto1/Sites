import express from 'express';
import helmet from 'helmet';
import compression from 'compression';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { env } from './config/env.js';
import api from './routes/api.routes.js';
import mapa from './routes/mapa.routes.js';
import paginas, { naoEncontrada } from './routes/paginas.routes.js';
import { fichaNaLingua, naLingua } from './views/pagina.js';
import { fichaDe } from './services/ficha.service.js';
import { pastaForte } from './utils/comprimir.js';
import { versao } from './utils/versao.js';

// O telemóvel só vai lá quando não chega a este servidor
const AUTOCARROS = 'https://broker.fiware.urbanplatform.portodigital.pt';
const MAPAS = 'https://tiles.openfreemap.org';

export const app = express();
app.disable('x-powered-by');
if (env.isProduction) app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        imgSrc: ["'self'", 'data:', 'blob:', MAPAS],
        styleSrc: ["'self'"],
        styleSrcAttr: ["'unsafe-inline'"],
        fontSrc: ["'self'"],
        scriptSrc: ["'self'"],
        manifestSrc: ["'self'"],
        workerSrc: ["'self'", 'blob:'],
        connectSrc: ["'self'", MAPAS, AUTOCARROS],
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
app.get(['/ficha/:classe/:id', '/en/ficha/:classe/:id'], async (req, res) => {
  const ingles = req.path.startsWith('/en/'), cru = await fichaDe(req.params.classe, req.params.id), f = naLingua(cru, ingles);
  if (!f) return res.status(404).json({ erro: 'Não encontrámos esse sítio.' });
  res.set('Cache-Control', 'no-cache').json({ html: fichaNaLingua(cru, ingles), id: f.id, nome: f.nome, classe: f.classe, tipo: f.tipo, centro: f.centro, caixa: f.caixa, cor: f.cor, camara: f.camara, ano: f.ano, ate: f.ate, tracos: f.sentidos?.map((s) => s.traco), linhas: f.classe === 'rua' ? f.linhas : undefined });
});
// Código e estilo com a marca da versão no endereço: o browser guarda-os e não volta a perguntar
const PUBLICO = fileURLToPath(new URL('../public', import.meta.url));
const fixos = express.static(PUBLICO, { index: false, cacheControl: false, setHeaders(res) { res.set('Cache-Control', res.locals.certa ? 'public, max-age=31536000, immutable' : 'no-store'); } });
app.use('/v/:marca', (req, res, next) => { if (!/^\/(js|css)\/[\w-]+\.(js|css)$/.test(req.path)) return next(); res.locals.certa = req.params.marca === versao(); fixos(req, res, next); });
const SW = fs.readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
app.get('/sw.js', (req, res) => res.type('text/javascript').set('Cache-Control', 'no-cache').send(SW.replace('MARCA', versao())));
app.use('/vendor', pastaForte(fileURLToPath(new URL('../public/vendor', import.meta.url))));
app.use('/mapa', mapa);
app.use('/api', api);
app.use(express.static(fileURLToPath(new URL('../public', import.meta.url)), {
  index: false,
  setHeaders(res, caminho) {
    if (caminho.endsWith('.webmanifest')) res.set('Content-Type', 'application/manifest+json');
    if (/[\\/](fonts|img)[\\/]/.test(caminho)) res.set('Cache-Control', 'public, max-age=604800');
    else res.set('Cache-Control', 'no-cache');
  },
}));
app.use(paginas);
app.use(naoEncontrada);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ erro: 'Ocorreu um erro inesperado.' });
});
