import { paragens, paragemPorId, linhaPorId, partidasDoDia, relogio, servicoDe } from '../data/stcp.js';
import { frotaAgora, tempoEm } from './frota.service.js';
import { metros } from '../utils/geo.js';

export const hora = (s) => { const m = Math.floor((((s % 86400) + 86400) % 86400) / 60); return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };

/** Próximas passagens: primeiro o que se sabe pelos autocarros na rua, o resto pelo horário. */
export async function proximos(id, { janela = 5400, limite = 14, linha = null } = {}) {
  const p = paragemPorId.get(id);
  if (!p) return null;
  const { veiculos, atrasada, outroHorario } = await frotaAgora(), { dia, seg } = relogio(), tabela = partidasDoDia(dia), lista = [];
  for (const [padrao, k] of p.passam) {
    if (k === padrao.paragens.length - 1 || (linha && padrao.linha.id !== linha)) continue;
    const base = { linha: padrao.linha.id, nome: padrao.linha.nome, cor: padrao.linha.cor, destino: padrao.destino };
    const diretos = veiculos.filter((b) => b.padrao === padrao && b.estado === 'viagem' && b.sAgora < padrao.dist[k] - 10)
      .map((b) => ({ ...base, em: Math.max(0, padrao.tempos[b.perfil][k] - tempoEm(padrao, b.perfil, b.sAgora)), direto: true, autocarro: b.id }));
    const previstos = tabela[padrao.i].map(([h, perfil]) => h + padrao.tempos[perfil][k] - seg).filter((e) => e > -600 && e < janela).map((em) => ({ ...base, em, direto: false }));
    // Cada autocarro na rua ocupa a passagem do horário mais próxima dele
    for (const d of diretos) {
      let m = 900, q = -1;
      previstos.forEach((h, i) => { const x = Math.abs(h.em - d.em); if (x < m) { m = x; q = i; } });
      if (q >= 0) previstos.splice(q, 1);
    }
    lista.push(...diretos.filter((d) => d.em < janela), ...previstos.filter((h) => h.em >= 0));
  }
  lista.sort((a, b) => a.em - b.em);
  // Dois caminhos da mesma linha podem prever a mesma passagem
  const limpa = lista.filter((x, i) => !lista.slice(0, i).some((y) => y.linha === x.linha && y.destino === x.destino && !(x.direto && y.direto && x.autocarro !== y.autocarro) && Math.abs(y.em - x.em) < 60));
  return { passagens: limpa.slice(0, limite).map((x) => ({ ...x, min: Math.floor(x.em / 60), hora: hora(seg + x.em) })), atrasada, outroHorario, certo: servicoDe(dia).certo };
}

const cartao = (l) => ({ id: l.id, nome: l.nome, cor: l.cor, percurso: l.percurso });
const destinosDe = (p) => { const m = new Map(); for (const [q, k] of p.passam) if (k < q.paragens.length - 1) m.set(q.destino, (m.get(q.destino) ?? 0) + q.total); return [...m].sort((a, b) => b[1] - a[1]).map((x) => x[0]); };
export const linhasDe = (p) => [...new Set(p.passam.map(([q]) => q.linha))].sort((a, b) => a.nome.localeCompare(b.nome, 'pt', { numeric: true }));

export function fichaParagem(id) {
  const p = paragemPorId.get(id);
  if (!p) return null;
  const iguais = paragens.filter((o) => o !== p && o.nome === p.nome && o.passam.length && metros(o.centro, p.centro) < 400).slice(0, 5);
  return { id, classe: 'paragem', tipo: 'Paragem da STCP', nome: p.nome, codigo: p.codigo, centro: p.centro, linhas: linhasDe(p).map(cartao), destinos: destinosDe(p).slice(0, 3), iguais: iguais.map((o) => ({ id: o.id, nome: o.nome, para: destinosDe(o).slice(0, 2), a: Math.round(metros(o.centro, p.centro)) })) };
}

export function fichaLinha(id) {
  const l = linhaPorId.get(id);
  if (!l || !l.padroes.length) return null;
  const { dia, seg } = relogio(), tabela = partidasDoDia(dia);
  const sentidos = [...new Set(l.padroes.map((p) => p.sentido))].sort().map((n) => {
    const doSentido = l.padroes.filter((p) => p.sentido === n), p = doSentido.toSorted((a, b) => b.total - a.total)[0];
    const partidas = doSentido.flatMap((q) => tabela[q.i].map(([h]) => h)).filter((h) => h >= seg).sort((a, b) => a - b).slice(0, 5).map(hora);
    return { destino: p.destino, traco: p.traco, partidas, paragens: p.paragens.map((i) => ({ id: paragens[i].id, nome: paragens[i].nome })) };
  });
  return { ...cartao(l), classe: 'linha', tipo: l.noturna ? 'Linha da madrugada' : 'Linha da STCP', nome: `Linha ${l.nome}`, curto: l.nome, centro: paragens[l.padroes[0].paragens[0]].centro, sentidos };
}

export async function fichaAutocarro(id) {
  const { veiculos } = await frotaAgora(), b = veiculos.find((v) => v.id === id), { seg } = relogio();
  if (!b) return null;
  const f = { id, linha: cartao(b.linha), destino: b.padrao?.destino ?? b.linha.percurso, estado: b.padrao ? b.estado : 'fora', idade: Math.round(b.idade), kmh: Math.round(b.kmh), traco: b.padrao?.traco ?? null, seguintes: [], passou: [] };
  if (b.padrao) f.passou = (b.passou ?? []).map(({ k, quando, parou }) => ({ id: paragens[b.padrao.paragens[k]].id, nome: paragens[b.padrao.paragens[k]].nome, hora: hora(relogio(quando).seg), parou })).slice(-3);
  if (b.padrao && b.estado === 'viagem') {
    const t = tempoEm(b.padrao, b.perfil, b.sAgora);
    f.seguintes = b.padrao.paragens.map((i, k) => ({ id: paragens[i].id, nome: paragens[i].nome, em: b.padrao.tempos[b.perfil][k] - t, d: b.padrao.dist[k] })).filter((x) => x.d > b.sAgora - 5).slice(0, 8).map(({ em, d, ...x }) => ({ ...x, min: Math.max(0, Math.floor(em / 60)), hora: hora(seg + Math.max(0, em)) }));
  }
  return f;
}
