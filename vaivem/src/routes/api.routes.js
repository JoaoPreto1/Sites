import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { query, param, validationResult, matchedData } from 'express-validator';
import { tracosCrus, tracosUnicos, padroes, linhas, paragens, origem, relogio } from '../data/stcp.js';
import { historia } from '../data/historia.js';
import { frotaAgora } from '../services/frota.service.js';
import { transitoAgora } from '../services/transito.service.js';
import { proximos, fichaAutocarro } from '../services/paragens.service.js';
import fs from 'node:fs';
import { historiaEn } from '../data/historia-en.js';
import { horarioDe, horarioTodo } from '../services/horario.service.js';
import { enviarForte } from '../utils/comprimir.js';
import { versao } from '../utils/versao.js';
import { proximosMetro, redeMetro } from '../services/metro.service.js';
import { redeUnir } from '../services/unir.service.js';
import { proximosComboios, redeComboios } from '../services/comboios.service.js';
import { tempoAgora } from '../services/tempo.service.js';
import { atrasos } from '../services/atrasos.service.js';
import { percurso } from '../services/percurso.service.js';
import { pesquisar, ficha, ruaMaisPerto, doGrupoComChao, GRUPOS } from '../services/mapa.service.js';

const eletrico = JSON.parse(fs.readFileSync(new URL('../../dados/eletrico.json', import.meta.url), 'utf8'));
const router = Router();
router.use(rateLimit({ windowMs: 60_000, limit: 300, standardHeaders: 'draft-8', legacyHeaders: false, message: { erro: 'Muitos pedidos seguidos. Espera um minuto.' } }));

const validar = (req, res, next) => {
  const erros = validationResult(req);
  if (!erros.isEmpty()) return res.status(400).json({ erro: erros.array()[0].msg });
  req.dados = matchedData(req);
  next();
};

router.get('/pesquisa', query('q').isString().trim().isLength({ min: 2, max: 80 }).withMessage('Escreve pelo menos 2 letras.'), query('lng').optional().isFloat({ min: -8.8, max: -8.4 }).toFloat(), query('lat').optional().isFloat({ min: 41, max: 41.3 }).toFloat(), validar, (req, res) => {
  const { q, lng, lat } = req.dados;
  res.set('Cache-Control', 'public, max-age=300').json(pesquisar(q, 12, lng && lat ? [lng, lat] : null));
});

router.get(
  '/perto',
  query('lng').isFloat({ min: -8.8, max: -8.4 }).withMessage('Longitude fora do Porto.').toFloat(),
  query('lat').isFloat({ min: 41, max: 41.3 }).withMessage('Latitude fora do Porto.').toFloat(),
  validar,
  (req, res) => {
    const rua = ruaMaisPerto([req.dados.lng, req.dados.lat]);
    res.json({ id: rua?.id ?? null });
  },
);

router.get('/grupos/:grupo', param('grupo').isIn(Object.keys(GRUPOS)).withMessage('Esse grupo não existe.'), validar, async (req, res) => {
  res.set('Cache-Control', 'public, max-age=3600').json(await doGrupoComChao(req.dados.grupo));
});

/* ---------- autocarros ---------- */
// O que não muda: linhas, traçados e paragens. Pede-se uma vez.
let rede;
router.get('/rede', (req, res) => {
  const servidas = paragens.filter((p) => p.passam.length), n = new Map(servidas.map((p, i) => [p.i, i]));
  rede ??= JSON.stringify({
    origem, tracos: tracosCrus, unicos: tracosUnicos,
    // Onde ficam as paragens em cada traçado: metros desde o início e número da paragem
    paradas: tracosCrus.map((_, i) => { const p = padroes.find((q) => q.traco === i); return p ? p.dist.flatMap((d, k) => [d, n.get(p.paragens[k])]) : []; }),
    linhas: linhas.filter((l) => l.padroes.length).map((l) => [l.id, l.nome, l.cor, l.percurso]),
    // Para o telemóvel situar os autocarros sozinho quando não chega ao servidor
    padroes: padroes.map((p) => [p.codigos, p.linha.id, p.sentido, p.destino, p.traco]),
    paragens: servidas.map((p) => [p.id, p.nome, ...p.centro, [...new Set(p.passam.map(([q]) => q.linha.id))]]),
  });
  res.set('Cache-Control', 'no-cache');
  enviarForte(req, res, 'rede', rede);
});
router.get('/autocarros', async (req, res) => {
  const f = await frotaAgora();
  if (f.falhou) return res.status(503).json({ erro: 'A STCP não está a dizer onde andam os autocarros. Tenta daqui a pouco.' });
  res.set('Cache-Control', 'no-store').json({
    atrasada: f.atrasada, outroHorario: f.outroHorario,
    veiculos: f.veiculos.map((b) => [b.id, b.linha.id, b.padrao?.destino ?? '', b.padrao?.traco ?? -1, b.sAgora === null ? -1 : Math.round(b.sAgora), +b.v.toFixed(1), +b.centro[0].toFixed(5), +b.centro[1].toFixed(5), b.rumo ?? 0, b.linha.cor]),
  });
});
router.get('/transito', async (req, res) => { await frotaAgora(); res.set('Cache-Control', 'no-store').json(transitoAgora()); });
router.get('/autocarros/:id', param('id').matches(/^\w{1,12}$/).withMessage('Autocarro desconhecido.'), validar, async (req, res) => {
  const f = await fichaAutocarro(req.dados.id);
  if (!f) return res.status(404).json({ erro: 'Este autocarro já não está na rua.' });
  res.set('Cache-Control', 'no-store').json(f);
});
router.get('/paragens/:id/proximos', param('id').matches(/^[a-z0-9]{1,8}$/).withMessage('Paragem desconhecida.'), query('linha').optional().matches(/^\w{1,5}$/).withMessage('Linha desconhecida.'), validar, async (req, res) => {
  const p = await proximos(req.dados.id, { linha: req.dados.linha });
  if (!p) return res.status(404).json({ erro: 'Não encontrámos essa paragem.' });
  res.set('Cache-Control', 'no-store').json(p);
});

/* ---------- metro, tempo e atrasos ---------- */
router.get('/metro', (req, res) => { res.set('Cache-Control', 'no-store').json(redeMetro()); });
router.get('/estacoes/:id/proximos', param('id').matches(/^[a-z0-9-]{1,60}$/).withMessage('Estação desconhecida.'), query('linha').optional().matches(/^\w{1,5}$/).withMessage('Linha desconhecida.'), validar, (req, res) => {
  const p = proximosMetro(req.dados.id, { linha: req.dados.linha });
  if (!p) return res.status(404).json({ erro: 'Não encontrámos essa estação.' });
  res.set('Cache-Control', 'no-store').json(p);
});
/* ---------- para usar sem rede ---------- */
router.get('/horarios', (req, res) => { res.set('Cache-Control', 'no-cache').type('json').send(horarioTodo()); });
router.get('/horario/:classe/:id', param('classe').isIn(['paragem', 'estacao', 'gare']).withMessage('Pedido desconhecido.'), param('id').matches(/^[a-z0-9-]{1,60}$/).withMessage('Paragem desconhecida.'), validar, (req, res) => {
  const h = horarioDe(req.dados.classe, req.dados.id);
  if (!h) return res.status(404).json({ erro: 'Não encontrámos essa paragem.' });
  res.set('Cache-Control', 'public, max-age=3600').json(h);
});
const publico = new URL('../../public/', import.meta.url), versaoEm = (f, onde) => fs.readFileSync(new URL(onde, publico), 'utf8').match(new RegExp(`${f.replaceAll('.', '\\.')}(\\?v=\\d+)`))[1];
// A versão de cada ficheiro é a que a página pede
const VERSOES = { 'three.min.js': versaoEm('three.min.js', 'js/app.js'), 'casas.worker.js': versaoEm('casas.worker.js', 'js/casas.js') };
router.get('/instalar', (req, res) => {
  const de = (p, f = '') => fs.readdirSync(new URL(p, publico)).filter((n) => /\.(m?js|css|woff2)$/.test(n)).map((n) => `/${p}${n}${(f && VERSOES[n]) || ''}`);
  res.set('Cache-Control', 'no-cache').json(['/', '/en', ...de('css/').map((n) => `/v/${versao()}${n}`), ...de('js/').map((n) => `/v/${versao()}${n}`), ...de('fonts/'), ...de('vendor/', 'v'), '/favicon.svg', '/manifesto.webmanifest', '/manifesto-en.webmanifest', '/mapa/pontes?v=4', '/mapa/monumentos', '/api/rede?v=3', '/api/metro', '/api/comboios', '/api/unir', '/api/eletrico', '/api/historia']);
});

// O Porto inteiro, quadrado a quadrado: edifícios, relevo e mapa de base
let quadrados;
router.get('/instalar/mapa', (req, res) => {
  quadrados ??= (() => {
    const ruas = JSON.parse(fs.readFileSync(new URL('../../dados/ruas.json', import.meta.url)));
    const { obras } = JSON.parse(fs.readFileSync(new URL('../../dados/monumentos/indice.json', import.meta.url)));
    const casas = fs.readdirSync(new URL('../../dados/edificios/', import.meta.url)).map((n) => n.match(/^(\d+)_(\d+)/)?.slice(1).map(Number)).filter(Boolean), base = [];
    for (let z = 14; z >= 10; z--) base.push(...[...new Set(casas.map(([x, y]) => `${x >> (14 - z)}/${y >> (14 - z)}`))].map((k) => [z, ...k.split('/').map(Number)]));
    return { nossos: [...Object.keys(ruas.quadrados).map((k) => `/mapa/ruas/${k}?v=${ruas.versao}`), ...Object.entries(obras).filter(([, o]) => o.v).map(([id, o]) => `/mapa/monumentos/${id}?v=${o.v}`), ...casas.map(([x, y]) => `/mapa/casas/${x}/${y}?v=10`), ...casas.flatMap(([x, y]) => [0, 1, 2, 3].map((i) => `/mapa/relevo/15/${x * 2 + (i & 1)}/${y * 2 + (i >> 1)}.png?v=4`)), ...base.map(([z, x, y]) => `/mapa/relevo/${z}/${x}/${y}.png?v=4`)], base };
  })();
  res.set('Cache-Control', 'no-cache').json(quadrados);
});
router.get('/unir', (req, res) => { res.set('Cache-Control', 'no-store').json(redeUnir()); });
router.get('/comboios', (req, res) => { res.set('Cache-Control', 'no-store').json(redeComboios()); });
router.get('/gares/:id/proximos', param('id').matches(/^[a-z0-9-]{1,60}$/).withMessage('Estação desconhecida.'), query('linha').optional().matches(/^\w{1,10}$/).withMessage('Linha desconhecida.'), validar, (req, res) => {
  const p = proximosComboios(req.dados.id, { linha: req.dados.linha });
  if (!p) return res.status(404).json({ erro: 'Não encontrámos essa estação.' });
  res.set('Cache-Control', 'no-store').json(p);
});
router.get('/eletrico', (req, res) => { res.set('Cache-Control', 'no-store').json({ ...eletrico, seg: relogio().seg }); });
router.get('/tempo', async (req, res) => { res.set('Cache-Control', 'public, max-age=300').json({ tempo: await tempoAgora() }); });
router.get('/atrasos',
  query('dia').optional({ values: 'falsy' }).matches(/^([0-6]|hoje)$/).withMessage('Dia desconhecido.'),
  query('hora').optional({ values: 'falsy' }).isInt({ min: 0, max: 23 }).withMessage('Hora desconhecida.').toInt(),
  query('linha').optional({ values: 'falsy' }).matches(/^\w{1,5}$/).withMessage('Linha desconhecida.'), validar, (req, res) => {
    const { dia, hora, linha } = req.dados;
    res.set('Cache-Control', 'no-store').json(atrasos({ dia: dia === undefined ? null : dia === 'hoje' ? dia : +dia, hora: hora ?? null, linha: linha ?? null }));
  });

/* ---------- ir de A a B ---------- */
const ponto = (campo, nome) => query(campo).matches(/^-?\d{1,2}\.\d{1,7},\d{2}\.\d{1,7}$/).withMessage(`Falta escolher ${nome}.`).bail().customSanitizer((v) => v.split(',').map(Number)).custom(([x, y]) => x > -8.7 && x < -8.545 && y > 41.12 && y < 41.19).withMessage('Os percursos só funcionam no Porto e nas margens de Gaia e Matosinhos.');
router.get('/percurso',
  rateLimit({ windowMs: 60_000, limit: 40, standardHeaders: 'draft-8', legacyHeaders: false, message: { erro: 'Muitos percursos seguidos. Espera um minuto.' } }),
  ponto('de', 'de onde sais'), ponto('para', 'para onde vais'),
  query('as').optional({ values: 'falsy' }).matches(/^([01]\d|2[0-3]):[0-5]\d$/).withMessage('A hora não está certa.'),
  query('escadas').optional().isIn(['0', '1']), validar, async (req, res) => {
    const { de, para, as, escadas } = req.dados;
    const r = await percurso(de, para, { partida: as ? +as.slice(0, 2) * 3600 + +as.slice(3) * 60 : null, evitar: escadas === '0' });
    if (r.erro) return res.status(422).json(r);
    if (!r.opcoes.length) return res.status(422).json({ erro: 'Não há percurso a essa hora. Experimenta outra hora ou outro ponto.' });
    res.set('Cache-Control', 'no-store').json(r);
  });

router.get('/historia', (req, res) => { res.set('Cache-Control', 'public, max-age=3600').json(historia.map(({ id, nome, ano, ate, centro, camara }) => ({ id, nome: req.query.lingua === 'en' ? historiaEn[id].nome : nome, ano, ate, centro, camara }))); });

router.get('/:classe/:id', param('classe').isIn(['rua', 'lugar', 'porta']).withMessage('Pedido desconhecido.'), param('id').matches(/^[a-z0-9-]{1,120}$/).withMessage('Endereço inválido.'), validar, (req, res) => {
  const f = ficha(req.dados.classe, req.dados.id);
  if (!f) return res.status(404).json({ erro: 'Não encontrámos esse sítio.' });
  res.set('Cache-Control', 'public, max-age=3600').json(f);
});

router.use((req, res) => res.status(404).json({ erro: 'Pedido desconhecido.' }));

export default router;
