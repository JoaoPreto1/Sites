import { EQUIPAS } from '../config/site.js';
import { trocas, turnos, users } from '../repositories/index.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { agoraLocal } from '../utils/tempo.js';
import { avisar, equipaDe } from './escala.service.js';
import { resumoTurno, verificar } from './regras.service.js';

const ABERTA = ['pendente', 'aceite'];

// Se o turno passasse para esta pessoa, as regras continuavam a ser cumpridas?
async function cumpreSePassar(turno, pessoa) {
  const outros = await turnos.findAll((t) => t.pessoaId === pessoa.id && t.id !== turno.id);
  return verificar(turno, outros, pessoa);
}

async function turnoMeu(user, turnoId) {
  const t = await turnos.findById(turnoId);
  if (!t || t.restauranteId !== user.restauranteId || !t.publicado) throw notFound('Turno');
  if (t.pessoaId !== user.id) throw new HttpError(403, 'Só pode pedir troca dos seus turnos');
  if (t.inicio <= agoraLocal()) throw new HttpError(409, 'Este turno já começou');
  return t;
}

// Colegas a quem se pode pedir, com o motivo de quem não pode
export async function candidatos(user, turnoId) {
  const t = await turnoMeu(user, turnoId);
  const equipa = (await equipaDe(user.restauranteId)).filter((p) => p.id !== user.id);
  const lista = [];
  for (const p of equipa) {
    const { erros, avisos } = await cumpreSePassar(t, p);
    lista.push({ id: p.id, name: p.name, pode: !erros.length, motivo: erros[0] ?? avisos[0] ?? 'Cumpre o descanso e as horas' });
  }
  return lista.sort((a, b) => Number(b.pode) - Number(a.pode) || a.name.localeCompare(b.name));
}

export async function pedir(user, { turnoId, paraId, nota = '' }) {
  const t = await turnoMeu(user, turnoId);
  if (await trocas.findOne((x) => x.turnoId === t.id && ABERTA.includes(x.estado))) throw new HttpError(409, 'Já há um pedido de troca aberto para este turno');
  const para = await users.findById(paraId);
  if (!para || para.restauranteId !== user.restauranteId || para.role !== 'funcionario' || !para.active || para.id === user.id) throw notFound('Pessoa');
  const { erros } = await cumpreSePassar(t, para);
  if (erros.length) throw new HttpError(422, `${para.name.split(' ')[0]} não pode ficar com este turno: ${erros[0].toLowerCase()}`, [{ field: 'paraId', message: erros[0] }]);
  const x = await trocas.create({ restauranteId: user.restauranteId, turnoId: t.id, deId: user.id, paraId: para.id, estado: 'pendente', nota });
  await avisar(para.id, `${user.name.split(' ')[0]} pediu-lhe para ficar com o turno de ${resumoTurno(t)}`);
  return x;
}

async function trocaDaCasa(user, id) {
  const x = await trocas.findById(id);
  if (!x || x.restauranteId !== user.restauranteId) throw notFound('Troca');
  return x;
}

// O colega responde primeiro
export async function responder(user, id, aceitar) {
  const x = await trocaDaCasa(user, id);
  if (x.paraId !== user.id) throw new HttpError(403, 'Este pedido não é para si');
  if (x.estado !== 'pendente') throw new HttpError(409, 'Este pedido já teve resposta');
  const t = await turnos.findById(x.turnoId);
  const nome = user.name.split(' ')[0];
  if (aceitar) {
    const { erros } = await cumpreSePassar(t, await users.findById(user.id));
    if (erros.length) throw new HttpError(422, `Já não pode ficar com este turno: ${erros[0].toLowerCase()}`);
  }
  const atualizada = await trocas.update(id, { estado: aceitar ? 'aceite' : 'recusada', respondidaEm: new Date().toISOString() });
  await avisar(x.deId, aceitar ? `${nome} aceitou a troca. Falta a gerência aprovar.` : `${nome} recusou a troca do turno de ${resumoTurno(t)}`);
  return atualizada;
}

// Depois a gerência aprova: as regras são confirmadas outra vez, porque a escala pode ter mudado
export async function decidir(user, id, aprovar) {
  const x = await trocaDaCasa(user, id);
  if (x.estado !== 'aceite') throw new HttpError(409, x.estado === 'pendente' ? 'O colega ainda não aceitou esta troca' : 'Esta troca já foi decidida');
  const t = await turnos.findById(x.turnoId);
  if (aprovar) {
    if (t.inicio <= agoraLocal()) throw new HttpError(409, 'O turno já começou');
    const { erros } = await cumpreSePassar(t, await users.findById(x.paraId));
    if (erros.length) throw new HttpError(422, `A troca já não cumpre as regras: ${erros[0].toLowerCase()}`);
    await turnos.update(t.id, { pessoaId: x.paraId });
  }
  const atualizada = await trocas.update(id, { estado: aprovar ? 'aprovada' : 'recusada', decididaEm: new Date().toISOString(), decididaPor: user.id });
  const texto = aprovar ? `Troca aprovada: o turno de ${resumoTurno(t)} passa para` : `A gerência recusou a troca do turno de ${resumoTurno(t)}`;
  const para = await users.findById(x.paraId);
  await avisar(x.deId, aprovar ? `${texto} ${para.name.split(' ')[0]}` : texto);
  await avisar(x.paraId, aprovar ? `Troca aprovada: fica com o turno de ${resumoTurno(t)}` : texto);
  return atualizada;
}

export async function cancelar(user, id) {
  const x = await trocaDaCasa(user, id);
  if (x.deId !== user.id) throw new HttpError(403, 'Só quem pediu pode cancelar');
  if (!ABERTA.includes(x.estado)) throw new HttpError(409, 'Este pedido já está fechado');
  return trocas.update(id, { estado: 'cancelada', motivo: 'Cancelada por quem pediu' });
}

// Lista com os nomes e o turno de cada pedido
export async function listar(user) {
  const todas = await trocas.findAll((x) => x.restauranteId === user.restauranteId && (user.role === 'gerente' || x.deId === user.id || x.paraId === user.id));
  const pessoas = new Map((await users.findAll((u) => u.restauranteId === user.restauranteId)).map((u) => [u.id, u.name]));
  const lista = [];
  for (const x of todas.sort((a, b) => b.createdAt.localeCompare(a.createdAt))) {
    const t = await turnos.findById(x.turnoId);
    if (!t) continue;
    const verificacao = ABERTA.includes(x.estado) ? (await cumpreSePassar(t, await users.findById(x.paraId))) : null;
    lista.push({
      id: x.id,
      estado: x.estado,
      nota: x.nota,
      motivo: x.motivo ?? '',
      de: { id: x.deId, name: pessoas.get(x.deId) ?? '' },
      para: { id: x.paraId, name: pessoas.get(x.paraId) ?? '' },
      turno: { id: t.id, inicio: t.inicio, fim: t.fim, equipa: t.equipa, equipaNome: EQUIPAS[t.equipa].nome },
      erros: verificacao?.erros ?? [],
      avisos: verificacao?.avisos ?? [],
      createdAt: x.createdAt,
    });
  }
  return lista;
}
