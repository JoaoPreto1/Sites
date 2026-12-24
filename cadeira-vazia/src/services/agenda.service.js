import { randomUUID } from 'node:crypto';
import { clientes, espera, marcacoes, negocios, profissionais, servicos, vagas } from '../repositories/index.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { agoraLocal, deMinutos, diaSemana, diaTexto, doDia, hojeIso, minutos, quando, somarDias } from '../utils/tempo.js';
import { emFila, tentarDeNovo } from './vagas.service.js';

export async function doNegocio(repo, id, negocioId, nome) {
  const item = await repo.findById(id);
  if (!item || item.negocioId !== negocioId) throw notFound(nome);
  return item;
}

// Hoje, ou o próximo dia aberto se hoje está fechado ou quase a acabar
export function diaInicial(negocio) {
  let dia = hojeIso();
  if (doDia(agoraLocal()) > negocio.fecha - 90) dia = somarDias(dia, 1);
  while (!negocio.dias.includes(diaSemana(dia))) dia = somarDias(dia, 1);
  return dia;
}

export async function agendaDoDia(negocioId, pedido) {
  const negocio = await negocios.findById(negocioId);
  const dia = pedido ?? diaInicial(negocio);
  const noDia = (x) => x.negocioId === negocioId && x.inicio.startsWith(dia);
  const agora = agoraLocal();
  const pessoas = new Map((await clientes.findAll((c) => c.negocioId === negocioId)).map((c) => [c.id, c.nome]));
  const svs = await servicos.findAll((s) => s.negocioId === negocioId);
  const querAntes = new Set((await espera.findAll((e) => e.negocioId === negocioId && e.estado === 'ativa' && e.marcacaoId)).map((e) => e.marcacaoId));
  const marcadas = await marcacoes.findAll((m) => noDia(m) && m.estado === 'marcada');
  const abertas = await vagas.findAll((v) => noDia(v) && ['a-oferecer', 'sem-resposta'].includes(v.estado));
  return {
    dia, titulo: diaTexto(dia), agora, aberto: negocio.dias.includes(diaSemana(dia)), abre: negocio.abre, fecha: negocio.fecha,
    profissionais: (await profissionais.findAll((p) => p.negocioId === negocioId)).map((p) => ({
      id: p.id, nome: p.nome,
      blocos: [
        ...marcadas.filter((m) => m.profissionalId === p.id).map((m) => ({ tipo: 'marcacao', id: m.id, inicio: m.inicio, fim: m.fim, nome: pessoas.get(m.clienteId), servico: svs.find((s) => s.id === m.servicoId)?.nome ?? 'Serviço retirado', querAntes: querAntes.has(m.id), daVaga: Boolean(m.vagaId), passou: m.inicio <= agora })),
        ...abertas.filter((v) => v.profissionalId === p.id).map((v) => ({ tipo: 'vaga', id: v.id, inicio: v.inicio, fim: v.fim, estado: v.estado })),
      ].sort((a, b) => a.inicio.localeCompare(b.inicio)),
    })),
  };
}

const cruza = (a, inicio, fim) => a.inicio < fim && a.fim > inicio;

export const marcar = (negocioId, { profissionalId, servicoId, nome, telemovel, dia, hora }) =>
  emFila(negocioId, async () => {
    const negocio = await negocios.findById(negocioId);
    const prof = await doNegocio(profissionais, profissionalId, negocioId, 'Profissional');
    const servico = await doNegocio(servicos, servicoId, negocioId, 'Serviço');
    const inicio = `${dia}T${hora}`;
    const fim = deMinutos(minutos(inicio) + servico.duracao);
    const erro = (msg, field = 'hora') => new HttpError(409, msg, [{ field, message: msg }]);
    if (inicio <= agoraLocal()) throw erro('Escolha uma hora que ainda não passou');
    if (!negocio.dias.includes(diaSemana(dia))) throw erro('Está fechado nesse dia', 'dia');
    if (doDia(inicio) < negocio.abre || doDia(inicio) + servico.duracao > negocio.fecha) throw erro('Fica fora do horário');
    if ((await marcacoes.findAll((m) => m.profissionalId === prof.id && m.estado === 'marcada' && cruza(m, inicio, fim))).length) throw erro(`${prof.nome} já tem marcação a essa hora`);
    const abertas = await vagas.findAll((v) => v.profissionalId === prof.id && ['a-oferecer', 'sem-resposta'].includes(v.estado) && cruza(v, inicio, fim));
    if (abertas.some((v) => v.estado === 'a-oferecer')) throw erro('Essa hora está a ser oferecida a alguém da lista de espera');
    for (const v of abertas) await vagas.update(v.id, { estado: 'preenchida', ficou: nome });
    const cliente = await clientes.create({ negocioId, nome, telemovel });
    return marcacoes.create({ negocioId, profissionalId, clienteId: cliente.id, servicoId, inicio, fim, estado: 'marcada' });
  });

export async function listaEspera(negocioId) {
  const fila = (await espera.findAll((e) => e.negocioId === negocioId && e.estado === 'ativa')).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  return Promise.all(
    fila.map(async (e) => {
      const cliente = await clientes.findById(e.clienteId);
      const servico = await servicos.findById(e.servicoId);
      const m = e.marcacaoId ? await marcacoes.findById(e.marcacaoId) : null;
      return { id: e.id, nome: cliente.nome, telemovel: cliente.telemovel, servico: servico.nome, duracao: servico.duracao, periodo: e.periodo, dias: e.dias, avisoMin: e.avisoMin, tem: m?.estado === 'marcada' ? quando(m.inicio) : null, desde: e.createdAt };
    }),
  );
}

export async function entrarNaEspera(negocioId, { nome, telemovel, servicoId, periodo, dias, avisoMin }) {
  await doNegocio(servicos, servicoId, negocioId, 'Serviço');
  const repetido = await clientes.findAll((c) => c.negocioId === negocioId && c.telemovel === telemovel);
  const ids = new Set(repetido.map((c) => c.id));
  if (ids.size && (await espera.findOne((e) => ids.has(e.clienteId) && e.estado === 'ativa' && e.servicoId === servicoId))) throw new HttpError(409, 'Este número já está à espera deste serviço', [{ field: 'telemovel', message: 'Este número já está à espera deste serviço' }]);
  const cliente = await clientes.create({ negocioId, nome, telemovel });
  const novo = await espera.create({ negocioId, clienteId: cliente.id, servicoId, periodo, dias, avisoMin, marcacaoId: null, estado: 'ativa' });
  await tentarDeNovo(negocioId);
  return novo;
}

// Quem já tem hora e gostava de vir mais cedo
export async function querVirAntes(negocioId, marcacaoId) {
  const m = await doNegocio(marcacoes, marcacaoId, negocioId, 'Marcação');
  if (m.estado !== 'marcada' || m.inicio <= agoraLocal()) throw new HttpError(409, 'Esta marcação já não pode ser antecipada');
  if (await espera.findOne((e) => e.marcacaoId === m.id && e.estado === 'ativa')) throw new HttpError(409, 'Já está na lista de espera');
  const negocio = await negocios.findById(negocioId);
  const novo = await espera.create({ negocioId, clienteId: m.clienteId, servicoId: m.servicoId, periodo: 'qualquer', dias: negocio.dias, avisoMin: 60, marcacaoId: m.id, estado: 'ativa' });
  await tentarDeNovo(negocioId);
  return novo;
}

const slugDe = (nome) => nome.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'negocio';
export async function slugLivre(nome) {
  const slug = slugDe(nome);
  return (await negocios.findOne((n) => n.slug === slug)) ? `${slug}-${randomUUID().slice(0, 4)}` : slug;
}
