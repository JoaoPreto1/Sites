import bcrypt from 'bcryptjs';
import { argumentsRepo, freeVotes, messages, orders, suggestions, users } from '../repositories/index.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { estado, porSlug } from './duelos.service.js';
import { publicUser, revokeAllFor } from './auth.service.js';

// Com 5 denúncias um argumento esconde-se sozinho até a equipa o ver
const LIMITE_DENUNCIAS = 5;

// ---------- Argumentos ----------

const publicArg = (a, votante, userId) => ({
  id: a.id,
  lado: a.lado,
  autor: a.autor,
  texto: a.texto,
  apoios: a.apoios,
  createdAt: a.createdAt,
  apoiei: a.apoiantes.includes(votante),
  meu: Boolean(userId && a.userId === userId),
});

export async function argumentosDe(slug, votante, userId) {
  const duel = await porSlug(slug);
  const lista = (await argumentsRepo.findAll((a) => a.duelId === duel.id && !a.oculto)).sort((x, y) => y.apoios - x.apoios || Date.parse(y.createdAt) - Date.parse(x.createdAt));
  return { a: lista.filter((x) => x.lado === 'a').map((x) => publicArg(x, votante, userId)), b: lista.filter((x) => x.lado === 'b').map((x) => publicArg(x, votante, userId)) };
}

export async function publicarArgumento(slug, userId, { lado, texto }) {
  const duel = await porSlug(slug);
  if (estado(duel) !== 'aberto') throw new HttpError(409, 'Só se deixam argumentos em duelos abertos');
  if (await argumentsRepo.findOne((a) => a.duelId === duel.id && a.userId === userId && !a.oculto)) throw new HttpError(409, 'Já deixou um argumento neste duelo. Pode apagá-lo e escrever outro.');
  const user = await users.findById(userId);
  const a = await argumentsRepo.create({ duelId: duel.id, lado, userId, autor: user.name.split(' ')[0], texto, apoios: 0, apoiantes: [], denuncias: 0, denunciantes: [], oculto: false });
  return publicArg(a, null, userId);
}

export async function apagarArgumento(id, userId) {
  const a = await argumentsRepo.findById(id);
  if (!a || a.userId !== userId) throw notFound('Argumento');
  await argumentsRepo.remove(id);
}

export async function apoiarArgumento(id, votante) {
  const a = await argumentsRepo.findById(id);
  if (!a || a.oculto) throw notFound('Argumento');
  // Carregar outra vez tira o apoio
  const apoiantes = a.apoiantes.includes(votante) ? a.apoiantes.filter((v) => v !== votante) : [...a.apoiantes, votante];
  const novo = await argumentsRepo.update(id, { apoiantes, apoios: a.apoios + (apoiantes.length - a.apoiantes.length) });
  return { apoios: novo.apoios, apoiei: apoiantes.includes(votante) };
}

export async function denunciarArgumento(id, votante) {
  const a = await argumentsRepo.findById(id);
  if (!a || a.oculto) throw notFound('Argumento');
  if (a.denunciantes.includes(votante)) return { ok: true };
  const denuncias = a.denuncias + 1;
  await argumentsRepo.update(id, { denuncias, denunciantes: [...a.denunciantes, votante], oculto: denuncias >= LIMITE_DENUNCIAS });
  return { ok: true };
}

export async function argumentosParaEquipa() {
  const lista = await argumentsRepo.findAll();
  return lista
    .sort((x, y) => y.denuncias - x.denuncias || Date.parse(y.createdAt) - Date.parse(x.createdAt))
    .slice(0, 60)
    .map(({ apoiantes, denunciantes, ...a }) => a);
}

export async function moderarArgumento(id, oculto) {
  const a = await argumentsRepo.findById(id);
  if (!a) throw notFound('Argumento');
  const { apoiantes, denunciantes, ...resto } = await argumentsRepo.update(id, { oculto, ...(oculto ? {} : { denuncias: 0, denunciantes: [] }) });
  return resto;
}

// ---------- Sugestões de duelos ----------

const publicSug = ({ votantes, ...s }, votante) => ({ ...s, votei: votantes.includes(votante) });

export async function listarSugestoes(votante, { todas = false } = {}) {
  const lista = await suggestions.findAll((s) => todas || s.estado === 'nova');
  return lista.sort((x, y) => y.votos - x.votos).map((s) => publicSug(s, votante));
}

export async function sugerir(dados) {
  const igual = await suggestions.findOne((s) => s.estado === 'nova' && s.aNome.toLowerCase() === dados.aNome.toLowerCase() && s.bNome.toLowerCase() === dados.bNome.toLowerCase());
  if (igual) throw new HttpError(409, 'Esse duelo já foi sugerido. Dê-lhe o seu voto na lista.');
  return publicSug(await suggestions.create({ ...dados, autor: dados.autor ?? '', votos: 1, votantes: [], estado: 'nova' }), null);
}

export async function votarSugestao(id, votante) {
  const s = await suggestions.findById(id);
  if (!s || s.estado !== 'nova') throw notFound('Sugestão');
  if (s.votantes.includes(votante)) throw new HttpError(409, 'Já pediu este duelo');
  return publicSug(await suggestions.update(id, { votos: s.votos + 1, votantes: [...s.votantes, votante] }), votante);
}

export async function decidirSugestao(id, decisao) {
  const s = await suggestions.findById(id);
  if (!s) throw notFound('Sugestão');
  return publicSug(await suggestions.update(id, { estado: decisao }), null);
}

// ---------- Contacto ----------

export const enviarMensagem = (dados) => messages.create({ ...dados, lida: false });
export const listarMensagens = async () => (await messages.findAll()).sort((x, y) => Number(x.lida) - Number(y.lida) || Date.parse(y.createdAt) - Date.parse(x.createdAt));
export async function marcarLida(id, lida) {
  if (!(await messages.findById(id))) throw notFound('Mensagem');
  return messages.update(id, { lida });
}

// ---------- A conta da pessoa ----------

export async function mudarNome(userId, name) {
  return publicUser(await users.update(userId, { name }));
}

// Tudo o que guardamos sobre a pessoa, para descarregar (direito de acesso)
export async function dadosDe(userId) {
  const user = publicUser(await users.findById(userId));
  return {
    geradoEm: new Date().toISOString(),
    conta: user,
    superVotos: (await orders.findAll((o) => o.userId === userId)).map(({ telefone, ...o }) => o),
    votosGratis: (await freeVotes.findAll((v) => v.userId === userId)).map(({ votante, ...v }) => v),
    argumentos: (await argumentsRepo.findAll((a) => a.userId === userId)).map(({ apoiantes, denunciantes, ...a }) => a),
  };
}

// Apagar a conta: a pessoa sai, as faturas ficam (a lei obriga) mas sem ligação a ela
export async function apagarConta(userId, password) {
  const user = await users.findById(userId);
  if (!(await bcrypt.compare(password, user.passwordHash))) throw new HttpError(400, 'A palavra-passe não está correta', [{ field: 'password', message: 'Palavra-passe errada' }]);
  for (const o of await orders.findAll((x) => x.userId === userId)) await orders.update(o.id, { userId: null, telefone: undefined });
  for (const v of await freeVotes.findAll((x) => x.userId === userId)) await freeVotes.update(v.id, { userId: null });
  for (const a of await argumentsRepo.findAll((x) => x.userId === userId)) await argumentsRepo.remove(a.id);
  await revokeAllFor(userId);
  await users.remove(userId);
}
