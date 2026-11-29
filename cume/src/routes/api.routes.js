import { Router } from 'express';
import { CONDITIONS, EXPEDITIONS, GUIDES } from '../config/site.js';
import { requireRole, requireUser } from '../middleware/auth.js';
import { apiNotFound } from '../middleware/errors.js';
import { bookingLimiter, writeLimiter } from '../middleware/limits.js';
import { validate } from '../middleware/validate.js';
import * as exp from '../services/expedition.service.js';
import { addDays, isIsoDay, today } from '../utils/dates.js';
import { body, id, optionalText, param, query, text } from '../validation/common.js';
import authRoutes from './auth.routes.js';

export const EXPERIENCE = ['nenhuma', 'trilhos', 'glaciar', 'alta'];

const router = Router();
router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});
router.use('/auth', authRoutes);

// ——— Público ———

router.get('/expedicoes', (req, res) => {
  res.json({ expeditions: EXPEDITIONS.map(({ itinerary, includes, excludes, gear, ...e }) => e) });
});

router.get('/saidas', validate([query('expedicao').optional().isIn(EXPEDITIONS.map((e) => e.slug))], 'query'), async (req, res) => {
  res.json({ departures: await exp.listDepartures({ slug: req.valid.query.expedicao }) });
});

router.get('/saidas/:id', validate([id()], 'params'), async (req, res) => {
  res.json({ departure: await exp.getDeparture(req.params.id) });
});

// ——— Cliente ———

const bookingRules = [
  body('departureId', 'Escolhe uma saída').isString().isLength({ min: 3, max: 80 }),
  body('people', 'Entre 1 e 4 participantes por reserva').isArray({ min: 1, max: 4 }),
  body('people.*.name', 'Escreve o nome (2 a 80 caracteres)').isString().trim().isLength({ min: 2, max: 80 }),
  body('people.*.birth', 'Data de nascimento inválida').custom(isIsoDay).custom((v) => v > '1930-01-01' && v < today()),
  body('people.*.experience', 'Escolhe a experiência').isIn(EXPERIENCE),
  body('people.*.emergency', 'Contacto de emergência inválido').isString().trim().matches(/^\+?[0-9 ]{9,18}$/),
  body('rental', 'Número inválido').optional().isInt({ min: 0, max: 4 }).toInt(),
  body('singleRoom', 'Número inválido').optional().isInt({ min: 0, max: 4 }).toInt(),
];

router.post('/reservas', requireUser, requireRole('cliente'), bookingLimiter, validate(bookingRules), async (req, res) => {
  const { departureId, people, rental = 0, singleRoom = 0 } = req.valid.body;
  res.status(201).json({ booking: await exp.createBooking(req.user, { departureId, people, rental, singleRoom }) });
});

router.get('/reservas/minhas', requireUser, requireRole('cliente'), async (req, res) => {
  res.json({ bookings: await exp.myBookings(req.user.id) });
});

router.post('/reservas/:id/cancelar', requireUser, requireRole('cliente'), writeLimiter, validate([id()], 'params'), async (req, res) => {
  res.json({ booking: await exp.cancelBooking(req.user, req.params.id) });
});

const checklistRules = ['seguro', 'atestado', 'material'].map((k) => body(k, 'Valor inválido').optional().isBoolean().toBoolean());
router.patch('/reservas/:id/lista', requireUser, requireRole('cliente'), writeLimiter, validate([param('id').isString().isLength({ max: 80 }), ...checklistRules]), async (req, res) => {
  res.json({ booking: await exp.updateChecklist(req.user, req.params.id, req.valid.body) });
});

// ——— Equipa ———

const staff = Router();
staff.use(requireUser, requireRole('equipa'));

staff.get('/resumo', async (req, res) => {
  res.json(await exp.staffOverview());
});

staff.get('/saidas/:id', validate([id()], 'params'), async (req, res) => {
  res.json(await exp.staffDeparture(req.params.id));
});

staff.put('/saidas/:id/condicoes', writeLimiter, validate([param('id').isString().isLength({ max: 80 }), body('condition', 'Escolhe o estado').isIn(Object.keys(CONDITIONS)), optionalText('note', 240)]), async (req, res) => {
  res.json({ departure: await exp.setCondition(req.params.id, req.valid.body) });
});

staff.post('/saidas', writeLimiter, validate([
  body('slug', 'Escolhe uma expedição').isIn(EXPEDITIONS.map((e) => e.slug)),
  body('start', 'Escolhe uma data entre 14 dias e um ano a partir de hoje').custom(isIsoDay).custom((v) => v <= addDays(today(), 400)),
  body('guideId', 'Escolhe um guia').isIn(GUIDES.map((g) => g.id)),
]), async (req, res) => {
  res.status(201).json({ departure: await exp.createDeparture(req.valid.body) });
});

staff.post('/saidas/:id/cancelar', writeLimiter, validate([param('id').isString().isLength({ max: 80 }), text('reason', { min: 3, max: 160, message: 'Escreve o motivo (3 a 160 caracteres)' })]), async (req, res) => {
  res.json(await exp.cancelDeparture(req.params.id, req.valid.body.reason));
});

staff.patch('/reservas/:id/pagamento', writeLimiter, validate([param('id').isString().isLength({ max: 80 }), body('paid', 'Estado de pagamento inválido').isIn(['nada', 'sinal', 'total'])]), async (req, res) => {
  res.json({ booking: await exp.setPayment(req.params.id, req.valid.body.paid) });
});

router.use('/equipa', staff);
router.use(apiNotFound);

export default router;
