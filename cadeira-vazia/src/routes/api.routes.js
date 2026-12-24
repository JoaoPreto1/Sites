import { Router } from 'express';
import { AVISOS, PERIODOS } from '../config/site.js';
import { requireUser } from '../middleware/auth.js';
import { apiNotFound } from '../middleware/errors.js';
import { antiBot, apiLimiter, authLimiter, writeLimiter } from '../middleware/limits.js';
import { validate } from '../middleware/validate.js';
import { espera, marcacoes, negocios, ofertas, profissionais, servicos } from '../repositories/index.js';
import * as agenda from '../services/agenda.service.js';
import * as vagas from '../services/vagas.service.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { agoraLocal, quando } from '../utils/tempo.js';
import { body, id, param, query, text } from '../validation/common.js';
import authRoutes from './auth.routes.js';

const router = Router();
router.use(apiLimiter);
router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});
router.use('/auth', authRoutes);

const nome = () => text('nome', { min: 2, max: 60, message: 'Escreva o nome (2 a 60 caracteres)' });
const telemovel = () => body('telemovel', 'Escreva um telemóvel com 9 números').isString().customSanitizer((v) => String(v).replace(/\s/g, '')).matches(/^9\d{8}$/);
const servico = () => body('servicoId', 'Escolha o serviço').isString().isLength({ min: 1, max: 80 });
const dias = () => [body('dias', 'Escolha pelo menos um dia').isArray({ min: 1, max: 7 }), body('dias.*', 'Dia inválido').isInt({ min: 1, max: 7 }).toInt()];
const regrasEspera = [nome(), telemovel(), servico(), body('periodo', 'Escolha quando pode vir').isIn(Object.keys(PERIODOS)), ...dias(), body('avisoMin', 'Escolha com quanto tempo precisa de saber').isIn(Object.keys(AVISOS)).toInt()];

// ---------- público: a página da vaga e a lista de espera de cada negócio
const token = param('token', 'Endereço inválido').isString().isLength({ min: 8, max: 64 });
async function ofertaDe(req) {
  const o = await ofertas.findOne((x) => x.token === req.params.token && x.esperaId);
  if (!o) throw notFound('Convite');
  await vagas.expirar(o.negocioId);
  return ofertas.findById(o.id);
}
router.post('/publico/vaga/:token', writeLimiter, validate([token], 'params'), validate([body('aceita', 'Responda sim ou não').isBoolean({ strict: true })]), async (req, res) => {
  const r = await vagas.responder(await ofertaDe(req), req.valid.body.aceita);
  res.json({ aceite: req.valid.body.aceita, quando: quando(r.vaga.inicio), trocou: r.trocou ? quando(r.trocou) : null });
});
router.post('/publico/lista/:slug', authLimiter, antiBot, validate(regrasEspera), async (req, res) => {
  const n = await negocios.findOne((x) => x.slug === req.params.slug);
  if (!n) throw notFound('Negócio');
  await agenda.entrarNaEspera(n.id, req.valid.body);
  res.status(201).json({ message: 'Está na lista' });
});

// ---------- painel do negócio
router.use(requireUser, writeLimiter);
const meu = (req) => req.user.negocioId;
router.use(async (req, res, next) => {
  await vagas.expirar(meu(req));
  next();
});

const casa = async (id) => ({
  ...(await negocios.findById(id)),
  servicos: await servicos.findAll((s) => s.negocioId === id && !s.retirado),
  profissionais: await profissionais.findAll((p) => p.negocioId === id),
});
router.get('/negocio', async (req, res) => res.json(await casa(meu(req))));
router.patch('/negocio', validate([
  body('respostaMin', 'Entre 5 e 120 minutos').isInt({ min: 5, max: 120 }).toInt(),
  body('abre', 'Hora inválida').isInt({ min: 0, max: 1380 }).toInt(),
  body('fecha', 'Tem de fechar depois de abrir').isInt({ min: 60, max: 1440 }).toInt().custom((v, { req }) => Number(v) > Number(req.body.abre)),
  ...dias(),
]), async (req, res) => {
  await negocios.update(meu(req), req.valid.body);
  res.json(await casa(meu(req)));
});
router.post('/servicos', validate([nome(), body('duracao', 'Entre 10 e 240 minutos').isInt({ min: 10, max: 240 }).toInt(), body('preco', 'Entre 0 e 1000 euros').isFloat({ min: 0, max: 1000 }).toFloat()]), async (req, res) => {
  res.status(201).json(await servicos.create({ ...req.valid.body, negocioId: meu(req) }));
});
router.delete('/servicos/:id', validate([id()], 'params'), async (req, res) => {
  const s = await agenda.doNegocio(servicos, req.params.id, meu(req), 'Serviço');
  const agora = agoraLocal();
  if ((await espera.findOne((e) => e.servicoId === s.id && e.estado === 'ativa')) || (await marcacoes.findOne((m) => m.servicoId === s.id && m.estado === 'marcada' && m.inicio > agora))) throw new HttpError(409, 'Há marcações ou pessoas à espera deste serviço');
  await servicos.update(s.id, { retirado: true });
  res.status(204).end();
});
router.post('/profissionais', validate([nome()]), async (req, res) => {
  res.status(201).json(await profissionais.create({ ...req.valid.body, negocioId: meu(req) }));
});

router.get('/agenda', validate([query('dia', 'Data inválida').optional().isISO8601({ strict: true }).isLength({ min: 10, max: 10 })], 'query'), async (req, res) => {
  res.json({ ...(await agenda.agendaDoDia(meu(req), req.valid.query.dia)), cadeias: (await vagas.cadeias(meu(req))).filter((c) => c.aberta || Date.now() - Date.parse(c.elos.at(-1).tentativas.at(-1)?.expiraEm ?? c.desde) < 3600000).slice(0, 4) });
});
router.post('/marcacoes', validate([nome(), telemovel(), servico(), body('profissionalId', 'Escolha o profissional').isString().isLength({ min: 1, max: 80 }), body('dia', 'Escolha o dia').isISO8601({ strict: true }).isLength({ min: 10, max: 10 }), body('hora', 'Escolha a hora').matches(/^([01]\d|2[0-3]):[0-5]\d$/)]), async (req, res) => {
  res.status(201).json(await agenda.marcar(meu(req), req.valid.body));
});
router.post('/marcacoes/:id/desmarcar', validate([id()], 'params'), async (req, res) => res.json(await vagas.desmarcar(meu(req), req.params.id)));
router.post('/marcacoes/:id/antecipar', validate([id()], 'params'), async (req, res) => {
  await agenda.querVirAntes(meu(req), req.params.id);
  res.status(201).json({ message: 'Fica à espera de uma hora mais cedo' });
});

router.get('/espera', async (req, res) => res.json(await agenda.listaEspera(meu(req))));
router.post('/espera', validate(regrasEspera), async (req, res) => {
  await agenda.entrarNaEspera(meu(req), req.valid.body);
  res.status(201).json(await agenda.listaEspera(meu(req)));
});
router.delete('/espera/:id', validate([id()], 'params'), async (req, res) => {
  await vagas.retirarDaEspera(meu(req), req.params.id);
  res.status(204).end();
});

router.get('/cadeias', async (req, res) => res.json(await vagas.cadeias(meu(req))));
// Quando o cliente responde por telefone ou ao balcão
router.post('/ofertas/:id/responder', validate([id()], 'params'), validate([body('aceita', 'Responda sim ou não').isBoolean({ strict: true })]), async (req, res) => {
  const o = await agenda.doNegocio(ofertas, req.params.id, meu(req), 'Convite');
  await vagas.responder(o, req.valid.body.aceita);
  res.json({ ok: true });
});
router.use(apiNotFound);
export default router;
