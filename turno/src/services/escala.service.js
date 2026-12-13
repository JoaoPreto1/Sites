import { EQUIPAS } from '../config/site.js';
import { notificacoes, trocas, turnos, users } from '../repositories/index.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { agoraLocal, diasDaSemana, duracao, horas, inicioSemana, somarDias, turnoDeHoras } from '../utils/tempo.js';
import { verificar } from './regras.service.js';

export const equipaDe = (restauranteId) => users.findAll((u) => u.restauranteId === restauranteId && u.role === 'funcionario' && u.active);

const daSemana = (lista, segunda) => lista.filter((t) => t.inicio >= segunda && t.inicio < somarDias(segunda, 7));
const ordenar = (a, b) => a.inicio.localeCompare(b.inicio);

export const publicoTurno = (t) => ({ id: t.id, pessoaId: t.pessoaId, inicio: t.inicio, fim: t.fim, equipa: t.equipa, publicado: t.publicado });

// A semana vista pela gerência: turnos com os problemas de cada um, horas, custo e o que falta publicar
export async function semana(restauranteId, dia) {
  const segunda = inicioSemana(dia);
  const pessoas = await equipaDe(restauranteId);
  const todos = await turnos.findAll((t) => t.restauranteId === restauranteId);
  const abertas = await trocas.findAll((x) => x.restauranteId === restauranteId && ['pendente', 'aceite'].includes(x.estado));
  const porPessoa = new Map(pessoas.map((p) => [p.id, p]));
  const lista = daSemana(todos, segunda).filter((t) => porPessoa.has(t.pessoaId)).sort(ordenar);

  const custo = Object.fromEntries(Object.keys(EQUIPAS).map((k) => [k, { horas: 0, euros: 0 }]));
  const horasPessoa = Object.fromEntries(pessoas.map((p) => [p.id, 0]));

  const comRegras = lista.map((t) => {
    const p = porPessoa.get(t.pessoaId);
    const { erros, avisos } = verificar(t, todos.filter((x) => x.pessoaId === t.pessoaId && x.id !== t.id), p);
    const min = duracao(t.inicio, t.fim);
    custo[t.equipa].horas += min / 60;
    custo[t.equipa].euros += (min / 60) * p.custoHora;
    horasPessoa[t.pessoaId] += min;
    return { ...publicoTurno(t), erros, avisos, troca: abertas.some((x) => x.turnoId === t.id) };
  });

  for (const k of Object.keys(custo)) {
    custo[k].horas = Math.round(custo[k].horas * 10) / 10;
    custo[k].euros = Math.round(custo[k].euros);
  }

  return {
    segunda,
    dias: diasDaSemana(segunda),
    pessoas: pessoas.map((p) => ({ id: p.id, name: p.name, equipas: p.equipas, horasContrato: p.horasContrato, horas: horas(horasPessoa[p.id]) })),
    turnos: comRegras,
    custo,
    total: Object.values(custo).reduce((s, c) => s + c.euros, 0),
    porPublicar: comRegras.filter((t) => !t.publicado).length,
    comErros: comRegras.filter((t) => t.erros.length).length,
    trocasAbertas: abertas.length,
  };
}

async function pessoaDaCasa(restauranteId, pessoaId) {
  const p = await users.findById(pessoaId);
  if (!p || p.restauranteId !== restauranteId || p.role !== 'funcionario' || !p.active) throw notFound('Pessoa');
  return p;
}

async function turnoDaCasa(restauranteId, id) {
  const t = await turnos.findById(id);
  if (!t || t.restauranteId !== restauranteId) throw notFound('Turno');
  return t;
}

function recusarSeErros({ erros }) {
  if (erros.length) throw new HttpError(422, erros[0], erros.map((message) => ({ field: 'turno', message })));
}

const outrosDe = async (pessoaId, ignorar) => turnos.findAll((t) => t.pessoaId === pessoaId && t.id !== ignorar);

export async function criarTurno(restauranteId, { pessoaId, dia, horaInicio, horaFim, equipa }) {
  const p = await pessoaDaCasa(restauranteId, pessoaId);
  const novo = { ...turnoDeHoras(dia, horaInicio, horaFim), equipa };
  const check = verificar(novo, await outrosDe(p.id), p);
  recusarSeErros(check);
  const t = await turnos.create({ restauranteId, pessoaId: p.id, ...novo, publicado: false });
  return { turno: publicoTurno(t), avisos: check.avisos };
}

export async function editarTurno(restauranteId, id, { pessoaId, dia, horaInicio, horaFim, equipa }) {
  const atual = await turnoDaCasa(restauranteId, id);
  if (atual.fim <= agoraLocal()) throw new HttpError(409, 'Este turno já acabou e não pode ser alterado');
  const p = await pessoaDaCasa(restauranteId, pessoaId ?? atual.pessoaId);
  const novo = { ...turnoDeHoras(dia ?? atual.inicio.slice(0, 10), horaInicio ?? atual.inicio.slice(11), horaFim ?? atual.fim.slice(11)), equipa: equipa ?? atual.equipa };
  const check = verificar(novo, await outrosDe(p.id, id), p);
  recusarSeErros(check);
  // Uma alteração volta a ficar por publicar, para a equipa ser avisada
  const t = await turnos.update(id, { pessoaId: p.id, ...novo, publicado: false });
  await cancelarTrocasDe(id, 'O turno foi alterado pela gerência');
  return { turno: publicoTurno(t), avisos: check.avisos };
}

export async function apagarTurno(restauranteId, id) {
  const t = await turnoDaCasa(restauranteId, id);
  if (t.inicio <= agoraLocal()) throw new HttpError(409, 'Este turno já começou e não pode ser apagado');
  await cancelarTrocasDe(id, 'O turno foi retirado da escala');
  if (t.publicado) await avisar(t.pessoaId, `O seu turno de ${t.inicio.slice(0, 10)} foi retirado da escala`);
  await turnos.remove(id);
}

async function cancelarTrocasDe(turnoId, motivo) {
  const abertas = await trocas.findAll((x) => x.turnoId === turnoId && ['pendente', 'aceite'].includes(x.estado));
  for (const x of abertas) {
    await trocas.update(x.id, { estado: 'cancelada', motivo });
    await avisar(x.deId, `O seu pedido de troca foi cancelado: ${motivo.toLowerCase()}`);
  }
}

export const avisar = (pessoaId, texto) => notificacoes.create({ pessoaId, texto, lida: false });

export async function publicar(restauranteId, dia) {
  const segunda = inicioSemana(dia);
  const lista = daSemana(await turnos.findAll((t) => t.restauranteId === restauranteId && !t.publicado), segunda);
  if (!lista.length) throw new HttpError(409, 'Não há alterações por publicar nesta semana');
  for (const t of lista) await turnos.update(t.id, { publicado: true });
  const pessoas = new Map();
  for (const t of lista) pessoas.set(t.pessoaId, (pessoas.get(t.pessoaId) ?? 0) + 1);
  for (const [pessoaId, n] of pessoas) await avisar(pessoaId, `Escala da semana de ${segunda} publicada: ${n} ${n === 1 ? 'turno novo ou alterado' : 'turnos novos ou alterados'}`);
  return { publicados: lista.length, pessoas: pessoas.size };
}

// Copia a semana anterior para uma semana vazia, saltando o que já não cumpre as regras
export async function copiarAnterior(restauranteId, dia) {
  const segunda = inicioSemana(dia);
  const todos = await turnos.findAll((t) => t.restauranteId === restauranteId);
  if (daSemana(todos, segunda).length) throw new HttpError(409, 'Esta semana já tem turnos. Apague-os antes de copiar.');
  const pessoas = new Map((await equipaDe(restauranteId)).map((p) => [p.id, p]));
  let copiados = 0;
  let saltados = 0;
  for (const t of daSemana(todos, somarDias(segunda, -7))) {
    const p = pessoas.get(t.pessoaId);
    if (!p) continue;
    const novo = { inicio: `${somarDias(t.inicio, 7)}T${t.inicio.slice(11)}`, fim: `${somarDias(t.fim, 7)}T${t.fim.slice(11)}`, equipa: t.equipa };
    const outros = await outrosDe(p.id);
    if (verificar(novo, outros, p).erros.length) {
      saltados++;
      continue;
    }
    await turnos.create({ restauranteId, pessoaId: p.id, ...novo, publicado: false });
    copiados++;
  }
  return { copiados, saltados };
}

// A semana de quem faz turnos: só os publicados, com quem está de serviço em cada dia
export async function minhaSemana(user, dia) {
  const segunda = inicioSemana(dia);
  const todos = daSemana(await turnos.findAll((t) => t.restauranteId === user.restauranteId && t.publicado), segunda).sort(ordenar);
  const pessoas = new Map((await equipaDe(user.restauranteId)).map((p) => [p.id, p.name]));
  const minhas = await trocas.findAll((x) => (x.deId === user.id || x.paraId === user.id) && ['pendente', 'aceite'].includes(x.estado));
  const meus = todos.filter((t) => t.pessoaId === user.id);
  const total = meus.reduce((s, t) => s + duracao(t.inicio, t.fim), 0);
  return {
    segunda,
    dias: diasDaSemana(segunda).map((d) => ({
      dia: d,
      turnos: meus.filter((t) => t.inicio.startsWith(d)).map((t) => ({ ...publicoTurno(t), troca: minhas.find((x) => x.turnoId === t.id)?.estado ?? null })),
      colegas: todos.filter((t) => t.inicio.startsWith(d) && t.pessoaId !== user.id).map((t) => ({ nome: pessoas.get(t.pessoaId) ?? '', inicio: t.inicio, fim: t.fim, equipa: t.equipa })),
    })),
    horas: horas(total),
  };
}
