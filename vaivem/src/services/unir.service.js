// A UNIR não publica posições em aberto: tudo aqui vem do horário.
import { linhas, padroes, paragens, partidasDoDia, tracos, unicos, origem } from '../data/unir.js';
import { relogio } from '../data/stcp.js';

/** O que o browser precisa para mover os autocarros sozinho: só os percursos que ainda andam hoje. */
export function redeUnir(quando = Date.now()) {
  const { dia, seg } = relogio(quando), tabela = partidasDoDia(dia);
  const novos = (lista) => { const n = new Map(), l = []; return [l, (i) => { if (!n.has(i)) { n.set(i, l.length); l.push(lista[i]); } return n.get(i); }]; };
  const [t, traco] = novos(tracos), [u, unico] = novos(unicos), [q, paragem] = novos(paragens);
  const vivos = padroes.map((p) => ({ p, ha: tabela[p.i].filter(([h, f]) => h + p.tempos[f].at(-1) > seg - 120) })).filter((x) => x.ha.length);
  const lista = vivos.map(({ p, ha }) => (unico(p.traco), { linha: p.linha.id, destino: p.destino, traco: traco(p.traco), dist: p.dist, paragens: p.paragens.map(paragem), tempos: p.tempos, partidas: ha.flat() }));
  const usadas = new Set(vivos.map((x) => x.p.linha));
  return { origem, dia, seg, linhas: linhas.filter((l) => usadas.has(l)).map((l) => [l.id, l.nome, l.cor, l.percurso]), padroes: lista, paragens: q.map(([id, nome]) => [id, nome]), tracos: t, unicos: u };
}
