import { ponto, turnos } from '../repositories/index.js';
import { HttpError } from '../utils/httpError.js';
import { agoraLocal, deMinutos, duracao, minutos, somarDias } from '../utils/tempo.js';

const ANTES = 60; // pode marcar a entrada até uma hora antes do turno

// O turno a que a marcação de agora pertence: o que está a decorrer ou o próximo dentro de uma hora
async function turnoDeAgora(user, agora) {
  const a = minutos(agora);
  const meus = await turnos.findAll((t) => t.pessoaId === user.id && t.publicado && t.inicio >= somarDias(agora, -1) && t.inicio <= `${somarDias(agora, 1)}T23:59`);
  return meus.find((t) => minutos(t.inicio) - ANTES <= a && a < minutos(t.fim)) ?? null;
}

export async function estado(user) {
  const agora = agoraLocal();
  const aberta = await ponto.findOne((p) => p.pessoaId === user.id && !p.saida);
  const turno = aberta ? await turnos.findById(aberta.turnoId) : await turnoDeAgora(user, agora);
  const proximo = (await turnos.findAll((t) => t.pessoaId === user.id && t.publicado && t.inicio > agora)).sort((x, y) => x.inicio.localeCompare(y.inicio))[0] ?? null;
  const recentes = (await ponto.findAll((p) => p.pessoaId === user.id && p.saida)).sort((x, y) => y.entrada.localeCompare(x.entrada)).slice(0, 6);
  return {
    agora,
    aberta: aberta ? { id: aberta.id, entrada: aberta.entrada } : null,
    turno: turno ? { id: turno.id, inicio: turno.inicio, fim: turno.fim, equipa: turno.equipa } : null,
    proximo: proximo ? { inicio: proximo.inicio, fim: proximo.fim, equipa: proximo.equipa } : null,
    recentes: recentes.map((p) => ({ entrada: p.entrada, saida: p.saida, minutos: duracao(p.entrada, p.saida) })),
  };
}

export async function entrada(user) {
  const agora = agoraLocal();
  if (await ponto.findOne((p) => p.pessoaId === user.id && !p.saida)) throw new HttpError(409, 'Já tem uma entrada marcada. Marque a saída primeiro.');
  const turno = await turnoDeAgora(user, agora);
  if (!turno) throw new HttpError(409, 'Não tem nenhum turno a começar na próxima hora');
  if (await ponto.findOne((p) => p.turnoId === turno.id)) throw new HttpError(409, 'Já marcou este turno');
  const p = await ponto.create({ restauranteId: user.restauranteId, pessoaId: user.id, turnoId: turno.id, entrada: agora, saida: null });
  return { id: p.id, entrada: p.entrada };
}

export async function saida(user) {
  const aberta = await ponto.findOne((p) => p.pessoaId === user.id && !p.saida);
  if (!aberta) throw new HttpError(409, 'Não tem nenhuma entrada por fechar');
  let agora = agoraLocal();
  // Uma marcação esquecida aberta fecha no máximo 16 horas depois da entrada
  if (duracao(aberta.entrada, agora) > 16 * 60) agora = deMinutos(minutos(aberta.entrada) + 16 * 60);
  const p = await ponto.update(aberta.id, { saida: agora });
  return { entrada: p.entrada, saida: p.saida, minutos: duracao(p.entrada, p.saida) };
}
