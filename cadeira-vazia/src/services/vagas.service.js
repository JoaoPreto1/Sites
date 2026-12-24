import { randomBytes } from 'node:crypto';
import { clientes, espera, marcacoes, negocios, ofertas, profissionais, servicos, vagas } from '../repositories/index.js';
import { HttpError, notFound } from '../utils/httpError.js';
import { agoraLocal, deMinutos, duracao, minutos, quando, relogio } from '../utils/tempo.js';
import { motivoParaNaoCaber } from './encaixe.service.js';

// Tudo o que mexe nas vagas de um negócio passa por aqui, um pedido de cada vez:
// duas pessoas a aceitar ao mesmo tempo nunca ficam com a mesma hora.
const filas = new Map();
export function emFila(negocioId, fn) {
  const p = (filas.get(negocioId) ?? Promise.resolve()).then(fn);
  filas.set(negocioId, p.catch(() => {}));
  return p;
}

const porOrdem = (a, b) => a.createdAt.localeCompare(b.createdAt);

export async function candidatos(vaga) {
  const agora = agoraLocal();
  const fila = (await espera.findAll((e) => e.negocioId === vaga.negocioId && e.estado === 'ativa')).sort(porOrdem);
  const feitas = await ofertas.findAll((o) => o.vagaId === vaga.id);
  const ocupados = new Set((await ofertas.findAll((o) => o.negocioId === vaga.negocioId && o.estado === 'enviada' && o.vagaId !== vaga.id)).map((o) => o.esperaId));
  return Promise.all(
    fila.map(async (pedido) => {
      const servico = await servicos.findById(pedido.servicoId);
      const cliente = await clientes.findById(pedido.clienteId);
      const outras = await marcacoes.findAll((m) => m.clienteId === pedido.clienteId && m.estado === 'marcada');
      const marcacao = outras.find((m) => m.id === pedido.marcacaoId) ?? null;
      const oferta = feitas.find((o) => o.esperaId === pedido.id);
      const motivo = oferta ? null : ocupados.has(pedido.id) ? 'Está a responder a outra hora' : motivoParaNaoCaber(vaga, pedido, { agora, servico, marcacao, outras });
      return { pedido, cliente, servico, marcacao, oferta, motivo };
    }),
  );
}

// Oferece a vaga à primeira pessoa da fila que cabe nela
async function oferecer(vagaId) {
  const vaga = await vagas.findById(vagaId);
  const faltam = minutos(vaga.inicio) - minutos(agoraLocal());
  if (faltam <= 0) return vagas.update(vaga.id, { estado: 'perdida' });
  const seguinte = (await candidatos(vaga)).find((c) => !c.oferta && !c.motivo);
  if (!seguinte) return vagas.update(vaga.id, { estado: 'sem-resposta' });

  const negocio = await negocios.findById(vaga.negocioId);
  const enviada = relogio.agora();
  const espaco = Math.min(negocio.respostaMin, faltam);
  await ofertas.create({
    token: randomBytes(18).toString('base64url'),
    negocioId: vaga.negocioId,
    vagaId: vaga.id,
    esperaId: seguinte.pedido.id,
    nome: seguinte.cliente.nome,
    estado: 'enviada',
    enviadaEm: enviada.toISOString(),
    expiraEm: new Date(enviada.getTime() + espaco * 60000).toISOString(),
  });
  return vagas.update(vaga.id, { estado: 'a-oferecer' });
}

async function abrirVaga({ negocioId, profissionalId, inicio, fim, saiu, cadeiaId = null, elo = 1 }) {
  const vaga = await vagas.create({ negocioId, profissionalId, inicio, fim, saiu, ficou: null, estado: 'aberta', cadeiaId, elo, createdAt: relogio.agora().toISOString() });
  if (!cadeiaId) await vagas.update(vaga.id, { cadeiaId: vaga.id });
  return oferecer(vaga.id);
}

// O que ficou por preencher ainda chega para o serviço mais curto da casa?
async function aproveitarResto(vaga, fimMarcacao) {
  const resto = duracao(fimMarcacao, vaga.fim);
  const curtos = await servicos.findAll((s) => s.negocioId === vaga.negocioId);
  if (resto > 0 && curtos.some((s) => s.duracao <= resto)) {
    await abrirVaga({ negocioId: vaga.negocioId, profissionalId: vaga.profissionalId, inicio: fimMarcacao, fim: vaga.fim, saiu: null, cadeiaId: vaga.cadeiaId, elo: vaga.elo + 1 });
  }
}

export const desmarcar = (negocioId, marcacaoId) =>
  emFila(negocioId, async () => {
    const m = await marcacoes.findById(marcacaoId);
    if (!m || m.negocioId !== negocioId) throw notFound('Marcação');
    if (m.estado !== 'marcada') throw new HttpError(409, 'Esta marcação já estava desmarcada');
    if (m.inicio <= agoraLocal()) throw new HttpError(409, 'Esta hora já começou, já não dá para a oferecer');
    await marcacoes.update(m.id, { estado: 'desmarcada' });
    // quem desmarca deixa de estar à espera de vir mais cedo
    for (const e of await espera.findAll((x) => x.marcacaoId === m.id && x.estado === 'ativa')) {
      await espera.update(e.id, { estado: 'retirada' });
      for (const o of await ofertas.findAll((x) => x.esperaId === e.id && x.estado === 'enviada')) {
        await ofertas.update(o.id, { estado: 'cancelada' });
        await oferecer(o.vagaId);
      }
    }
    const cliente = await clientes.findById(m.clienteId);
    return abrirVaga({ negocioId, profissionalId: m.profissionalId, inicio: m.inicio, fim: m.fim, saiu: cliente.nome });
  });

async function fechar(oferta, aceita) {
  const vaga = await vagas.findById(oferta.vagaId);
  if (!aceita) {
    await ofertas.update(oferta.id, { estado: 'recusada', respondidaEm: relogio.agora().toISOString() });
    await oferecer(vaga.id);
    return { vaga, nova: null };
  }
  if (vaga.inicio <= agoraLocal()) throw new HttpError(410, 'Esta hora já passou');
  const pedido = await espera.findById(oferta.esperaId);
  const servico = await servicos.findById(pedido.servicoId);
  const fim = deMinutos(minutos(vaga.inicio) + servico.duracao);
  await ofertas.update(oferta.id, { estado: 'aceite', respondidaEm: relogio.agora().toISOString() });
  await espera.update(pedido.id, { estado: 'resolvida' });
  await marcacoes.create({ negocioId: vaga.negocioId, profissionalId: vaga.profissionalId, clienteId: pedido.clienteId, servicoId: servico.id, inicio: vaga.inicio, fim, estado: 'marcada', vagaId: vaga.id });
  await vagas.update(vaga.id, { estado: 'preenchida', ficou: oferta.nome });
  await aproveitarResto(vaga, fim);

  // A cadeia: a hora que esta pessoa tinha fica livre e é oferecida a seguir
  const antiga = pedido.marcacaoId ? await marcacoes.findById(pedido.marcacaoId) : null;
  if (antiga?.estado === 'marcada') {
    await marcacoes.update(antiga.id, { estado: 'desmarcada' });
    await abrirVaga({ negocioId: vaga.negocioId, profissionalId: antiga.profissionalId, inicio: antiga.inicio, fim: antiga.fim, saiu: oferta.nome, cadeiaId: vaga.cadeiaId, elo: vaga.elo + 1 });
  }
  return { vaga, trocou: antiga?.inicio ?? null };
}

const PASSOU = { expirou: 'O tempo para responder acabou e a hora passou para a pessoa seguinte', recusada: 'Já respondeu que não podia', aceite: 'Já ficou com esta hora', cancelada: 'Esta hora deixou de estar disponível' };

export const responder = (oferta, aceita) =>
  emFila(oferta.negocioId, async () => {
    await expirarDoNegocio(oferta.negocioId);
    const atual = await ofertas.findById(oferta.id);
    if (atual.estado !== 'enviada') throw new HttpError(410, PASSOU[atual.estado]);
    return fechar(atual, aceita);
  });

// Quem não respondeu a tempo perde a vez e a hora segue para a pessoa seguinte
async function expirarDoNegocio(negocioId) {
  const agora = relogio.agora().toISOString();
  for (const o of await ofertas.findAll((x) => x.negocioId === negocioId && x.estado === 'enviada' && x.expiraEm <= agora)) {
    await ofertas.update(o.id, { estado: 'expirou' });
    await oferecer(o.vagaId);
  }
  const local = agoraLocal();
  for (const v of await vagas.findAll((x) => x.negocioId === negocioId && x.estado === 'sem-resposta' && x.inicio <= local)) await vagas.update(v.id, { estado: 'perdida' });
}
export const expirar = (negocioId) => emFila(negocioId, () => expirarDoNegocio(negocioId));
export async function expirarTudo() {
  for (const n of await negocios.findAll()) await expirar(n.id);
}

// Chegou alguém novo à fila: as horas que ninguém quis voltam a ser oferecidas
export const tentarDeNovo = (negocioId) =>
  emFila(negocioId, async () => {
    const local = agoraLocal();
    for (const v of await vagas.findAll((x) => x.negocioId === negocioId && x.estado === 'sem-resposta' && x.inicio > local)) await oferecer(v.id);
  });

// Quem sai da fila enquanto tem uma hora por responder passa a vez
export const retirarDaEspera = (negocioId, id) =>
  emFila(negocioId, async () => {
    const e = await espera.findById(id);
    if (!e || e.negocioId !== negocioId || e.estado !== 'ativa') throw notFound('Pessoa');
    await espera.update(id, { estado: 'retirada' });
    for (const o of await ofertas.findAll((x) => x.esperaId === id && x.estado === 'enviada')) {
      await ofertas.update(o.id, { estado: 'cancelada' });
      await oferecer(o.vagaId);
    }
  });

export async function mensagem(oferta) {
  const vaga = await vagas.findById(oferta.vagaId);
  const pedido = oferta.esperaId ? await espera.findById(oferta.esperaId) : null;
  const antiga = pedido?.marcacaoId ? await marcacoes.findById(pedido.marcacaoId) : null;
  const prof = await profissionais.findById(vaga.profissionalId);
  const servico = pedido ? await servicos.findById(pedido.servicoId) : null;
  const troca = antiga?.estado === 'marcada' ? ` Queres trocar a de ${quando(antiga.inicio)}?` : ' Queres ficar com ela?';
  return { vaga, antiga, prof, servico, texto: `Olá ${oferta.nome}, abriu uma hora ${quando(vaga.inicio)} com ${prof.nome}.${troca}` };
}

export async function cadeias(negocioId) {
  const todas = await vagas.findAll((v) => v.negocioId === negocioId);
  const grupos = Map.groupBy(todas, (v) => v.cadeiaId);
  const lista = await Promise.all(
    [...grupos.values()].map(async (elos) => {
      elos.sort((a, b) => a.elo - b.elo || porOrdem(a, b));
      return {
        id: elos[0].cadeiaId,
        desde: elos[0].createdAt,
        aberta: elos.some((v) => v.estado === 'a-oferecer'),
        elos: await Promise.all(
          elos.map(async (v) => {
            const tentativas = (await ofertas.findAll((o) => o.vagaId === v.id)).sort((a, b) => a.enviadaEm.localeCompare(b.enviadaEm));
            const viva = tentativas.find((o) => o.estado === 'enviada');
            return {
              id: v.id, inicio: v.inicio, fim: v.fim, quando: quando(v.inicio), estado: v.estado, saiu: v.saiu, ficou: v.ficou,
              profissional: (await profissionais.findById(v.profissionalId))?.nome,
              tentativas: tentativas.map((o) => ({ id: o.id, nome: o.nome, estado: o.estado, expiraEm: o.expiraEm, token: o.estado === 'enviada' ? o.token : undefined })),
              mensagem: viva ? (await mensagem(viva)).texto : null,
            };
          }),
        ),
      };
    }),
  );
  return lista.sort((a, b) => b.desde.localeCompare(a.desde));
}
