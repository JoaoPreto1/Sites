import { Router } from 'express';
import { REGRAS, CATEGORIAS, TIPOS } from '../config/site.js';
import { FOTOS } from '../config/fotos.js';
import { ASSUNTOS } from '../config/site.js';
import { optionalUser, requireRole, requireUser } from '../middleware/auth.js';
import { apiNotFound } from '../middleware/errors.js';
import { antiBot, authLimiter, buyLimiter, voteLimiter, votante, writeLimiter } from '../middleware/limits.js';
import { validate } from '../middleware/validate.js';
import { users } from '../repositories/index.js';
import * as auth from '../services/auth.service.js';
import * as comunidade from '../services/comunidade.service.js';
import * as criadores from '../services/criadores.service.js';
import * as duelos from '../services/duelos.service.js';
import { body, email, id, oneOf, param, query, text, optionalText } from '../validation/common.js';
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
router.get('/duelos/:slug', optionalUser, votante, validate([slugParam], 'params'), async (req, res) => {
  const d = await duelos.porSlug(req.valid.params.slug);
  res.set('Cache-Control', 'no-store');
  res.json({
    duelo: duelos.resumo(d),
    meuVoto: await duelos.votoDe(d.id, req.votante, req.user?.id),
    horaDupla: await duelos.horaDupla(),
    atividade: await duelos.atividadeRecente({ slug: d.slug, limite: 6 }),
  });
});

router.get('/duelos/:slug/historico', validate([slugParam], 'params'), async (req, res) => {
  res.json({ pontos: await duelos.historicoDe(await duelos.porSlug(req.valid.params.slug)) });
});

router.post('/duelos/:slug/votos', voteLimiter, optionalUser, votante, validate([slugParam], 'params'), validate([lado]), async (req, res) => {
  const duelo = await duelos.votarGratis(req.valid.params.slug, req.valid.body.lado, req.votante, req.user?.id);
  res.status(201).json({ duelo, meuVoto: req.valid.body.lado });
});

router.get('/atividade', validate([query('limite').optional().isInt({ min: 1, max: 20 }).toInt()], 'query'), async (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ atividade: await duelos.atividadeRecente({ limite: req.valid.query.limite ?? 8 }) });
});

// ---------- Argumentos de cada lado ----------

const argIdLivre = param('id', 'Argumento inválido').isString().isLength({ min: 1, max: 60 });

router.get('/duelos/:slug/argumentos', optionalUser, votante, validate([slugParam], 'params'), async (req, res) => {
  res.json(await comunidade.argumentosDe(req.valid.params.slug, req.votante, req.user?.id));
});

router.post(
  '/duelos/:slug/argumentos',
  requireUser,
  requireRole('cliente'),
  writeLimiter,
  validate([slugParam], 'params'),
  validate([lado, text('texto', { min: 10, max: 160, message: 'O argumento precisa de 10 a 160 caracteres' }).customSanitizer((v) => v.replace(/\s+/g, ' '))]),
  async (req, res) => {
    res.status(201).json({ argumento: await comunidade.publicarArgumento(req.valid.params.slug, req.user.id, req.valid.body) });
  },
);

router.delete('/argumentos/:id', requireUser, writeLimiter, validate([argIdLivre], 'params'), async (req, res) => {
  await comunidade.apagarArgumento(req.valid.params.id, req.user.id);
  res.status(204).end();
});

router.post('/argumentos/:id/apoiar', voteLimiter, votante, validate([argIdLivre], 'params'), async (req, res) => {
  res.json(await comunidade.apoiarArgumento(req.valid.params.id, req.votante));
});

router.post('/argumentos/:id/denunciar', writeLimiter, votante, validate([argIdLivre], 'params'), async (req, res) => {
  res.json(await comunidade.denunciarArgumento(req.valid.params.id, req.votante));
});

// ---------- Sugestões de duelos e contacto ----------

router.get('/sugestoes', votante, async (req, res) => res.json({ sugestoes: await comunidade.listarSugestoes(req.votante) }));

const sugestaoRules = [
  text('pergunta', { min: 5, max: 90, message: 'A pergunta precisa de 5 a 90 caracteres' }),
  text('aNome', { min: 2, max: 40, message: 'Lado A: 2 a 40 caracteres' }),
  text('bNome', { min: 2, max: 40, message: 'Lado B: 2 a 40 caracteres' }),
  oneOf('categoria', CATEGORIAS.map((c) => c.slug), 'Escolha uma categoria'),
  optionalText('autor', 40),
];

router.post('/sugestoes', writeLimiter, antiBot, validate(sugestaoRules), async (req, res) => {
  res.status(201).json({ sugestao: await comunidade.sugerir(req.valid.body) });
});

router.post('/sugestoes/:id/votos', voteLimiter, votante, validate([argIdLivre], 'params'), async (req, res) => {
  res.status(201).json({ sugestao: await comunidade.votarSugestao(req.valid.params.id, req.votante) });
});

const contactoRules = [
  text('nome', { min: 2, max: 80, message: 'Escreva o nome (2 a 80 caracteres)' }),
  email(),
  oneOf('assunto', Object.keys(ASSUNTOS), 'Escolha o assunto'),
  text('mensagem', { min: 10, max: 2000, message: 'A mensagem precisa de 10 a 2000 caracteres' }),
];

router.post('/contacto', writeLimiter, antiBot, validate(contactoRules), async (req, res) => {
  await comunidade.enviarMensagem(req.valid.body);
  res.status(201).json({ message: 'Mensagem enviada. Respondemos por email.' });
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

router.get('/conta/votos', requireUser, async (req, res) => res.json({ votos: await duelos.votosDe(req.user.id) }));

router.patch('/conta/perfil', requireUser, writeLimiter, validate([text('name', { min: 2, max: 80, message: 'Escreva o nome (2 a 80 caracteres)' })]), async (req, res) => {
  res.json({ user: await comunidade.mudarNome(req.user.id, req.valid.body.name), message: 'Nome guardado' });
});

router.get('/conta/dados', requireUser, async (req, res) => {
  res.set('Content-Disposition', 'attachment; filename="os-meus-dados-duelos.json"').json(await comunidade.dadosDe(req.user.id));
});

router.delete('/conta', requireUser, requireRole('cliente'), authLimiter, validate([body('password', 'Escreva a palavra-passe').isString().notEmpty().isLength({ max: 128 })]), async (req, res) => {
  await comunidade.apagarConta(req.user.id, req.valid.body.password);
  res.clearCookie('duelos_refresh', { path: '/api/auth' });
  res.status(204).end();
});

// ---------- Criadores ----------

const cliente = [requireUser, requireRole('cliente')];
const perfilCriadorRules = [
  text('nome', { min: 2, max: 40, message: 'O nome público precisa de 2 a 40 caracteres' }),
  optionalText('bio', 160, 'A apresentação tem no máximo 160 caracteres'),
];

router.get('/criadores/destaques', async (req, res) => res.json({ criadores: await criadores.destaques() }));

router.get('/criadores/:handle', validate([param('handle', 'Criador inválido').isString().matches(/^[a-z0-9_]{3,20}$/i)], 'params'), async (req, res) => {
  res.json(await criadores.perfilPublico(req.valid.params.handle));
});

router.get('/criador', ...cliente, async (req, res) => res.json(await criadores.painel(req.user.id)));

router.post(
  '/criador',
  ...cliente,
  writeLimiter,
  validate([
    body('handle', 'O nome de criador tem 3 a 20 letras, números ou _').isString().trim().matches(/^[a-zA-Z0-9_]{3,20}$/),
    ...perfilCriadorRules,
    body('aceito', 'Aceite as regras dos criadores').isBoolean().toBoolean().equals('true'),
  ]),
  async (req, res) => {
    res.status(201).json({ criador: await criadores.ativar(req.user.id, req.valid.body) });
  },
);

router.patch('/criador', ...cliente, writeLimiter, validate(perfilCriadorRules), async (req, res) => {
  res.json({ criador: await criadores.mudarPerfil(req.user.id, req.valid.body), message: 'Perfil de criador guardado' });
});

const dueloCriadorRules = [
  text('pergunta', { min: 5, max: 90, message: 'A pergunta precisa de 5 a 90 caracteres' }),
  oneOf('categoria', CATEGORIAS.map((c) => c.slug), 'Escolha uma categoria'),
  oneOf('tipo', Object.keys(TIPOS), 'Escolha diário ou semanal'),
  text('aNome', { min: 2, max: 40, message: 'Lado A: 2 a 40 caracteres' }),
  optionalText('aSub', 40),
  text('bNome', { min: 2, max: 40, message: 'Lado B: 2 a 40 caracteres' }),
  optionalText('bSub', 40),
  body('regras', 'Confirme que o duelo cumpre as regras').isBoolean().toBoolean().equals('true'),
];

router.post('/criador/duelos', ...cliente, writeLimiter, validate(dueloCriadorRules), async (req, res) => {
  res.status(201).json({ duelo: await criadores.criarDuelo(req.user.id, req.valid.body) });
});

router.post('/criador/certificacao', ...cliente, writeLimiter, validate([text('motivo', { min: 10, max: 300, message: 'Conte-nos em 10 a 300 caracteres porque quer ser certificado' })]), async (req, res) => {
  res.status(201).json({ pedido: await criadores.pedirCertificacao(req.user.id, req.valid.body.motivo) });
});

router.post('/criador/levantamentos', ...cliente, writeLimiter, validate([body('euros', 'Escreva um valor em euros').isFloat({ min: 0.01, max: 100000 }).toFloat()]), async (req, res) => {
  res.status(201).json({ levantamento: await criadores.pedirLevantamento(req.user.id, req.valid.body.euros) });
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
  oneOf('aFoto', ['', ...Object.keys(FOTOS)], 'Escolha a fotografia do lado A'),
  text('bNome', { min: 2, max: 40, message: 'Nome do lado B: 2 a 40 caracteres' }),
  optionalText('bSub', 40),
  oneOf('bFoto', ['', ...Object.keys(FOTOS)], 'Escolha a fotografia do lado B'),
];

router.post('/equipa/duelos', ...equipa, writeLimiter, validate(dueloRules), async (req, res) => {
  res.status(201).json({ duelo: await duelos.criarDuelo(req.valid.body) });
});

router.post('/equipa/duelos/:id/encerrar', ...equipa, writeLimiter, validate([id()], 'params'), async (req, res) => {
  res.json({ duelo: await duelos.encerrar(req.valid.params.id) });
});

const editarRules = [
  body('pergunta', 'A pergunta precisa de 5 a 90 caracteres').optional({ values: 'falsy' }).isString().trim().isLength({ min: 5, max: 90 }),
  body('fim', 'Escolha uma data de fecho válida').optional({ values: 'falsy' }).isISO8601(),
];

router.patch('/equipa/duelos/:id', ...equipa, writeLimiter, validate([id()], 'params'), validate(editarRules), async (req, res) => {
  res.json({ duelo: await duelos.editarDuelo(req.valid.params.id, req.valid.body) });
});

router.get('/equipa/criadores', ...equipa, async (req, res) => res.json({ criadores: await criadores.listarParaEquipa() }));

router.patch('/equipa/criadores/:id', ...equipa, writeLimiter, validate([id()], 'params'), validate([body('certificado', 'Diga se fica certificado').isBoolean().toBoolean()]), async (req, res) => {
  res.json({ criador: await criadores.certificar(req.valid.params.id, req.valid.body.certificado) });
});

router.get('/equipa/revisao', ...equipa, async (req, res) => res.json({ duelos: await criadores.porRever() }));

router.post('/equipa/revisao/:id', ...equipa, writeLimiter, validate([id()], 'params'), validate([oneOf('decisao', ['aprovar', 'rejeitar'], 'Escolha aprovar ou rejeitar')]), async (req, res) => {
  res.json({ duelo: await criadores.rever(req.valid.params.id, req.valid.body.decisao === 'aprovar') });
});

router.get('/equipa/levantamentos', ...equipa, async (req, res) => res.json({ levantamentos: await criadores.levantamentos() }));

router.post('/equipa/levantamentos/:id/pagar', ...equipa, writeLimiter, validate([id()], 'params'), async (req, res) => {
  res.json({ levantamento: await criadores.pagarLevantamento(req.valid.params.id) });
});

router.get('/equipa/argumentos', ...equipa, async (req, res) => res.json({ argumentos: await comunidade.argumentosParaEquipa() }));

router.patch('/equipa/argumentos/:id', ...equipa, writeLimiter, validate([id()], 'params'), validate([body('oculto', 'Diga se fica escondido').isBoolean().toBoolean()]), async (req, res) => {
  res.json({ argumento: await comunidade.moderarArgumento(req.valid.params.id, req.valid.body.oculto) });
});

router.get('/equipa/sugestoes', ...equipa, async (req, res) => res.json({ sugestoes: await comunidade.listarSugestoes(null, { todas: true }) }));

router.patch('/equipa/sugestoes/:id', ...equipa, writeLimiter, validate([id()], 'params'), validate([oneOf('estado', ['aceite', 'recusada', 'nova'], 'Escolha aceitar ou recusar')]), async (req, res) => {
  res.json({ sugestao: await comunidade.decidirSugestao(req.valid.params.id, req.valid.body.estado) });
});

router.get('/equipa/mensagens', ...equipa, async (req, res) => res.json({ mensagens: await comunidade.listarMensagens() }));

router.patch('/equipa/mensagens/:id', ...equipa, writeLimiter, validate([id()], 'params'), validate([body('lida').isBoolean().toBoolean()]), async (req, res) => {
  res.json({ mensagem: await comunidade.marcarLida(req.valid.params.id, req.valid.body.lida) });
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
