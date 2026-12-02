import { Router } from 'express';
import { APPOINTMENTS, FABRICS, GARMENTS, MEASURES, OPTIONS, STAGES, TAILORS } from '../config/site.js';
import { requireRole, requireUser } from '../middleware/auth.js';
import { apiNotFound } from '../middleware/errors.js';
import { bookingLimiter, writeLimiter } from '../middleware/limits.js';
import { validate } from '../middleware/validate.js';
import * as at from '../services/atelier.service.js';
import { users } from '../repositories/index.js';
import { isIsoDay } from '../utils/dates.js';
import { body, id, optionalText, param, query } from '../validation/common.js';
import authRoutes from './auth.routes.js';

const router = Router();
router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});
router.use('/auth', authRoutes);

const optionRules = Object.entries(OPTIONS).map(([k, o]) => body(`options.${k}`, `${o.label} inválido`).optional().isIn(Object.keys(o.values)));
const pieceRules = [
  body('garment', 'Escolha uma peça').isIn(GARMENTS.map((g) => g.slug)),
  body('fabric', 'Escolha um tecido').isIn(FABRICS.map((f) => f.slug)),
  body('options', 'Opções inválidas').optional().isObject(),
  ...optionRules,
];

// ——— Público ———

router.get('/tecidos', async (req, res) => res.json({ fabrics: await at.fabricsWithStock() }));

router.post('/orcamento', validate(pieceRules), (req, res) => res.json({ quote: at.quote(req.valid.body) }));

router.get('/horas', validate([query('data', 'Data inválida').custom(isIsoDay), query('tipo', 'Tipo inválido').isIn(Object.keys(APPOINTMENTS))], 'query'), async (req, res) => {
  res.json({ date: req.valid.query.data, slots: await at.slots(req.valid.query.data, req.valid.query.tipo), tailors: TAILORS.map(({ id: tid, name }) => ({ id: tid, name })) });
});

// ——— Cliente ———

// Só para clientes com sessão
const cli = [requireUser, requireRole('cliente')];

router.post('/encomendas', ...cli, bookingLimiter, validate([...pieceRules, optionalText('notes', 300)]), async (req, res) => {
  res.status(201).json({ order: await at.createOrder(req.user, req.valid.body) });
});

router.get('/encomendas', ...cli, async (req, res) => res.json({ orders: await at.myOrders(req.user.id) }));

const bookingRules = [
  body('type', 'Escolha o tipo de marcação').isIn(Object.keys(APPOINTMENTS)),
  body('date', 'Escolha o dia').custom(isIsoDay),
  body('time', 'Escolha a hora').isString().matches(/^\d{2}:\d{2}$/),
  body('tailorId').optional({ values: 'falsy' }).isIn(TAILORS.map((t) => t.id)),
  body('orderId').optional({ values: 'falsy' }).isString().isLength({ max: 80 }),
  optionalText('note', 240),
];

router.post('/marcacoes', ...cli, bookingLimiter, validate(bookingRules), async (req, res) => {
  res.status(201).json({ appointment: await at.book(req.user, req.valid.body) });
});

router.get('/marcacoes', ...cli, async (req, res) => res.json({ appointments: await at.myAppointments(req.user.id) }));

router.post('/marcacoes/:id/desmarcar', ...cli, writeLimiter, validate([id()], 'params'), async (req, res) => {
  res.json({ appointment: await at.cancelAppointment(req.user, req.params.id) });
});

const measureRules = MEASURES.map(([key, label, min, max]) => body(key, `${label}: entre ${min} e ${max} cm`).optional({ values: 'null' }).isFloat({ min, max }).toFloat());
router.get('/medidas', ...cli, async (req, res) => res.json({ measures: (await users.findById(req.user.id)).measures, fields: MEASURES }));
router.put('/medidas', ...cli, writeLimiter, validate(measureRules), async (req, res) => res.json({ measures: await at.saveMeasures(req.user.id, req.valid.body) }));


// ——— Atelier ———

const staff = Router();
staff.use(requireUser, requireRole('atelier'));

staff.get('/resumo', validate([query('data').optional().custom(isIsoDay)], 'query'), async (req, res) => res.json(await at.overview(req.valid.query.data)));

staff.patch('/encomendas/:id/fase', writeLimiter, validate([param('id').isString().isLength({ max: 80 }), body('stage', 'Fase inválida').isInt({ min: 0, max: STAGES.length - 1 }).toInt()]), async (req, res) => {
  res.json({ order: await at.setStage(req.params.id, req.valid.body.stage) });
});

staff.patch('/encomendas/:id/pagamento', writeLimiter, validate([param('id').isString().isLength({ max: 80 }), body('paid', 'Pagamento inválido').isIn(['nada', 'sinal', 'total'])]), async (req, res) => {
  res.json({ order: await at.setPaid(req.params.id, req.valid.body.paid) });
});

staff.patch('/tecidos/:slug', writeLimiter, validate([param('slug').isIn(FABRICS.map((f) => f.slug)), body('metres', 'Entre 0 e 500 metros').isFloat({ min: 0, max: 500 }).toFloat()]), async (req, res) => {
  res.json({ stock: await at.setStock(req.params.slug, req.valid.body.metres) });
});

staff.post('/marcacoes/:id/desmarcar', writeLimiter, validate([id()], 'params'), async (req, res) => {
  res.json({ appointment: await at.cancelAppointment(req.user, req.params.id, { force: true }) });
});

router.use('/atelier', staff);
router.use(apiNotFound);

export default router;
