import { ruas, lugares } from '../data/porto.js';
import { palavras, distancia, LIGACAO } from '../utils/texto.js';
import { KX, KY, metros } from '../utils/geo.js';
import { paragens, linhas } from '../data/stcp.js';
import { estacoes, linhas as linhasMetro } from '../data/metro.js';
import { gares, linhas as linhasComboio } from '../data/comboios.js';
import { historia, historiaDoLugar } from '../data/historia.js';
import { obras } from '../data/obras.js';
import { altitude } from './relevo.service.js';

function ateSegmento(p, a, b) {
  const ax = (a[0] - p[0]) * KX, ay = (a[1] - p[1]) * KY, bx = (b[0] - p[0]) * KX, by = (b[1] - p[1]) * KY;
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(ax + t * dx, ay + t * dy);
}

export function ateRua(p, rua) {
  let m = Infinity;
  for (const l of rua.linhas) for (let i = 1; i < l.length; i++) m = Math.min(m, ateSegmento(p, l[i - 1], l[i]));
  return m;
}

// Caixas à volta de cada rua, para não medir as 2300 em cada toque
const caixas = new Map(
  ruas.map((r) => {
    const pts = r.linhas.flat();
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    return [r.id, [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]];
  }),
);

// Ruas que partilham um ponto cruzam-se
const nos = new Map();
for (const r of ruas) for (const p of r.linhas.flat()) {
  const k = p.join();
  if (!nos.has(k)) nos.set(k, new Set());
  nos.get(k).add(r);
}

const resumo = (o) => ({ id: o.id, classe: o.classe, nome: o.nome, tipo: o.tipo, freguesias: o.freguesias, centro: o.centro, ...(o.metros && { metros: o.metros }), ...(o.cor && { cor: o.cor }) });

// Paragens (uma por nome), linhas e pontes também aparecem na pesquisa
const indice = (o, texto = o.nome) => { const p = palavras(texto); return { freguesias: [], ...o, todas: p, fortes: p.filter((x) => !LIGACAO.has(x)) }; };
const movimento = (p) => p.passam.reduce((s, [q]) => s + q.total, 0);
const porNome = new Map();
for (const p of paragens) if (p.passam.length && (!porNome.has(p.nome) || movimento(p) > movimento(porNome.get(p.nome)))) porNome.set(p.nome, p);
const extras = [
  ...[...porNome.values()].map((p) => indice({ id: p.id, classe: 'paragem', nome: p.nome, tipo: 'Paragem da STCP', centro: p.centro })),
  ...linhas.filter((l) => l.padroes.length).map((l) => indice({ id: l.id, classe: 'linha', nome: `Linha ${l.nome}`, tipo: l.percurso, cor: l.cor, centro: paragens[l.padroes[0].paragens[0]].centro })),
  ...estacoes.map((e) => indice({ id: e.id, classe: 'estacao', nome: e.nome, tipo: 'Estação de metro', centro: e.centro, conhecido: true })),
  ...linhasMetro.map((l) => indice({ id: l.id, classe: 'metro', nome: l.expresso ? 'Linha B expresso' : `Linha ${l.nome}`, tipo: `Metro, ${l.percurso}`, cor: l.cor, centro: estacoes[l.padroes[0].paragens[0]].centro }, l.expresso ? 'Linha B expresso metro' : `Linha ${l.nome} metro`)),
  ...gares.filter((g) => g.noMapa).map((g) => indice({ id: g.id, classe: 'gare', nome: g.nome, tipo: 'Estação de comboios', centro: g.centro, conhecido: true })),
  ...linhasComboio.map((l) => indice({ id: l.id, classe: 'comboio', nome: l.extenso, tipo: l.percurso, cor: l.cor, centro: l.centro }, `${l.extenso} comboio`)),
  ...historia.filter((h) => !h.lugar).map((h) => indice({ id: h.id, classe: 'historia', nome: h.nome, tipo: h.tipo, centro: h.centro, conhecido: true })),
];

function pontos(item, pedidas) {
  let total = 0;
  for (let i = 0; i < pedidas.length; i++) {
    const q = pedidas[i];
    const ultima = i === pedidas.length - 1;
    let melhor = 0;
    for (const p of item.todas) {
      if (p === q) { melhor = 10; break; }
      if (p.startsWith(q)) melhor = Math.max(melhor, ultima ? 8 : 6);
      else if (q.length > 3) {
        const max = q.length > 6 ? 2 : 1;
        // Enquanto se escreve, compara com o início da palavra
        const d = Math.min(distancia(q, p, max), ultima && p.length > q.length ? distancia(q, p.slice(0, q.length), 1) + 0.5 : 9);
        if (d <= Math.min(max, d % 1 ? 1.5 : max)) melhor = Math.max(melhor, 5 - d * 1.5);
      }
    }
    if (!melhor) return 0;
    total += melhor;
  }
  total /= pedidas.length;
  // Prefere nomes sem palavras a mais, ruas compridas e lugares conhecidos
  total -= Math.min(3, Math.max(0, item.fortes.length - pedidas.length) * 0.7);
  if (item.classe === 'rua') total += Math.min(1.2, item.metros / 1500);
  else if (item.classe === 'paragem') total -= 0.4;
  else total += item.conhecido || item.classe === 'linha' || item.classe === 'metro' || item.classe === 'comboio' ? 1 : 0;
  if (item.tipo === 'Zona') total += 0.6;
  return total;
}

export function pesquisar(texto, limite = 8) {
  const pedidas = palavras(texto);
  const fortes = pedidas.filter((p, i) => !LIGACAO.has(p) || (i === pedidas.length - 1 && pedidas.length === 1));
  // Os números de porta não existem nestes dados: procura-se a rua
  const semPorta = fortes.length > 1 && /^\d+$/.test(fortes.at(-1)) ? fortes.slice(0, -1) : fortes;
  if (!semPorta.length) return { resultados: [], porta: false };
  const correr = (qs) => [...ruas, ...lugares.filter((l) => l.tipo !== 'Estação de metro' && (l.tipo !== 'Estação de comboios' || historiaDoLugar.has(l.id))), ...extras].map((o) => [pontos(o, qs), o]).filter(([p]) => p > 0);
  let achados = correr(fortes);
  let porta = false;
  if (!achados.length && semPorta !== fortes) { achados = correr(semPorta); porta = achados.length > 0; }
  achados.sort((a, b) => b[0] - a[0]);
  // No máximo três paragens, para não taparem as ruas
  let n = 0;
  if (!pedidas.includes('paragem')) achados = achados.filter(([, o]) => o.classe !== 'paragem' || n++ < 3);
  return { resultados: achados.slice(0, limite).map(([, o]) => resumo(o)), porta };
}

export const porId = (classe, id) => (classe === 'rua' ? ruas : lugares).find((o) => o.id === id);

const ARTE = new Set(['Busto', 'Escultura', 'Fonte']);
const pertoDe = (centro, medir, excluir, n = 5) =>
  lugares
    .filter((l) => l.id !== excluir && l.tipo !== 'Zona' && metros(l.centro, centro) < 2500)
    .map((l) => ({ ...resumo(l), a: Math.round(medir(l.centro)), k: l.conhecido ? 0.6 : ARTE.has(l.tipo) ? 1.5 : 1 }))
    .filter((l) => l.a < 450)
    .sort((x, y) => x.a * x.k - y.a * y.k)
    .slice(0, n)
    .map(({ k, ...l }) => l);

export function ficha(classe, id) {
  const o = porId(classe, id);
  if (!o) return null;
  if (classe === 'lugar') {
    const rua = ruaMaisPerto(o.centro, 90);
    const h = historiaDoLugar.get(o.id);
    return { ...resumo(o), ...(o.autor && { autor: o.autor }), ...(o.feito && { feito: o.feito }), ...(obras[o.id] && { obra: obras[o.id] }), ...(h && { historia: { id: h.id, nome: h.nome, quando: h.quando } }), rua: rua && resumo(rua), perto: pertoDe(o.centro, (c) => metros(c, o.centro), o.id) };
  }
  const cruza = new Set();
  for (const p of o.linhas.flat()) for (const r of nos.get(p.join())) if (r.nome !== o.nome) cruza.add(r);
  return {
    ...resumo(o),
    linhas: o.linhas,
    caixa: caixas.get(o.id),
    cruza: [...cruza].sort((a, b) => b.metros - a.metros).slice(0, 8).map(resumo),
    perto: pertoDe(o.centro, (c) => ateRua(c, o)),
  };
}

export function ruaMaisPerto(p, max = 40) {
  const mx = max / KX, my = max / KY;
  let melhor = null, m = max;
  for (const r of ruas) {
    const c = caixas.get(r.id);
    if (p[0] < c[0] - mx || p[0] > c[2] + mx || p[1] < c[1] - my || p[1] > c[3] + my) continue;
    const d = ateRua(p, r);
    if (d < m) { m = d; melhor = r; }
  }
  return melhor;
}

export const GRUPOS = {
  miradouros: ['Miradouro'],
  metro: ['Estação de metro', 'Estação de comboios'],
  museus: ['Museu'],
  jardins: ['Jardim ou parque'],
  igrejas: ['Igreja'],
  mercados: ['Mercado'],
  estatuas: ['Estátua', 'Busto', 'Escultura'],
  fontes: ['Fonte'],
  universidades: ['Universidade'],
  teatros: ['Teatro', 'Cinema', 'Centro cultural'],
  bibliotecas: ['Biblioteca'],
  praias: ['Praia'],
};

const estacoesDoPorto = [...estacoes.map((e) => ({ id: e.id, classe: 'estacao', nome: e.nome, tipo: 'Estação de metro', freguesias: [], centro: e.centro })), ...gares.filter((g) => g.noMapa).map((g) => ({ id: g.id, classe: 'gare', nome: g.nome, tipo: 'Estação de comboios', freguesias: [], centro: g.centro }))];
export const doGrupo = (g) => [...(g === 'metro' ? estacoesDoPorto : []), ...lugares.filter((l) => g !== 'metro')].filter((l) => GRUPOS[g].includes(l.tipo)).map(resumo);
// As estátuas e as fontes também levam a altura do chão, para assentarem no terreno
export const doGrupoComChao = async (g) => (['estatuas', 'fontes'].includes(g) ? Promise.all(doGrupo(g).map(async (o) => ({ ...o, chao: Math.max(0, Math.round((await altitude(...o.centro)) * 10) / 10) }))) : doGrupo(g));
