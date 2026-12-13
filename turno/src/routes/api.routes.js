import { Router } from 'express';
import { EQUIPAS } from '../config/site.js';
import { requireRole, requireUser } from '../middleware/auth.js';
import { apiNotFound } from '../middleware/errors.js';
import { apiLimiter, writeLimiter } from '../middleware/limits.js';
import { validate } from '../middleware/validate.js';
import { notificacoes } from '../repositories/index.js';
import * as equipa from '../services/equipa.service.js';
import * as escala from '../services/escala.service.js';
import * as horas from '../services/horas.service.js';
import * as ponto from '../services/ponto.service.js';
import * as trocas from '../services/trocas.service.js';
import { hojeIso } from '../utils/tempo.js';
import { body, email, flag, id, optionalText, query, text } from '../validation/common.js';
import authRoutes from './auth.routes.js';

const EQ = Object.keys(EQUIPAS);
const HORA = /^([01]\d|2[0-3]):[0-5]\d$/;

const diaQuery = query('semana', 'Escolha uma semana válida').optional().isISO8601({ strict: true }).isLength({ min: 10, max: 10 });
const mesQuery = query('mes', 'Escolha um mês válido (AAAA-MM)').optional().matches(/^20\d\d-(0[1-9]|1[0-2])$/);
const diaBody = (opcional) => {
  const r = body('dia', 'Escolha um dia válido');
  return (opcional ? r.optional() : r).isISO8601({ strict: true }).isLength({ min: 10, max: 10 });
};
const horaBody = (campo, opcional) => {
  const r = body(campo, 'Escreva a hora como 18:00');
  return (opcional ? r.optional() : r).isString().matches(HORA);
};
const turnoRules = (opcional) => [
  (opcional ? body('pessoaId').optional() : body('pessoaId')).isString().isLength({ min: 1, max: 80 }).withMessage('Escolha a pessoa'),
  diaBody(opcional),
  horaBody('horaInicio', opcional),
  horaBody('horaFim', opcional),
  (opcional ? body('equipa').optional() : body('equipa')).isIn(EQ).withMessage('Escolha sala, cozinha ou bar'),
];
const semanaBody = [body('semana', 'Escolha uma semana válida').isISO8601({ strict: true }).isLength({ min: 10, max: 10 })];
const pessoaRules = (opcional) => [
  ...(opcional ? [] : [text('name', { min: 2, max: 80, message: 'Escreva o nome (2 a 80 caracteres)' }), email()]),
  (opcional ? body('equipas').optional() : body('equipas')).isArray({ min: 1, max: 3 }).withMessage('Escolha pelo menos uma equipa'),
  body('equipas.*', 'Equipa desconhecida').isIn(EQ),
  (opcional ? body('horasContrato').optional() : body('horasContrato')).isInt({ min: 4, max: 48 }).withMessage('Horas de contrato entre 4 e 48 por semana').toInt(),
  (opcional ? body('custoHora').optional() : body('custoHora')).isFloat({ min: 5, max: 60 }).withMessage('Custo por hora entre 5 € e 60 €').toFloat(),
  ...(opcional ? [flag('active')] : []),
];

const router = Router();
router.use(apiLimiter);
router.use('/auth', authRoutes);
router.use(requireUser);
router.use((req, res, next) => (req.method === 'GET' ? next() : writeLimiter(req, res, next)));

const gerente = requireRole('gerente');
const funcionario = requireRole('funcionario');

// Escala (gerência)
router.get('/escala', gerente, validate([diaQuery], 'query'), async (req, res) => {
  res.json(await escala.semana(req.user.restauranteId, req.valid.query.semana ?? hojeIso()));
});
router.post('/escala/publicar', gerente, validate(semanaBody), async (req, res) => {
  res.json(await escala.publicar(req.user.restauranteId, req.valid.body.semana));
});
router.post('/escala/copiar', gerente, validate(semanaBody), async (req, res) => {
  res.json(await escala.copiarAnterior(req.user.restauranteId, req.valid.body.semana));
});
router.post('/turnos', gerente, validate(turnoRules(false)), async (req, res) => {
  res.status(201).json(await escala.criarTurno(req.user.restauranteId, req.valid.body));
});
router.patch('/turnos/:id', gerente, validate([id()], 'params'), validate(turnoRules(true)), async (req, res) => {
  res.json(await escala.editarTurno(req.user.restauranteId, req.params.id, req.valid.body));
});
router.delete('/turnos/:id', gerente, validate([id()], 'params'), async (req, res) => {
  await escala.apagarTurno(req.user.restauranteId, req.params.id);
  res.status(204).end();
});

// Horas (gerência)
router.get('/horas', gerente, validate([mesQuery], 'query'), async (req, res) => {
  res.json(await horas.mes(req.user.restauranteId, req.valid.query.mes ?? hojeIso().slice(0, 7)));
});
router.get('/horas.csv', gerente, validate([mesQuery], 'query'), async (req, res) => {
  const mes = req.valid.query.mes ?? hojeIso().slice(0, 7);
  res.set('Content-Type', 'text/csv; charset=utf-8');
  res.set('Content-Disposition', `attachment; filename="turno-horas-${mes}.csv"`);
  res.send(await horas.csv(req.user.restauranteId, mes));
});

// Equipa (gerência)
router.get('/equipa', gerente, async (req, res) => {
  res.json(await equipa.listar(req.user.restauranteId));
});
router.post('/equipa', gerente, validate(pessoaRules(false)), async (req, res) => {
  res.status(201).json(await equipa.adicionar(req.user.restauranteId, req.valid.body));
});
router.patch('/equipa/:id', gerente, validate([id()], 'params'), validate(pessoaRules(true)), async (req, res) => {
  res.json({ pessoa: await equipa.alterar(req.user.restauranteId, req.params.id, req.valid.body) });
});

// Trocas (as duas partes)
router.get('/trocas', async (req, res) => {
  res.json({ trocas: await trocas.listar(req.user) });
});
router.get('/turnos/:id/candidatos', funcionario, validate([id()], 'params'), async (req, res) => {
  res.json({ candidatos: await trocas.candidatos(req.user, req.params.id) });
});
router.post('/trocas', funcionario, validate([body('turnoId', 'Escolha o turno').isString().isLength({ min: 1, max: 80 }), body('paraId', 'Escolha o colega').isString().isLength({ min: 1, max: 80 }), optionalText('nota', 200, 'A nota tem no máximo 200 caracteres')]), async (req, res) => {
  res.status(201).json({ troca: await trocas.pedir(req.user, req.valid.body) });
});
router.post('/trocas/:id/responder', funcionario, validate([id()], 'params'), validate([body('aceitar', 'Diga se aceita').isBoolean().toBoolean()]), async (req, res) => {
  res.json({ troca: await trocas.responder(req.user, req.params.id, req.valid.body.aceitar) });
});
router.post('/trocas/:id/cancelar', funcionario, validate([id()], 'params'), async (req, res) => {
  res.json({ troca: await trocas.cancelar(req.user, req.params.id) });
});
router.post('/trocas/:id/decidir', gerente, validate([id()], 'params'), validate([body('aprovar', 'Diga se aprova').isBoolean().toBoolean()]), async (req, res) => {
  res.json({ troca: await trocas.decidir(req.user, req.params.id, req.valid.body.aprovar) });
});

// A minha semana, o ponto e os avisos (quem faz turnos)
router.get('/eu/semana', funcionario, validate([diaQuery], 'query'), async (req, res) => {
  res.json(await escala.minhaSemana(req.user, req.valid.query.semana ?? hojeIso()));
});
router.get('/ponto', funcionario, async (req, res) => {
  res.json(await ponto.estado(req.user));
});
router.post('/ponto/entrada', funcionario, async (req, res) => {
  res.status(201).json(await ponto.entrada(req.user));
});
router.post('/ponto/saida', funcionario, async (req, res) => {
  res.json(await ponto.saida(req.user));
});
router.get('/avisos', async (req, res) => {
  const lista = (await notificacoes.findAll((n) => n.pessoaId === req.user.id)).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 20);
  res.json({ avisos: lista.map(({ id: i, texto, lida, createdAt }) => ({ id: i, texto, lida, createdAt })) });
});
router.post('/avisos/lidos', async (req, res) => {
  for (const n of await notificacoes.findAll((x) => x.pessoaId === req.user.id && !x.lida)) await notificacoes.update(n.id, { lida: true });
  res.status(204).end();
});

router.use(apiNotFound);

export default router;
