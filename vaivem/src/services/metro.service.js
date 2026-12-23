// O Metro do Porto não publica onde andam os veículos: tudo aqui vem do horário.
import { estacoes, estacaoPorId, linhas, linhaPorId, padroes, tracos, tipos, partidasDoDia, servicosDe, origem } from '../data/metro.js';
import { relogio } from '../data/stcp.js';
import { hora } from './paragens.service.js';

const cartao = (l) => ({ id: l.id, nome: l.nome, cor: l.cor, percurso: l.percurso, expresso: l.expresso });
export const linhasDaEstacao = (e) => [...new Set(e.passam.map(([p]) => p.linha))].sort((a, b) => a.nome.localeCompare(b.nome));

export function proximosMetro(id, { janela = 5400, limite = 14, linha = null } = {}) {
  const e = estacaoPorId.get(id);
  if (!e) return null;
  const { dia, seg } = relogio(), tabela = partidasDoDia(dia), lista = [];
  for (const [p, k] of e.passam) {
    if (k === p.paragens.length - 1 || (linha && p.linha.id !== linha)) continue;
    for (const [h, f] of tabela[p.i]) { const em = h + p.tempos[f][k] - seg; if (em >= -20 && em < janela) lista.push({ linha: p.linha.id, nome: p.linha.nome, cor: p.linha.cor, destino: p.destino, em, direto: false }); }
  }
  lista.sort((a, b) => a.em - b.em);
  return { passagens: lista.slice(0, limite).map((x) => ({ ...x, min: Math.max(0, Math.floor(x.em / 60)), hora: hora(seg + x.em) })), certo: servicosDe(dia).certo };
}

export function fichaEstacao(id) {
  const e = estacaoPorId.get(id);
  return e && { id, classe: 'estacao', tipo: 'Estação de metro', nome: e.nome, centro: e.centro, linhas: linhasDaEstacao(e).map(cartao) };
}

export function fichaMetro(id) {
  const l = linhaPorId.get(id);
  if (!l) return null;
  const { dia, seg } = relogio(), tabela = partidasDoDia(dia);
  const sentidos = [0, 1].flatMap((n) => {
    const deste = l.padroes.filter((p) => p.sentido === n), p = deste.toSorted((a, b) => b.paragens.length - a.paragens.length)[0];
    if (!p) return [];
    const partidas = deste.flatMap((q) => tabela[q.i].map(([h]) => [h, q])).filter(([h]) => h >= seg && h < 86400 + 10800).sort((a, b) => a[0] - b[0]).slice(0, 5).map(([h, q]) => hora(h) + (q.destino === p.destino && q.paragens[0] === p.paragens[0] ? '' : ` (${q.paragens[0] === p.paragens[0] ? `só até ${q.destino}` : `desde ${estacoes[q.paragens[0]].nome}`})`));
    return [{ destino: p.destino, traco: p.i, partidas, paragens: p.paragens.map((i) => ({ id: estacoes[i].id, nome: estacoes[i].nome })) }];
  });
  return { ...cartao(l), classe: 'metro', tipo: l.expresso ? 'Linha B expresso' : 'Linha do Metro do Porto', nome: `Linha ${l.nome} do metro`, curto: l.nome, centro: estacoes[l.padroes[0].paragens[0]].centro, sentidos };
}

/** Tudo o que o browser precisa para mover os metros sozinho durante o dia. */
export function redeMetro() {
  const { dia, seg } = relogio(), tabela = partidasDoDia(dia);
  return {
    origem, dia, seg, certo: servicosDe(dia).certo, tracos, tipos, linhas: linhas.map((l) => [l.id, l.nome, l.cor, l.percurso]),
    estacoes: estacoes.map((e) => [e.id, e.nome, ...e.centro, linhasDaEstacao(e).map((l) => l.id)]),
    padroes: padroes.map((p) => ({ linha: p.linha.id, destino: p.destino, dist: p.dist, paragens: p.paragens, tempos: p.tempos, partidas: tabela[p.i].filter(([h, f]) => h + p.tempos[f].at(-1) > seg - 600).flat() })),
  };
}
