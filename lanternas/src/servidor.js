import express from 'express';
import compression from 'compression';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { fileURLToPath } from 'node:url';
import { existsSync, readdirSync } from 'node:fs';
import { palavras } from './services/dados.js';
import { LICOES } from './services/curriculo.js';
import api from './api.js';
import paginas from './paginas.js';
import { hanziLivre } from './services/hanziLivre.js';

const PORT = Number(process.env.PORT) || 3020;
const pasta = (p) => fileURLToPath(new URL(p, import.meta.url));

const app = express();
app.disable('x-powered-by');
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
        connectSrc: ["'self'", 'https://translate.googleapis.com', 'https://translate.google.com', 'https://tatoeba.org', 'https://api.tatoeba.org', 'https://api.mymemory.translated.net'],
        mediaSrc: ["'self'", 'blob:'],
        upgradeInsecureRequests: null,
      },
    },
    // o microfone é preciso para o reconhecimento de voz
    permissionsPolicy: false,
  }),
);
app.use(compression());
app.use(express.json({ limit: '5mb' }));

// O site corre só neste computador; o limite evita gastar as APIs externas por engano
app.use('/api/traduzir', rateLimit({ windowMs: 60_000, limit: 30 }));
// Para preparar a app do telemóvel (/app): a lista do que ela tem de guardar e os dados em bruto
app.get('/api/app/ficheiros', (req, res) => {
  const han = new Set();
  for (const w of palavras) for (const c of w.s) han.add(c);
  for (const { licao } of LICOES.values()) for (const [h] of licao.itens) for (const c of h) han.add(c);
  const tracos = [...han].filter((c) => existsSync(pasta(`../node_modules/hanzi-writer-data/${c}.json`)));
  const letras = readdirSync(pasta('../node_modules/lxgw-wenkai-webfont/files')).filter((f) => f.startsWith('lxgwwenkai-regular'));
  res.json({
    dados: ['palavras.json', 'caracteres.json', 'cedict.json'].map((f) => `/dados-app/${f}`),
    ficheiros: [...tracos.map((c) => `/hanzi/${encodeURIComponent(c)}.json`), ...letras.map((f) => `/wenkai/files/${f}`)],
  });
});
app.use('/dados-app', express.static(pasta('../dados/gerados'), { maxAge: 0 }));
app.use('/api', api);

const longo = { maxAge: '30d', immutable: true };
app.use('/hanzi', express.static(pasta('../node_modules/hanzi-writer-data'), longo));
app.use('/wenkai', express.static(pasta('../node_modules/lxgw-wenkai-webfont'), longo));
// HanziWriter com o quiz a aceitar qualquer ordem e direção dos traços (ver services/hanziLivre.js).
const hanziJs = hanziLivre();
app.get('/vendor/hanzi-writer.js', (req, res) => res.type('js').set('Cache-Control', 'no-cache').send(hanziJs));
app.use('/vendor/three.module.js', express.static(pasta('../node_modules/three/build/three.module.js')));
app.use(paginas);
app.use(express.static(pasta('../public'), { maxAge: 0 }));
app.use((req, res) => res.status(404).send('Página não encontrada'));

// Só aceita ligações deste computador
app.listen(PORT, '127.0.0.1', () => console.log(`Lanternas em http://localhost:${PORT}`));
