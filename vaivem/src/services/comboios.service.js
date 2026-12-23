// A CP não tem posições em direto abertas: tudo aqui vem do horário oficial.
import { gares, garePorId, linhas, linhaPorId, padroes, tracos, tipos, comboiosDoDia, diaDoHorario, origem } from '../data/comboios.js';
import { relogio } from '../data/stcp.js';
import { hora } from './paragens.service.js';

const cartao = (l) => ({ id: l.id, nome: l.nome, cor: l.cor, percurso: l.percurso, extenso: l.extenso });
const linhasDaGare = (g) => linhas.filter((l) => g.passam.some(([p]) => p.linha === l));

export function proximosComboios(id, { janela = 10800, limite = 14, linha = null } = {}) {
  const g = garePorId.get(id);
  if (!g) return null;
  const { dia, seg } = relogio(), tabela = comboiosDoDia(dia), lista = [];
  for (const [p, k] of g.passam) {
    if (k === p.paragens.length - 1 || (linha && p.linha.id !== linha)) continue;
    for (const { h, perfil, numero } of tabela[p.i]) { const em = h + p.perfis[perfil].sai[k] - seg; if (em >= -20 && em < janela) lista.push({ linha: p.linha.id, nome: p.linha.nome, cor: p.linha.cor, destino: p.destino, numero, em, direto: false }); }
  }
  lista.sort((a, b) => a.em - b.em);
  return { passagens: lista.slice(0, limite).map((x) => ({ ...x, min: Math.max(0, Math.floor(x.em / 60)), hora: hora(seg + x.em) })), certo: diaDoHorario(dia).certo };
}

export function fichaGare(id) {
  const g = garePorId.get(id);
  return g?.noMapa ? { id, classe: 'gare', tipo: 'Estação de comboios', nome: g.nome, centro: g.centro, linhas: linhasDaGare(g).map(cartao) } : null;
}

const PORTO = new Set(['porto-campanha', 'porto-sao-bento', 'leca-do-balio']);
export function fichaComboios(id) {
  const l = linhaPorId.get(id);
  if (!l) return null;
  const { dia, seg } = relogio(), tabela = comboiosDoDia(dia), por = new Map();
  for (const p of l.padroes) (por.get(p.destino) ?? por.set(p.destino, []).get(p.destino)).push(p);
  const sentidos = [...por].map(([destino, deste]) => {
    const maior = deste.toSorted((a, b) => b.paragens.length - a.paragens.length)[0];
    // A partida que interessa é a da primeira estação que se vê no mapa
    const saidas = deste.flatMap((p) => { const k = p.paragens.findIndex((n) => gares[n].noMapa); return k < 0 || k === p.paragens.length - 1 ? [] : tabela[p.i].map(({ h, perfil }) => [h + p.perfis[perfil].sai[k], gares[p.paragens[k]].nome]); }).filter(([h]) => h >= seg && h < 86400 + 10800).sort((a, b) => a[0] - b[0]);
    return { destino, traco: maior.traco, total: deste.reduce((s, p) => s + p.partidas.length, 0), partidas: saidas.slice(0, 4).map(([h, n]) => `${hora(h)} (${n})`), paragens: maior.paragens.filter((n) => gares[n].noMapa).map((n) => ({ id: gares[n].id, nome: gares[n].nome })) };
  }).sort((a, b) => PORTO.has(a.destino) - PORTO.has(b.destino) || b.total - a.total).slice(0, 8);
  return { ...cartao(l), classe: 'comboio', tipo: l.extenso, nome: l.extenso, curto: l.nome, centro: l.centro, sentidos };
}

/** O que o browser precisa para mover os comboios sozinho: só os percursos que ainda andam hoje. */
export function redeComboios() {
  const { dia, seg } = relogio(), tabela = comboiosDoDia(dia), usados = new Map(), t = [], tt = [];
  const traco = (n) => { if (!usados.has(n)) { usados.set(n, t.length); t.push(tracos[n]); tt.push(tipos[n]); } return usados.get(n); };
  // As linhas podem ser vistas mesmo sem comboios a esta hora, por isso os traçados das fichas vão sempre
  const dasFichas = Object.fromEntries(linhas.flatMap((l) => fichaComboios(l.id).sentidos.map((s) => [s.traco, traco(s.traco)])));
  const vivos = padroes.map((p) => ({ p, ha: tabela[p.i].filter((x) => x.h + p.perfis[x.perfil].sai.at(-1) > seg - 600) })).filter((x) => x.ha.length);
  return {
    origem, dia, seg, certo: diaDoHorario(dia).certo, quais: dasFichas, linhas: linhas.map((l) => [l.id, l.nome, l.cor, l.percurso]),
    estacoes: gares.map((g) => [g.id, g.nome, ...g.centro, g.noMapa ? linhasDaGare(g).map((l) => l.id) : null]),
    padroes: vivos.map(({ p, ha }) => ({ linha: p.linha.id, tipo: p.tipo, destino: p.destino, traco: traco(p.traco), dist: p.dist, paragens: p.paragens, tempos: p.perfis.map((f) => f.sai), paras: p.perfis.map((f) => f.para), partidas: ha.flatMap((x) => [x.h, x.perfil]), numeros: ha.map((x) => x.numero) })),
    tracos: t, tipos: tt,
  };
}
