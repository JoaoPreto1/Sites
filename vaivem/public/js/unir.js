// Os autocarros da UNIR no mapa. Não há posições abertas: o lugar de cada um é calculado pelo horário.
import { autocarros } from './autocarros.js';

const ANTES = 40, DEPOIS = 25;
/** A que distância do início vai, t segundos depois da partida. */
export function distanciaEm(dist, tempos, t) {
  if (t <= 0) return dist[0];
  for (let i = 1; i < tempos.length; i++) if (t <= tempos[i]) return dist[i - 1] + ((dist[i] - dist[i - 1]) * (t - tempos[i - 1])) / (tempos[i] - tempos[i - 1] || 1);
  return dist.at(-1);
}
/** As viagens que andam na rua a esta hora. */
export function naRuaAgora(padroes, seg) {
  const l = [];
  padroes.forEach((p, i) => {
    for (let k = 0; k < p.partidas.length; k += 2) {
      const h = p.partidas[k], tempos = p.tempos[p.partidas[k + 1]], t = seg - h;
      if (t < -ANTES) break;
      if (t > tempos.at(-1) + DEPOIS) continue;
      const s = distanciaEm(p.dist, tempos, t);
      l.push({ id: `${p.linha}-${i}-${h}`, p, h, tempos, s, v: Math.max(0, (distanciaEm(p.dist, tempos, t + 40) - s) / 40) });
    }
  });
  return l;
}
const horas = (s) => { const m = Math.floor((((s % 86400) + 86400) % 86400) / 60); return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };

export function unir(camada, mapa, rede, opcoes) {
  const chegou = performance.now(), segundo = () => rede.seg + (performance.now() - chegou) / 1000;
  const paradas = rede.tracos.map(() => []);
  for (const p of rede.padroes) if (!paradas[p.traco].length) p.dist.forEach((d, k) => paradas[p.traco].push(d, p.paragens[k]));
  const frota = autocarros(camada, mapa, { ...rede, paradas }, opcoes);
  let vivos = new Map();
  const acertar = () => {
    const l = naRuaAgora(rede.padroes, segundo());
    vivos = new Map(l.map((x) => [x.id, x]));
    frota.atualizar(l.map(({ id, p, s, v }) => [id, p.linha, p.destino, p.traco, s, v, 0, 0, 0]));
  };
  acertar();
  setInterval(() => { if (!document.hidden) acertar(); }, 10_000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) acertar(); });
  const linha = (id) => frota.linhas.get(id);
  return {
    ...frota, unir: true,
    tem: (id) => vivos.has(id),
    quantos: () => vivos.size, quantasLinhas: () => new Set([...vivos.values()].map((x) => x.p.linha)).size,
    traco: (id) => frota.tracos[vivos.get(id)?.p.traco]?.ll,
    /** O que se mostra na ficha deste autocarro. */
    ficha(id) {
      const b = vivos.get(id);
      if (!b) return null;
      const agora = segundo(), a = frota.agora(id), nome = (k) => rede.paragens[b.p.paragens[k]][1];
      const seguintes = b.p.paragens.map((_, k) => ({ nome: nome(k), noMapa: false, em: b.h + b.tempos[k] - agora, hora: horas(b.h + b.tempos[k]) })).filter((x) => x.em > -20).slice(0, 10).map(({ em, ...x }) => ({ ...x, min: Math.max(0, Math.floor(em / 60)) }));
      return { id, unir: true, linha: linha(b.p.linha), destino: b.p.destino, seguintes, agora: a?.paragem ? `${a.parado ? 'parado em' : 'a caminho de'} ${a.paragem}` : agora < b.h ? `prestes a partir de ${nome(0)}` : `a chegar a ${nome(b.p.paragens.length - 1)}` };
    },
  };
}
