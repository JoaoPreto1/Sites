import { Router } from 'express';
import { MESAS } from '../config/site.js';
import { requireRole, requireUser } from '../middleware/auth.js';
import { apiNotFound } from '../middleware/errors.js';
import { antiBot, apiLimiter, writeLimiter } from '../middleware/limits.js';
import { validate } from '../middleware/validate.js';
import { torneios, users } from '../repositories/index.js';
import * as partidas from '../services/partidas.service.js';
import * as sala from '../services/sala.service.js';
import * as torneio from '../services/torneio.service.js';
import { body, email, flag, id, oneOf, optionalText, text } from '../validation/common.js';
import authRoutes from './auth.routes.js';

const mesaRules = [
  body('dia', 'Escolhe uma noite').isISO8601({ strict: true }).isLength({ min: 10, max: 10 }),
  body('mesa', 'Escolhe uma mesa').isInt({ min: 1, max: MESAS }).toInt(),
  text('nome', { min: 2, max: 80, message: 'Escreve o teu nome (2 a 80 caracteres)' }),
  email(),
  flag('parceiro'),
];
const partidaRules = [
  text('titulo', { min: 3, max: 80, message: 'Dá um título à partida (3 a 80 caracteres)' }),
  text('brancas', { min: 2, max: 80, message: 'Escreve quem jogou de brancas' }),
  text('pretas', { min: 2, max: 80, message: 'Escreve quem jogou de pretas' }),
  oneOf('resultado', torneio.RESULTADOS, 'Escolhe o resultado'),
  text('lances', { min: 4, max: 6000, message: 'Escreve os lances da partida' }),
  optionalText('resumo', 300),
];

const router = Router();
router.use(apiLimiter);
router.use('/auth', authRoutes);
router.use((req, res, next) => (req.method === 'GET' ? next() : writeLimiter(req, res, next)));

// Público
router.get('/torneios/:id', validate([id()], 'params'), async (req, res) => res.json(await torneio.detalhe(req.params.id)));
router.get('/classificacao', async (req, res) => res.json({ jogadores: await torneio.ranking() }));
router.get('/partidas', async (req, res) => res.json({ partidas: (await partidas.publicadas()).map(({ autorId, ...p }) => p) }));
router.get('/aulas', async (req, res) => res.json({ aulas: await sala.listaAulas() }));
router.get('/mesas', async (req, res) => res.json({ noites: await sala.noites() }));
router.post('/mesas', antiBot, validate(mesaRules), async (req, res) => {
  const { dia, mesa, codigo } = await sala.reservar(req.valid.body);
  res.status(201).json({ dia, mesa, codigo });
});
router.post('/mesas/cancelar', validate([text('codigo', { min: 4, max: 12, message: 'Escreve o código da reserva' }), email()]), async (req, res) => {
  const { dia, mesa } = await sala.cancelarComCodigo(req.valid.body);
  res.json({ dia, mesa });
});

// Com conta
router.use(requireUser);
const socio = requireRole('socio');
const direcao = requireRole('direcao');

router.get('/eu', socio, async (req, res) => {
  const [perfil, reservas, aulas, minhas, lista] = await Promise.all([
    torneio.jogador(req.user.id), sala.reservasDe(req.user.id), sala.aulasDe(req.user.id), partidas.minhas(req.user.id), torneios.findAll((t) => t.estado === 'inscricoes'),
  ]);
  res.json({
    perfil, reservas, aulas,
    partidas: minhas.map(({ id: pid, titulo, resultado, publicada, lances }) => ({ id: pid, titulo, resultado, publicada, lances: lances.length })),
    inscricoes: lista.map((t) => ({ id: t.id, nome: t.nome, rondas: t.rondas, ritmo: t.ritmo, total: t.inscritos.length, inscrito: t.inscritos.includes(req.user.id) })),
  });
});
router.post('/eu/mesas', socio, validate([mesaRules[0], mesaRules[1], flag('parceiro')]), async (req, res) => {
  const u = await users.findById(req.user.id);
  const { dia, mesa, codigo } = await sala.reservar({ ...req.valid.body, nome: u.name, email: u.email }, u.id);
  res.status(201).json({ dia, mesa, codigo });
});
router.delete('/mesas/:id', validate([id()], 'params'), async (req, res) => {
  await sala.cancelar(req.user, req.params.id);
  res.status(204).end();
});
router.post('/jogos/:id/resultado', validate([id()], 'params'), validate([oneOf('resultado', torneio.RESULTADOS, 'Escolhe o resultado')]), async (req, res) => {
  res.json(await torneio.resultado(req.user, req.params.id, req.valid.body.resultado));
});
router.post('/torneios/:id/inscricao', socio, validate([id()], 'params'), async (req, res) => res.json(await torneio.inscrever(req.user.id, req.params.id)));
router.post('/partidas', socio, validate(partidaRules), async (req, res) => {
  const p = await partidas.guardar(req.user.id, req.valid.body);
  res.status(201).json({ id: p.id, lances: p.lances.length });
});
router.delete('/partidas/:id', validate([id()], 'params'), async (req, res) => {
  await partidas.apagar(req.user, req.params.id);
  res.status(204).end();
});
router.post('/aulas/:id/inscricao', socio, validate([id()], 'params'), validate([text('participante', { min: 2, max: 80, message: 'Escreve o nome de quem vem à aula' })]), async (req, res) => {
  const i = await sala.inscreverAula(req.user.id, req.params.id, req.valid.body.participante);
  res.status(201).json({ id: i.id });
});
router.delete('/inscricoes/:id', validate([id()], 'params'), async (req, res) => {
  await sala.sairAula(req.user, req.params.id);
  res.status(204).end();
});

// Direção
router.get('/direcao', direcao, async (req, res) => {
  const [lista, reservas, aulas, espera] = await Promise.all([torneios.findAll(), sala.todasReservas(), sala.aulasComGente(), partidas.porPublicar()]);
  res.json({ torneios: await Promise.all(lista.map((t) => torneio.detalhe(t.id))), reservas, aulas, partidas: espera });
});
router.post('/torneios/:id/comecar', direcao, validate([id()], 'params'), async (req, res) => {
  const t = await torneio.comecar(req.params.id);
  res.json({ ronda: t.ronda, dia: t.datas.at(-1) });
});
router.post('/partidas/:id/publicar', direcao, validate([id()], 'params'), async (req, res) => {
  await partidas.publicar(req.params.id);
  res.json({ publicada: true });
});

router.use(apiNotFound);
export default router;
