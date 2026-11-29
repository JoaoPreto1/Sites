import { Router } from 'express';
import { DOME_SEATS, ROOF_WEATHER, SCHOOL_PROGRAMS, SHOWS, TICKETS } from '../config/site.js';
import { requireRole, requireUser } from '../middleware/auth.js';
import { apiNotFound } from '../middleware/errors.js';
import { antiBot, bookingLimiter, writeLimiter } from '../middleware/limits.js';
import { validate } from '../middleware/validate.js';
import * as program from '../services/program.service.js';
import { addDays, isIsoDay, today } from '../utils/dates.js';
import { body, email, id, optionalText, param, query, text } from '../validation/common.js';
import authRoutes from './auth.routes.js';

const router = Router();
router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

router.use('/auth', authRoutes);

const dayQuery = [query('dia', 'Data inválida').optional().custom(isIsoDay)];
const dayOf = (req) => req.valid?.query?.dia ?? today();

// ——— Público ———

router.get('/sessoes', validate(dayQuery, 'query'), async (req, res) => {
  const date = dayOf(req);
  res.json({ date, sessions: await program.listDay(date) });
});

router.get('/sessoes/:id', validate([id()], 'params'), async (req, res) => {
  res.json({ session: await program.getSession(req.params.id) });
});

router.get('/espetaculos', (req, res) => {
  res.json({ shows: SHOWS.map(({ text, learn, ...s }) => s) });
});

router.get('/ceu', async (req, res) => {
  res.json(await program.skyTonight());
});

const schoolRules = [
  text('school', { min: 3, max: 120, message: 'Escreva o nome da escola' }),
  text('contact', { min: 2, max: 80, message: 'Escreva o nome de quem acompanha a turma' }),
  email(),
  body('phone', 'Escreva um telefone válido').isString().trim().matches(/^\+?[0-9 ]{9,18}$/),
  body('program', 'Escolha o ciclo').isIn(SCHOOL_PROGRAMS.map((p) => p.key)),
  body('students', 'Entre 5 e 130 alunos').isInt({ min: 5, max: 130 }).toInt(),
  body('date', 'Escolha um dia entre amanhã e daqui a 6 meses')
    .custom(isIsoDay)
    .custom((v) => v > today() && v <= addDays(today(), 183)),
  optionalText('notes', 600, 'Escreva no máximo 600 caracteres'),
];

router.post('/escolas', writeLimiter, antiBot, validate(schoolRules), async (req, res) => {
  await program.createSchoolRequest(req.valid.body);
  res.status(201).json({ message: 'Pedido recebido. Respondemos por email em dois dias úteis.' });
});

// ——— Visitante ———

const reservationRules = [
  body('sessionId', 'Escolha uma sessão').isString().isLength({ min: 3, max: 60 }),
  body('seats', 'Lugares inválidos').optional().isArray({ max: 10 }),
  body('seats.*', 'Lugar inválido').isString().isIn(DOME_SEATS),
  ...TICKETS.map((t) => body(`tickets.${t.key}`, 'Número de bilhetes inválido').optional().isInt({ min: 0, max: 10 }).toInt()),
];

router.post('/reservas', requireUser, requireRole('visitante'), bookingLimiter, validate(reservationRules), async (req, res) => {
  const { sessionId, seats = [], tickets = {} } = req.valid.body;
  res.status(201).json({ reservation: await program.createReservation(req.user, { sessionId, seats, tickets }) });
});

router.get('/reservas/minhas', requireUser, requireRole('visitante'), async (req, res) => {
  res.json({ reservations: await program.myReservations(req.user.id) });
});

router.post('/reservas/:id/cancelar', requireUser, requireRole('visitante'), writeLimiter, validate([id()], 'params'), async (req, res) => {
  res.json({ reservation: await program.cancelReservation(req.user, req.params.id) });
});

// ——— Equipa ———

const staff = Router();
staff.use(requireUser, requireRole('equipa'));

staff.get('/dia', validate(dayQuery, 'query'), async (req, res) => {
  const date = dayOf(req);
  res.json({ date, sessions: await program.staffDay(date), roof: await program.roofWeather() });
});

staff.get('/programa', validate(dayQuery, 'query'), async (req, res) => {
  const from = dayOf(req);
  res.json({ from, sessions: await program.listRange(from, 14) });
});

const sessionRules = [
  body('show', 'Escolha um espetáculo').isIn(SHOWS.map((s) => s.slug)),
  body('date', 'Escolha uma data válida').custom(isIsoDay).custom((v) => v >= today() && v <= addDays(today(), 120)),
  body('time', 'Escolha uma hora entre as 09:00 e as 23:30').matches(/^([01]\d|2[0-3]):[0-5]\d$/).custom((v) => v >= '09:00' && v <= '23:30'),
];
staff.post('/sessoes', writeLimiter, validate(sessionRules), async (req, res) => {
  res.status(201).json({ session: await program.createSession(req.valid.body) });
});

staff.post('/sessoes/:id/cancelar', writeLimiter, validate([param('id').isString().isLength({ max: 80 }), text('reason', { min: 3, max: 140, message: 'Escreva o motivo (3 a 140 caracteres)' })]), async (req, res) => {
  res.json(await program.cancelSession(req.params.id, req.valid.body.reason));
});

staff.post('/entrada', writeLimiter, validate([body('code', 'Escreva o código do bilhete').isString().trim().matches(/^(ZN-?)?[A-Za-z0-9]{4}$/)]), async (req, res) => {
  res.json({ ticket: await program.checkIn(req.valid.body.code) });
});

staff.get('/escolas', async (req, res) => {
  res.json({ requests: await program.listSchoolRequests() });
});

staff.patch('/escolas/:id', writeLimiter, validate([param('id').isString().isLength({ max: 80 }), body('status', 'Estado inválido').isIn(['aprovado', 'recusado', 'pendente']), optionalText('staffNote', 300)]), async (req, res) => {
  res.json({ request: await program.updateSchoolRequest(req.params.id, req.valid.body) });
});

staff.put('/ceu', writeLimiter, validate([body('state', 'Escolha o estado do céu').isIn(Object.keys(ROOF_WEATHER)), optionalText('note', 200)]), async (req, res) => {
  res.json({ roof: await program.setRoofWeather(req.valid.body) });
});

router.use('/equipa', staff);
router.use(apiNotFound);

export default router;
