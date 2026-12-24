import { Router } from 'express';
import { PONTOS } from '../data/pontos.js';
import { requireRole, requireUser } from '../middleware/auth.js';
import { antiBot, apiLimiter, messageLimiter, writeLimiter } from '../middleware/limits.js';
import { apiNotFound } from '../middleware/errors.js';
import { validate } from '../middleware/validate.js';
import { lanternas, notas, users } from '../repositories/index.js';
import { HttpError } from '../utils/httpError.js';
import { body, id, oneOf, text } from '../validation/common.js';
import authRoutes from './auth.routes.js';

const IDS = PONTOS.map((p) => p.id);
const recentes = (a, b) => b.createdAt.localeCompare(a.createdAt);
const publica = ({ id: i, nome, texto, createdAt }) => ({ id: i, nome, texto, createdAt });

const router = Router();
router.use(apiLimiter);
router.use('/auth', authRoutes);

// ── Lanternas
router.get('/lanternas', async (req, res) => {
  res.json({ lanternas: (await lanternas.findAll((l) => l.estado === 'acesa')).sort(recentes).slice(0, 40).map(publica) });
});

const lanternaRules = [text('nome', { min: 2, max: 40, message: 'Escreve o teu nome (2 a 40 letras)' }), text('texto', { min: 3, max: 120, message: 'A mensagem leva entre 3 e 120 letras' })];
router.post('/lanternas', messageLimiter, antiBot, validate(lanternaRules), async (req, res) => {
  res.status(201).json({ lanterna: publica(await lanternas.create({ ...req.valid.body, estado: 'pendente' })) });
});

// ── Caderno de quem tem conta
router.get('/caderno', requireUser, async (req, res) => {
  const user = await users.findById(req.user.id);
  res.json({ vistos: user.vistos, notas: (await notas.findAll((n) => n.userId === user.id)).sort(recentes) });
});

router.post('/caderno/vistos', requireUser, writeLimiter, validate([body('vistos', 'Lista inválida').isArray({ max: IDS.length }), body('vistos.*', 'Ponto inválido').isIn(IDS)]), async (req, res) => {
  const user = await users.findById(req.user.id);
  const vistos = [...new Set([...user.vistos, ...req.valid.body.vistos])];
  await users.update(user.id, { vistos });
  res.json({ vistos });
});

router.post('/caderno/notas', requireUser, writeLimiter, validate([oneOf('pontoId', IDS, 'Escolhe um sítio'), text('texto', { min: 2, max: 400, message: 'A nota leva entre 2 e 400 letras' })]), async (req, res) => {
  res.status(201).json({ nota: await notas.create({ ...req.valid.body, userId: req.user.id }) });
});

router.delete('/caderno/notas/:id', requireUser, writeLimiter, validate([id()], 'params'), async (req, res) => {
  const nota = await notas.findById(req.valid.params.id);
  if (!nota || nota.userId !== req.user.id) throw new HttpError(404, 'Nota não encontrada');
  await notas.remove(nota.id);
  res.status(204).end();
});

// ── Quem guarda o lago
const guarda = [requireUser, requireRole('guarda')];
router.get('/guarda/lanternas', guarda, async (req, res) => {
  res.json({ lanternas: (await lanternas.findAll()).sort(recentes) });
});

router.patch('/guarda/lanternas/:id', guarda, writeLimiter, validate([id()], 'params'), validate([oneOf('estado', ['acesa', 'pendente'], 'Estado inválido')]), async (req, res) => {
  const l = await lanternas.update(req.valid.params.id, { estado: req.valid.body.estado });
  if (!l) throw new HttpError(404, 'Lanterna não encontrada');
  res.json({ lanterna: l });
});

router.delete('/guarda/lanternas/:id', guarda, writeLimiter, validate([id()], 'params'), async (req, res) => {
  if (!(await lanternas.remove(req.valid.params.id))) throw new HttpError(404, 'Lanterna não encontrada');
  res.status(204).end();
});

router.use(apiNotFound);
export default router;
