import { Router } from 'express';
import { randomBytes } from 'node:crypto';
import { requireRole, requireUser } from '../middleware/auth.js';
import { apiNotFound } from '../middleware/errors.js';
import { planLimiter, syncLimiter, writeLimiter } from '../middleware/limits.js';
import { validate } from '../middleware/validate.js';
import { logs, plans, users } from '../repositories/index.js';
import authRoutes from './auth.routes.js';
import { CATALOGO, MATERIAL, PADROES } from '../data/catalogo.js';
import { CONDICAO, DOR, ESFORCO, FOCO, IDADE, LIMITACOES, MINUTOS, OBJETIVOS, SAUDE, SENSACAO } from '../config/site.js';
import { env } from '../config/env.js';
import * as P from '../services/plan.service.js';
import * as W from '../services/wger.service.js';
import { planoParaIcs, registosParaCsv } from '../services/calendar.service.js';
import { importar } from '../services/import.service.js';
import { publicUser } from '../services/auth.service.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { addDays, todayISO } from '../utils/dates.js';
import { body, param, query } from '../validation/common.js';

const router = Router();
router.use('/auth', authRoutes);

// ---------- regras ----------

const perfilRules = [
  body('peso', 'Escreve o peso em kg (30 a 250)').isFloat({ min: 30, max: 250 }).toFloat(),
  body('altura', 'Altura em cm (120 a 230)').optional({ values: 'falsy' }).isInt({ min: 120, max: 230 }).toInt(),
  body('idade', `Idade entre ${IDADE.min} e ${IDADE.max} anos`).optional({ values: 'falsy' }).isInt(IDADE).toInt(),
  body('saude', 'Respostas de saúde inválidas').optional().isArray({ max: 7 }),
  body('saude.*', 'Resposta de saúde desconhecida').isIn(Object.keys(SAUDE)),
  body('foco', 'Escolhe até 3 zonas').optional().isArray({ max: 3 }),
  body('foco.*', 'Zona desconhecida').isIn(Object.keys(FOCO)),
  body('condicao', 'Escolhe como estás de forma').isIn(Object.keys(CONDICAO)),
  body('esforco', 'Escolhe o esforço').isIn(Object.keys(ESFORCO)),
  body('objetivo', 'Escolhe um objetivo').isIn(Object.keys(OBJETIVOS)),
  body('limitacoes', 'Limitações inválidas').optional().isArray({ max: 5 }),
  body('limitacoes.*', 'Limitação desconhecida').isIn(Object.keys(LIMITACOES)),
  body('material', 'Material inválido').optional().isArray({ max: 12 }),
  body('material.*', 'Material desconhecido').isIn(Object.keys(MATERIAL)),
  body('dias', 'Escolhe entre 1 e 6 dias').isArray({ min: 1, max: 6 }),
  body('dias.*', 'Dia inválido').isInt({ min: 1, max: 7 }).toInt(),
  body('minutos', 'Escolhe quanto tempo tens').isInt().toInt().isIn(MINUTOS),
  body('semanas', 'Escolhe 4, 6 ou 8 semanas').isInt().toInt().isIn([4, 6, 8]),
  body('hora', 'Hora no formato 18:30').optional().matches(/^([01]\d|2[0-3]):[0-5]\d$/),
];
const perfil = (b) => ({ limitacoes: [], material: [], hora: '18:30', ...b, limitacoes: [...new Set(b.limitacoes ?? [])], material: [...new Set(b.material ?? [])], saude: [...new Set(b.saude ?? [])], foco: [...new Set(b.foco ?? [])] });

const idParam = (name) => param(name, 'Identificador inválido').isString().isLength({ min: 1, max: 40 });
const slugBody = body('slug', 'Escolhe um exercício').isString().isIn(CATALOGO.map((c) => c.slug));
const isoParam = param('data', 'Data inválida').isISO8601({ strict: true }).isLength({ min: 10, max: 10 });

// ---------- públicas ----------

router.get(
  '/exercicios',
  validate(
    [
      query('q').optional().isString().isLength({ max: 60 }),
      query('material').optional({ values: 'falsy' }).isIn(Object.keys(W.EQUIPMENT)),
      query('musculo').optional({ values: 'falsy' }).isString().isLength({ max: 40 }),
      query('categoria').optional({ values: 'falsy' }).isString().isLength({ max: 40 }),
      query('imagem').optional().isBoolean().toBoolean(),
      query('pagina').optional().isInt({ min: 1, max: 999 }).toInt(),
    ],
    'query',
  ),
  (req, res) => res.json(W.procurar(req.valid.query)),
);

router.get('/catalogo', (req, res) => {
  res.json({ padroes: PADROES, material: MATERIAL, exercicios: CATALOGO.map(({ slug, nome, padrao, material, nivel, unidade }) => ({ slug, nome, padrao, material, nivel, unidade })) });
});

router.get('/exercicios/plano/:slug', validate([param('slug').isString().isLength({ max: 40 })], 'params'), (req, res) => {
  const ex = W.exercicioDoPlano(req.params.slug);
  if (!ex) throw notFound('Exercício');
  res.json({ exercicio: ex });
});

// Pré-visualização: qualquer pessoa pode ver o plano antes de criar conta
router.post('/planos/gerar', planLimiter, validate(perfilRules), (req, res) => {
  const plano = P.gerarPlano(perfil(req.valid.body));
  res.json({ plano, ritmo: P.ritmo(plano), exercicios: W.exerciciosDoPlano(plano), minutos: Object.fromEntries(plano.dias.map((d) => [d.id, P.minutosDoDia(d)])) });
});

// ---------- quem treina ----------

const pessoa = [requireUser, requireRole('pessoa')];

async function planoAtivo(userId) {
  const plano = await plans.findOne((p) => p.userId === userId && p.ativo);
  if (!plano) throw new HttpError(404, 'Ainda não tens um plano. Cria um em /criar.');
  return plano;
}
const registosDe = (plano) => logs.findAll((r) => r.planId === plano.id);

function pacote(plano, registos) {
  return {
    plano,
    exercicios: W.exerciciosDoPlano(plano),
    minutos: Object.fromEntries(plano.dias.map((d) => [d.id, P.minutosDoDia(d)])),
    sessoes: P.sessoes(plano).map((s) => ({ ...s, feita: registos.some((r) => r.data === s.data) })),
    ritmo: P.ritmo(plano, registos),
    hoje: todayISO(),
    fim: P.fimDe(plano),
  };
}

router.get('/plano', pessoa, async (req, res) => {
  const plano = await planoAtivo(req.user.id);
  res.json(pacote(plano, await registosDe(plano)));
});

router.post('/planos', pessoa, planLimiter, validate(perfilRules), async (req, res) => {
  const antigos = await plans.findAll((p) => p.userId === req.user.id && p.ativo);
  await Promise.all(antigos.map((p) => plans.update(p.id, { ativo: false })));
  const plano = await plans.create({ userId: req.user.id, ativo: true, ...P.gerarPlano(perfil(req.valid.body)) });
  res.status(201).json(pacote(plano, []));
});

// Aplica uma alteração ao plano ativo e guarda
async function alterar(req, fn) {
  const plano = await planoAtivo(req.user.id);
  const resultado = fn(plano);
  const guardado = await plans.update(plano.id, { dias: plano.dias, perfil: plano.perfil, hora: plano.hora, nome: plano.nome, horario: plano.horario });
  return { ...pacote(guardado, await registosDe(guardado)), resultado };
}

router.patch(
  '/plano',
  pessoa,
  writeLimiter,
  validate([body('nome', 'Nome entre 2 e 60 caracteres').optional().isString().trim().isLength({ min: 2, max: 60 }), body('hora', 'Hora no formato 18:30').optional().matches(/^([01]\d|2[0-3]):[0-5]\d$/)]),
  async (req, res) => {
    res.json(
      await alterar(req, (p) => {
        if (req.valid.body.nome) p.nome = req.valid.body.nome;
        if (req.valid.body.hora) p.hora = req.valid.body.hora;
      }),
    );
  },
);

router.patch('/plano/material', pessoa, writeLimiter, validate([body('material').isArray({ max: 12 }), body('material.*', 'Material desconhecido').isIn(Object.keys(MATERIAL))]), async (req, res) => {
  res.json(await alterar(req, (p) => P.mudarMaterial(p, [...new Set(req.valid.body.material)])));
});

router.patch('/plano/dias/:diaId', pessoa, writeLimiter, validate([idParam('diaId')], 'params'), validate([body('diaSemana', 'Escolhe um dia da semana').isInt({ min: 1, max: 7 }).toInt()]), async (req, res) => {
  res.json(await alterar(req, (p) => P.mudarDia(p, req.params.diaId, req.valid.body.diaSemana)));
});

router.patch(
  '/plano/dias/:diaId/itens/:itemId',
  pessoa,
  writeLimiter,
  validate([idParam('diaId'), idParam('itemId')], 'params'),
  validate([
    body('series', 'Entre 1 e 8 séries').optional().isInt({ min: 1, max: 8 }).toInt(),
    body('alvo', 'Meta inválida').optional().isInt({ min: 1, max: 300 }).toInt(),
    body('descanso', 'Descanso entre 0 e 300 segundos').optional().isInt({ min: 0, max: 300 }).toInt(),
  ]),
  async (req, res) => {
    res.json(await alterar(req, (p) => P.ajustarItem(p, req.params.diaId, req.params.itemId, req.valid.body)));
  },
);

router.post('/plano/dias/:diaId/itens/:itemId/trocar', pessoa, writeLimiter, validate([idParam('diaId'), idParam('itemId')], 'params'), validate([slugBody]), async (req, res) => {
  res.json(await alterar(req, (p) => P.trocarExercicio(p, req.params.diaId, req.params.itemId, req.valid.body.slug)));
});

router.post('/plano/dias/:diaId/itens', pessoa, writeLimiter, validate([idParam('diaId')], 'params'), validate([slugBody]), async (req, res) => {
  res.status(201).json(await alterar(req, (p) => P.adicionarItem(p, req.params.diaId, req.valid.body.slug)));
});

router.delete('/plano/dias/:diaId/itens/:itemId', pessoa, writeLimiter, validate([idParam('diaId'), idParam('itemId')], 'params'), async (req, res) => {
  res.json(await alterar(req, (p) => P.removerItem(p, req.params.diaId, req.params.itemId)));
});

router.get('/plano/alternativas/:slug', pessoa, validate([param('slug').isString().isLength({ max: 40 })], 'params'), async (req, res) => {
  const plano = await planoAtivo(req.user.id);
  res.json({ alternativas: P.alternativas(plano, req.params.slug) });
});

// O treino de uma data (hoje por omissão), ou o próximo se nesse dia não houver
router.get('/treino', pessoa, validate([query('data').optional().isISO8601({ strict: true }).isLength({ min: 10, max: 10 })], 'query'), async (req, res) => {
  const plano = await planoAtivo(req.user.id);
  const data = req.valid.query.data ?? todayISO();
  const treino = P.treinoDoDia(plano, data);
  const proxima = treino ? null : P.proximaSessao(plano, data);
  const registo = await logs.findOne((r) => r.planId === plano.id && r.data === data);
  res.json({ data, treino, proxima: proxima && { ...proxima, titulo: plano.dias.find((d) => d.id === proxima.diaId)?.titulo }, registo, exercicios: W.exerciciosDoPlano(plano), plano: { id: plano.id, nome: plano.nome, semanas: plano.semanas } });
});

const registoRules = [
  body('diaId', 'Dia do plano em falta').isString().isLength({ min: 1, max: 40 }),
  body('itens', 'Lista de exercícios inválida').isArray({ min: 1, max: 15 }),
  body('itens.*.itemId').isString().isLength({ min: 1, max: 40 }),
  body('itens.*.slug', 'Exercício desconhecido').isIn(CATALOGO.map((c) => c.slug)),
  body('itens.*.unidade').isIn(['reps', 's']),
  body('itens.*.series', 'Séries inválidas').isArray({ max: 8 }),
  body('itens.*.series.*', 'Cada série entre 0 e 500').isInt({ min: 0, max: 500 }).toInt(),
  body('esforco', 'Esforço de 1 a 10').optional({ values: 'null' }).isInt({ min: 1, max: 10 }).toInt(),
  body('sensacao', 'Escolhe como correu').optional({ values: 'null' }).isIn(Object.keys(SENSACAO)),
  body('dor', 'Escolhe se houve dor').optional({ values: 'null' }).isIn(Object.keys(DOR)),
  body('notas', 'Notas até 400 caracteres').optional().isString().trim().isLength({ max: 400 }),
  body('duracao', 'Minutos entre 1 e 240').optional({ values: 'null' }).isInt({ min: 1, max: 240 }).toInt(),
];

router.put('/registos/:data', pessoa, writeLimiter, validate([isoParam], 'params'), validate(registoRules), async (req, res) => {
  const plano = await planoAtivo(req.user.id);
  const { data } = req.params;
  if (data > todayISO()) throw new HttpError(400, 'Ainda não chegou esse dia');
  const sessao = P.sessoes(plano).find((s) => s.data === data && s.diaId === req.valid.body.diaId);
  if (!sessao) throw new HttpError(400, 'Esse treino não está marcado para esse dia');
  const dados = { userId: req.user.id, planId: plano.id, data, semana: sessao.semana, ...req.valid.body, itens: req.valid.body.itens.map(({ itemId, slug, unidade, series }) => ({ itemId, slug, unidade, series: series.filter((v) => v > 0) })) };
  const existente = await logs.findOne((r) => r.planId === plano.id && r.data === data);
  const registo = existente ? await logs.update(existente.id, dados) : await logs.create(dados);
  res.status(existente ? 200 : 201).json({ registo });
});

router.delete('/registos/:data', pessoa, writeLimiter, validate([isoParam], 'params'), async (req, res) => {
  const plano = await planoAtivo(req.user.id);
  const r = await logs.findOne((x) => x.planId === plano.id && x.data === req.params.data);
  if (!r) throw notFound('Registo');
  await logs.remove(r.id);
  res.status(204).end();
});

router.get('/progresso', pessoa, async (req, res) => {
  const plano = await planoAtivo(req.user.id);
  res.json({ plano: { id: plano.id, nome: plano.nome, semanas: plano.semanas, inicio: plano.inicio, fim: P.fimDe(plano) }, ...P.progresso(plano, await registosDe(plano)) });
});

// ---------- levar para fora ----------

const nomeFicheiro = (ext) => `pulso-${todayISO()}.${ext}`;

router.get('/exportar.json', pessoa, async (req, res) => {
  const plano = await planoAtivo(req.user.id);
  const { id, userId, ...semDono } = plano;
  const registos = (await registosDe(plano)).map(({ id: _i, userId: _u, planId: _p, ...r }) => r);
  res.attachment(nomeFicheiro('json')).json({ formato: 'pulso', versao: 1, exportadoEm: new Date().toISOString(), plano: semDono, registos });
});

router.post('/importar', pessoa, writeLimiter, validate([body('formato').equals('pulso'), body('versao').isInt({ min: 1, max: 1 }), body('plano').isObject(), body('registos').isArray({ max: 500 })]), async (req, res) => {
  const { plano, registos } = importar(req.body);
  const antigos = await plans.findAll((p) => p.userId === req.user.id && p.ativo);
  await Promise.all(antigos.map((p) => plans.update(p.id, { ativo: false })));
  const novo = await plans.create({ ...plano, userId: req.user.id, ativo: true });
  for (const r of registos) await logs.create({ ...r, userId: req.user.id, planId: novo.id });
  res.status(201).json({ ...pacote(novo, await registosDe(novo)), importados: registos.length });
});

router.get('/registos.csv', pessoa, async (req, res) => {
  const plano = await planoAtivo(req.user.id);
  res.attachment(nomeFicheiro('csv')).type('text/csv; charset=utf-8').send(registosParaCsv(await registosDe(plano)));
});

router.get('/plano.ics', pessoa, async (req, res) => {
  const plano = await planoAtivo(req.user.id);
  res.attachment('pulso-treinos.ics').type('text/calendar; charset=utf-8').send(planoParaIcs(plano));
});

router.get('/calendario', pessoa, async (req, res) => {
  const u = await users.findById(req.user.id);
  res.json({ url: `${env.siteUrl}/cal/${u.calToken}.ics`, webcal: `${env.siteUrl.replace(/^https?/, 'webcal')}/cal/${u.calToken}.ics` });
});

// Link novo: o antigo deixa de funcionar (para quando foi partilhado sem querer)
router.post('/calendario/novo', pessoa, writeLimiter, async (req, res) => {
  const u = await users.update(req.user.id, { calToken: randomBytes(18).toString('base64url') });
  res.json({ url: `${env.siteUrl}/cal/${u.calToken}.ics`, webcal: `${env.siteUrl.replace(/^https?/, 'webcal')}/cal/${u.calToken}.ics` });
});

// ---------- equipa ----------

const equipa = [requireUser, requireRole('equipa')];

router.get('/equipa/resumo', equipa, async (req, res) => {
  const hoje = todayISO();
  const [todos, planos, registos] = await Promise.all([users.findAll((u) => u.role === 'pessoa'), plans.findAll((p) => p.ativo), logs.findAll()]);
  const semana = registos.filter((r) => r.data > addDays(hoje, -7));
  const usos = {};
  for (const p of planos) for (const d of p.dias) for (const it of d.blocos.principal) usos[it.slug] = (usos[it.slug] ?? 0) + 1;
  res.json({
    wger: W.status(),
    numeros: { pessoas: todos.length, planosAtivos: planos.length, treinosSemana: semana.length, treinosTotal: registos.length },
    objetivos: Object.fromEntries(Object.keys(OBJETIVOS).map((k) => [k, planos.filter((p) => p.perfil.objetivo === k).length])),
    maisUsados: Object.entries(usos)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([slug, n]) => ({ slug, nome: CATALOGO.find((c) => c.slug === slug)?.nome ?? slug, n })),
    pessoas: todos
      .map((u) => {
        const plano = planos.find((p) => p.userId === u.id);
        const meus = registos.filter((r) => r.userId === u.id).sort((a, b) => b.data.localeCompare(a.data));
        return { ...publicUser(u), plano: plano ? { nome: plano.nome, objetivo: OBJETIVOS[plano.perfil.objetivo].curto, dias: plano.dias.length } : null, treinos: meus.length, ultimo: meus[0]?.data ?? null };
      })
      .sort((a, b) => (b.ultimo ?? '').localeCompare(a.ultimo ?? '')),
  });
});

router.post('/equipa/wger/sync', equipa, syncLimiter, async (req, res) => {
  res.json({ wger: await W.sync() });
});

router.patch('/equipa/pessoas/:id', equipa, writeLimiter, validate([idParam('id')], 'params'), validate([body('active', 'Indica se a conta fica ativa').isBoolean().toBoolean()]), async (req, res) => {
  const u = await users.findById(req.params.id);
  if (!u || u.role !== 'pessoa') throw notFound('Conta');
  const atualizado = await users.update(u.id, { active: req.valid.body.active });
  res.json({ user: publicUser(atualizado) });
});

router.use(apiNotFound);

export default router;
