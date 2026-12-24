import { Router } from 'express';
import { ECRAS } from '../data/ecras.js';
import { requireRole, requireUser } from '../middleware/auth.js';
import { antiBot, apiLimiter, messageLimiter, writeLimiter } from '../middleware/limits.js';
import { apiNotFound } from '../middleware/errors.js';
import { validate } from '../middleware/validate.js';
import { bilhetes, definicoes } from '../repositories/index.js';
import { HttpError } from '../utils/httpError.js';
import { body, id, oneOf, text } from '../validation/common.js';
import authRoutes from './auth.routes.js';

const router = Router();
router.use(apiLimiter);
router.use('/auth', authRoutes);

router.get('/ecra', async (req, res) => {
  res.json({ ecra: (await definicoes.findById('mesa')).ecra });
});

const bilheteRules = [
  text('nome', { min: 2, max: 60, message: 'Escreve o teu nome (2 a 60 letras)' }),
  body('email', 'Este email não parece certo').optional({ values: 'falsy' }).isString().trim().isLength({ max: 120 }).isEmail(),
  text('texto', { min: 5, max: 600, message: 'O bilhete leva entre 5 e 600 letras' }),
];
router.post('/bilhetes', messageLimiter, antiBot, validate(bilheteRules), async (req, res) => {
  const { nome, email = '', texto } = req.valid.body;
  await bilhetes.create({ nome, email, texto, estado: 'novo' });
  res.status(201).json({ ok: true });
});

// ── A gaveta, só para o dono da mesa
const dono = [requireUser, requireRole('dono')];
router.get('/gaveta', dono, async (req, res) => {
  const lista = (await bilhetes.findAll()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  res.json({ bilhetes: lista, ecra: (await definicoes.findById('mesa')).ecra });
});

router.patch('/gaveta/ecra', dono, writeLimiter, validate([oneOf('ecra', ECRAS, 'Esse site não está na lista')]), async (req, res) => {
  res.json({ ecra: (await definicoes.update('mesa', { ecra: req.valid.body.ecra })).ecra });
});

router.patch('/gaveta/bilhetes/:id', dono, writeLimiter, validate([id()], 'params'), validate([oneOf('estado', ['novo', 'lido'], 'Estado inválido')]), async (req, res) => {
  const b = await bilhetes.update(req.valid.params.id, { estado: req.valid.body.estado });
  if (!b) throw new HttpError(404, 'Bilhete não encontrado');
  res.json({ bilhete: b });
});

router.delete('/gaveta/bilhetes/:id', dono, writeLimiter, validate([id()], 'params'), async (req, res) => {
  if (!(await bilhetes.remove(req.valid.params.id))) throw new HttpError(404, 'Bilhete não encontrado');
  res.status(204).end();
});

router.use(apiNotFound);
export default router;
