import { Router } from 'express';
import { SALAS } from '../data/salas.js';
import { requireRole, requireUser } from '../middleware/auth.js';
import { antiBot, apiLimiter, messageLimiter, writeLimiter } from '../middleware/limits.js';
import { apiNotFound } from '../middleware/errors.js';
import { validate } from '../middleware/validate.js';
import { mensagens, paredes } from '../repositories/index.js';
import { HttpError } from '../utils/httpError.js';
import { body, id, oneOf, text } from '../validation/common.js';
import authRoutes from './auth.routes.js';

const router = Router();
router.use(apiLimiter);
router.use('/auth', authRoutes);

const lerParedes = async () => Object.fromEntries((await paredes.findAll()).map((p) => [p.id, p.obras]));
const recentes = (lista) => lista.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

router.get('/paredes', async (req, res) => {
  res.json({ paredes: await lerParedes() });
});

router.get('/livro', async (req, res) => {
  const lista = recentes(await mensagens.findAll((m) => m.estado === 'publicada')).slice(0, 24);
  res.json({ mensagens: lista.map(({ id: chave, nome, texto, createdAt }) => ({ id: chave, nome, texto, createdAt })) });
});

const livroRules = [
  text('nome', { min: 2, max: 40, message: 'Escreve o teu nome (2 a 40 letras)' }),
  text('texto', { min: 3, max: 180, message: 'A mensagem leva entre 3 e 180 letras' }),
];
router.post('/livro', messageLimiter, antiBot, validate(livroRules), async (req, res) => {
  const { nome, texto } = req.valid.body;
  await mensagens.create({ nome, texto, estado: 'pendente' });
  res.status(201).json({ ok: true });
});

// ── O atelier, só para o dono da galeria
const dono = [requireUser, requireRole('dono')];
router.get('/atelier', dono, async (req, res) => {
  res.json({ mensagens: recentes(await mensagens.findAll()), paredes: await lerParedes() });
});

const paredeRules = [
  oneOf('sala', Object.keys(SALAS), 'Essa sala não existe'),
  body('obras', 'A lista tem de ter os mesmos quadros da sala').isArray({ max: 20 }).custom((obras, { req }) => {
    const certas = SALAS[req.body.sala] ?? [];
    return obras.length === certas.length && certas.every((o) => obras.includes(o));
  }),
];
router.patch('/atelier/paredes', dono, writeLimiter, validate(paredeRules), async (req, res) => {
  const { sala, obras } = req.valid.body;
  res.json({ sala, obras: (await paredes.update(sala, { obras })).obras });
});

router.patch('/atelier/mensagens/:id', dono, writeLimiter, validate([id()], 'params'), validate([oneOf('estado', ['pendente', 'publicada'], 'Estado inválido')]), async (req, res) => {
  const m = await mensagens.update(req.valid.params.id, { estado: req.valid.body.estado });
  if (!m) throw new HttpError(404, 'Mensagem não encontrada');
  res.json({ mensagem: m });
});

router.delete('/atelier/mensagens/:id', dono, writeLimiter, validate([id()], 'params'), async (req, res) => {
  if (!(await mensagens.remove(req.valid.params.id))) throw new HttpError(404, 'Mensagem não encontrada');
  res.status(204).end();
});

router.use(apiNotFound);
export default router;
