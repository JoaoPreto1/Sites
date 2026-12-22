// Sistema suíço: em cada ronda jogam entre si pessoas com pontos parecidos,
// ninguém repete adversário e as cores vão-se equilibrando.
import { ELO_K } from '../config/site.js';

export const PONTOS = { '1-0': [1, 0], '0-1': [0, 1], '½-½': [0.5, 0.5], folga: [1, 0] };

export function historico(ids, jogos) {
  const h = new Map(ids.map((id) => [id, { id, pontos: 0, adversarios: [], cores: [], folgas: 0, vitorias: 0 }]));
  for (const j of [...jogos].sort((a, b) => a.ronda - b.ronda)) {
    const b = h.get(j.brancas);
    const p = h.get(j.pretas);
    if (!j.pretas) b.folgas++;
    else {
      b.adversarios.push(j.pretas);
      p.adversarios.push(j.brancas);
      b.cores.push('b');
      p.cores.push('p');
    }
    if (!j.resultado) continue;
    const [pb, pp] = PONTOS[j.resultado];
    b.pontos += pb;
    if (p) p.pontos += pp;
    if (pb === 1 && p) b.vitorias++;
    if (pp === 1) p.vitorias++;
  }
  return h;
}

// Desempates: Buchholz (pontos somados dos adversários), depois vitórias, depois Elo
export function classificar(ids, jogos, elo) {
  const h = historico(ids, jogos);
  return [...h.values()]
    .map((x) => ({ ...x, elo: elo(x.id), buchholz: x.adversarios.reduce((s, a) => s + h.get(a).pontos, 0) }))
    .sort((a, b) => b.pontos - a.pontos || b.buchholz - a.buchholz || b.vitorias - a.vitorias || b.elo - a.elo)
    .map((x, i) => ({ ...x, lugar: i + 1 }));
}

const saldo = (x) => x.cores.filter((c) => c === 'b').length - x.cores.filter((c) => c === 'p').length;
const seguidas = (x) => (x.cores.length > 1 && x.cores.at(-1) === x.cores.at(-2) ? x.cores.at(-1) : null);
// Cor que a pessoa tem mesmo de receber: já leva duas a mais ou duas seguidas da outra
const obrigatoria = (x) => (saldo(x) >= 2 || seguidas(x) === 'b' ? 'p' : saldo(x) <= -2 || seguidas(x) === 'p' ? 'b' : null);

function cores(a, b) {
  const [oa, ob] = [obrigatoria(a), obrigatoria(b)];
  if (oa || ob) return (oa ?? (ob === 'b' ? 'p' : 'b')) === 'b' ? [a, b] : [b, a];
  if (saldo(a) !== saldo(b)) return saldo(a) < saldo(b) ? [a, b] : [b, a];
  if (a.cores.at(-1) !== b.cores.at(-1)) return a.cores.at(-1) === 'p' ? [a, b] : [b, a];
  return [a, b];
}

function procurar(livres, regrasCores, conta) {
  if (!livres.length) return [];
  if (++conta.n > 40000) return null;
  const [a, ...resto] = livres;
  const grupo = resto.filter((x) => x.pontos === a.pontos).length + 1;
  const ideal = Math.floor(grupo / 2) - 1;
  const ordem = resto
    .map((x, i) => ({ x, custo: (a.pontos - x.pontos) * 100 + Math.abs(i - Math.max(ideal, 0)) }))
    .sort((p, q) => p.custo - q.custo);
  for (const { x } of ordem) {
    if (a.adversarios.includes(x.id)) continue;
    if (regrasCores && obrigatoria(a) && obrigatoria(a) === obrigatoria(x)) continue;
    const pares = procurar(resto.filter((r) => r !== x), regrasCores, conta);
    if (pares) return [cores(a, x), ...pares];
  }
  return null;
}

// Devolve [{ mesa, brancas, pretas }] ou null se já não houver adversários novos para toda a gente
export function emparelhar(ids, jogos, elo) {
  const lista = [...historico(ids, jogos).values()].sort((a, b) => b.pontos - a.pontos || elo(b.id) - elo(a.id));
  let folga = null;
  if (lista.length % 2) {
    // Número ímpar: folga (e um ponto) quem tem menos pontos e ainda não folgou
    folga = [...lista].reverse().find((x) => !x.folgas) ?? lista.at(-1);
    lista.splice(lista.indexOf(folga), 1);
  }
  const pares = procurar(lista, true, { n: 0 }) ?? procurar(lista, false, { n: 0 });
  if (!pares) return null;
  // Na primeira ronda ninguém tem cores anteriores: alternam de mesa para mesa
  const mesas = pares.map(([b, p], i) => (!b.cores.length && !p.cores.length && i % 2 ? [p, b] : [b, p])).map(([b, p], i) => ({ mesa: i + 1, brancas: b.id, pretas: p.id }));
  if (folga) mesas.push({ mesa: mesas.length + 1, brancas: folga.id, pretas: null });
  return mesas;
}

// Quanto muda o Elo de cada um. O que um ganha o outro perde.
export function variacaoElo(eloB, eloP, resultado) {
  const esperado = 1 / (1 + 10 ** ((eloP - eloB) / 400));
  return Math.round(ELO_K * (PONTOS[resultado][0] - esperado));
}
