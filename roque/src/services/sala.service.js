import { randomBytes } from 'node:crypto';
import { MESAS } from '../config/site.js';
import { aulas, inscricoes, reservas } from '../repositories/index.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { hojeIso, proximasNoites } from '../utils/tempo.js';

export const NOITES = 9;

// Mesas ocupadas por noite. Nunca mostra nomes: só se a mesa está livre, ocupada ou à espera de adversário.
export async function noites() {
  const lista = await reservas.findAll((r) => r.dia >= hojeIso());
  return proximasNoites(NOITES).map((n) => ({
    ...n,
    mesas: Array.from({ length: MESAS }, (_, i) => {
      const r = lista.find((x) => x.dia === n.dia && x.mesa === i + 1);
      return { mesa: i + 1, estado: !r ? 'livre' : r.parceiro ? 'procura' : 'ocupada' };
    }),
  }));
}

export async function reservar({ dia, mesa, nome, email, parceiro = false }, userId = null) {
  if (!proximasNoites(NOITES).some((n) => n.dia === dia)) throw new HttpError(400, 'A sala não abre nesse dia', [{ field: 'dia', message: 'Escolhe uma das noites da lista' }]);
  const seus = await reservas.findOne((r) => r.dia === dia && r.email === email.toLowerCase());
  if (seus) throw new HttpError(409, `Já tens a mesa ${seus.mesa} nessa noite`);
  if (await reservas.findOne((r) => r.dia === dia && r.mesa === mesa)) throw new HttpError(409, 'Essa mesa acabou de ser ocupada. Escolhe outra.', [{ field: 'mesa', message: 'Mesa ocupada' }]);
  return reservas.create({ dia, mesa, nome, email: email.toLowerCase(), parceiro, userId, codigo: randomBytes(4).toString('hex').toUpperCase() });
}

export async function cancelarComCodigo({ codigo, email }) {
  const r = await reservas.findOne((x) => x.codigo === codigo.toUpperCase() && x.email === email.toLowerCase() && x.dia >= hojeIso());
  if (!r) throw notFound('Reserva');
  await reservas.remove(r.id);
  return r;
}

export async function cancelar(user, id) {
  const r = await reservas.findById(id);
  if (!r || (r.userId !== user.id && user.role !== 'direcao')) throw notFound('Reserva');
  await reservas.remove(id);
}

export const reservasDe = async (userId) => (await reservas.findAll((r) => r.userId === userId && r.dia >= hojeIso())).sort((a, b) => a.dia.localeCompare(b.dia));
export const todasReservas = async () => (await reservas.findAll((r) => r.dia >= hojeIso())).sort((a, b) => a.dia.localeCompare(b.dia) || a.mesa - b.mesa).map(({ codigo, ...r }) => r);

export async function listaAulas() {
  const todas = await inscricoes.findAll();
  return (await aulas.findAll()).sort((a, b) => a.dia - b.dia).map((a) => ({ ...a, livres: a.vagas - todas.filter((i) => i.aulaId === a.id).length }));
}

export async function inscreverAula(userId, aulaId, participante) {
  const a = await aulas.findById(aulaId);
  if (!a) throw notFound('Aula');
  const lista = await inscricoes.findAll((i) => i.aulaId === aulaId);
  if (lista.some((i) => i.userId === userId && i.participante.toLowerCase() === participante.toLowerCase())) throw new HttpError(409, `${participante} já está nesta aula`);
  if (lista.length >= a.vagas) throw new HttpError(409, 'Esta aula está cheia');
  return inscricoes.create({ aulaId, userId, participante });
}

export async function sairAula(user, id) {
  const i = await inscricoes.findById(id);
  if (!i || (i.userId !== user.id && user.role !== 'direcao')) throw notFound('Inscrição');
  await inscricoes.remove(id);
}

export async function aulasDe(userId) {
  const lista = await inscricoes.findAll((i) => i.userId === userId);
  return Promise.all(lista.map(async (i) => ({ id: i.id, participante: i.participante, aula: await aulas.findById(i.aulaId) })));
}

export async function aulasComGente() {
  const todas = await inscricoes.findAll();
  return (await listaAulas()).map((a) => ({ ...a, gente: todas.filter((i) => i.aulaId === a.id).map(({ id, participante }) => ({ id, participante })) }));
}
