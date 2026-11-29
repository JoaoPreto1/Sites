import { Router } from 'express';
import { REGRAS, CATEGORIAS, TIPOS } from '../config/site.js';
import { FOTOS } from '../config/fotos.js';
import { requireRole, requireUser } from '../middleware/auth.js';
import { apiNotFound } from '../middleware/errors.js';
import { buyLimiter, voteLimiter, votante, writeLimiter } from '../middleware/limits.js';
import { validate } from '../middleware/validate.js';
import { users } from '../repositories/index.js';
import * as auth from '../services/auth.service.js';
import * as duelos from '../services/duelos.service.js';
import { body, id, oneOf, param, query, text, optionalText } from '../validation/common.js';
import authRoutes from './auth.routes.js';

const router = Router();
router.use('/auth', authRoutes);

const slugParam = param('slug', 'Duelo inválido').isSlug().isLength({ max: 60 });
const lado = oneOf('lado', ['a', 'b'], 'Escolha um dos lados');

// ---------- Público ----------

router.get('/regras', (req, res) => res.json({ regras: REGRAS, categorias: CATEGORIAS }));

router.get(
  '/duelos',
  validate([query('estado').optional().isIn(['aberto', 'fechado', 'agendado']), query('categoria').optional().isIn(CATEGORIAS.map((c) => c.slug))], 'query'),
  async (req, res) => {
    res.json({ duelos: await duelos.listar(req.valid.query) });
  },
);

router.get('/hora-dupla', async (req, res) => res.json({ horaDupla: await duelos.horaDupla() }));

// O browser pergunta isto de poucos em poucos segundos para os tubos encherem em direto
router.get('/duelos/:slug', votante, validate([slugParam], 'params'), async (req, res) => {
  const d = await duelos.porSlug(req.valid.params.slug);
  res.set('Cache-Control', 'no-store');
  res.json({ duelo: duelos.resumo(d), meuVoto: await duelos.votoDe(d.id, req.votante), horaDupla: await duelos.horaDupla() });
});

router.post('/duelos/:slug/votos', voteLimiter, votante, validate([slugParam], 'params'), validate([lado]), async (req, res) => {
  const duelo = await duelos.votarGratis(req.valid.params.slug, req.valid.body.lado, req.votante);
  res.status(201).json({ duelo, meuVoto: req.valid.body.lado });
});

// ---------- Cliente ----------

const compraRules = [
  body('slug', 'Duelo inválido').isSlug().isLength({ max: 60 }),
  lado,
  body('qtd', `Escolha entre 1 e ${REGRAS.maxPorCompra} super-votos`).isInt({ min: 1, max: REGRAS.maxPorCompra }).toInt(),
  oneOf('metodo', ['mbway', 'cartao'], 'Escolha como pagar'),
  body('telefone', 'Escreva o número do MB WAY (9 algarismos, começa por 9)')
    .if(body('metodo').equals('mbway'))
    .isString()
    .customSanitizer((v) => String(v).replace(/[\s+]/g, '').replace(/^351/, ''))
    .matches(/^9[1236]\d{7}$/),
  body('maior18', 'Confirme que tem 18 anos ou mais').isBoolean().toBoolean().equals('true'),
  body('semPremio', 'Confirme que percebeu que o super-voto não dá prémio').isBoolean().toBoolean().equals('true'),
];

router.post('/super-votos', requireUser, requireRole('cliente'), buyLimiter, validate(compraRules), async (req, res) => {
  res.status(201).json(await duelos.comprarSuperVotos(req.user.id, req.valid.body));
});

router.get('/conta/resumo', requireUser, requireRole('cliente'), async (req, res) => {
  const user = await users.findById(req.user.id);
  res.json({ user: auth.publicUser(user), limites: await duelos.limites(user), compras: await duelos.comprasDe(req.user.id), regras: REGRAS });
});

router.get('/conta/limites', requireUser, requireRole('cliente'), async (req, res) => {
  res.json({ limites: await duelos.limites(await users.findById(req.user.id)), horaDupla: await duelos.horaDupla() });
});

router.patch(
  '/conta/limite',
  requireUser,
  requireRole('cliente'),
  writeLimiter,
  validate([body('limiteDiario', 'Escolha um dos limites').isIn(REGRAS.limitesDiarios.map(String)).toInt()]),
  async (req, res) => {
    const atual = await users.findById(req.user.id);
    // Baixar o limite vale logo; subir só se a conta não estiver em pausa
    if (atual.pausaAte && Date.parse(atual.pausaAte) > Date.now() && req.valid.body.limiteDiario > atual.limiteDiario) {
      return res.status(409).json({ error: 'Durante a pausa não pode subir o limite' });
    }
    const user = await duelos.mudarLimite(req.user.id, req.valid.body.limiteDiario);
    res.json({ limites: await duelos.limites(user), message: `Limite diário: ${req.valid.body.limiteDiario} €` });
  },
);

router.post('/conta/pausa', requireUser, requireRole('cliente'), writeLimiter, validate([body('confirmo', 'Confirme a pausa').isBoolean().toBoolean().equals('true')]), async (req, res) => {
  const user = await duelos.pausar(req.user.id);
  res.json({ limites: await duelos.limites(user), message: `Conta em pausa durante ${REGRAS.diasPausa} dias` });
});

// ---------- Equipa ----------

const equipa = [requireUser, requireRole('equipa')];

router.get('/equipa/painel', ...equipa, async (req, res) => res.json(await duelos.painel()));

const dueloRules = [
  body('slug', 'Endereço só com letras minúsculas, números e hífenes').isString().trim().toLowerCase().matches(/^[a-z0-9]+(-[a-z0-9]+)*$/).isLength({ min: 3, max: 60 }),
  oneOf('categoria', CATEGORIAS.map((c) => c.slug), 'Escolha uma categoria'),
  oneOf('tipo', Object.keys(TIPOS), 'Escolha diário ou semanal'),
  text('pergunta', { min: 5, max: 90, message: 'A pergunta precisa de 5 a 90 caracteres' }),
  body('inicio', 'Escolha quando começa').isISO8601().custom((v) => Date.parse(v) > Date.now() - 3600000 && Date.parse(v) < Date.now() + 365 * 86400000).withMessage('O início tem de ser a partir de agora e até daqui a um ano'),
  text('aNome', { min: 2, max: 40, message: 'Nome do lado A: 2 a 40 caracteres' }),
  optionalText('aSub', 40),
  oneOf('aFoto', Object.keys(FOTOS), 'Escolha a fotografia do lado A'),
  text('bNome', { min: 2, max: 40, message: 'Nome do lado B: 2 a 40 caracteres' }),
  optionalText('bSub', 40),
  oneOf('bFoto', Object.keys(FOTOS), 'Escolha a fotografia do lado B'),
];

router.post('/equipa/duelos', ...equipa, writeLimiter, validate(dueloRules), async (req, res) => {
  res.status(201).json({ duelo: await duelos.criarDuelo(req.valid.body) });
});

router.post('/equipa/duelos/:id/encerrar', ...equipa, writeLimiter, validate([id()], 'params'), async (req, res) => {
  res.json({ duelo: await duelos.encerrar(req.valid.params.id) });
});

const eventoRules = [
  body('inicio', 'Escolha quando começa').isISO8601(),
  body('horas', 'Entre 1 e 6 horas').isInt({ min: 1, max: 6 }).toInt(),
  optionalText('nota', 60),
];

router.post('/equipa/horas-duplas', ...equipa, writeLimiter, validate(eventoRules), async (req, res) => {
  res.status(201).json({ evento: await duelos.criarEvento(req.valid.body) });
});

router.delete('/equipa/horas-duplas/:id', ...equipa, writeLimiter, validate([id()], 'params'), async (req, res) => {
  await duelos.apagarEvento(req.valid.params.id);
  res.status(204).end();
});

router.use(apiNotFound);

export default router;
