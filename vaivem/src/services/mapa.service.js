import { ruas, lugares, portas } from '../data/porto.js';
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

const resumo = (o) => ({ id: o.id, classe: o.classe, nome: o.nome, tipo: o.tipo, freguesias: o.freguesias, centro: o.centro, ...(o.metros && { metros: o.metros }), ...(o.cor && { cor: o.cor }), ...(o.horario && { horario: o.horario }), ...(o.morada && { morada: o.morada }), ...(o.numero && { morada: o.numero }), ...(o.concelho && { concelho: o.concelho }), ...(o.dentro && { dentro: o.dentro }) });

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

// As casas de banho e os bebedouros não têm nome: encontram-se nos botões, não na pesquisa
const SEM_NOME = new Set(['Casa de banho', 'Bebedouro']);
const pesquisaveis = [...ruas, ...lugares.filter((l) => l.tipo !== 'Estação de metro' && !SEM_NOME.has(l.tipo) && (l.tipo !== 'Estação de comboios' || historiaDoLugar.has(l.id))), ...extras];

/* ---------- índice da pesquisa ---------- */
// Cada sítio encontra-se pelo nome, pelos outros nomes, pela sigla, pelo que é e pela zona onde fica
const SINONIMOS = { 'Centro comercial': 'shopping', Universidade: 'universidade faculdade', Igreja: 'igreja missa', Capela: 'capela igreja', Farmácia: 'farmacia', Supermercado: 'supermercado compras', Restaurante: 'restaurante comer jantar almoço', 'Comida rápida': 'restaurante comer', Ginásio: 'ginasio', Correios: 'correios ctt', Banco: 'banco multibanco', 'Bomba de gasolina': 'gasolineira combustivel posto', Hospital: 'hospital urgencia saude', Clínica: 'clinica centro de saude medico', 'Alojamento local': 'alojamento dormir', Hotel: 'hotel dormir', Hostel: 'hostel dormir', Café: 'cafe', Padaria: 'padaria pao', Bricolage: 'bricolage', 'Jardim de infância': 'infantario', 'Junta ou câmara municipal': 'junta camara' };
const COM_SIGLA = new Set(['Universidade', 'Hospital', 'Escola superior ou profissional', 'Centro de investigação']);
const oficiais = new Set(lugares.flatMap((l) => l.outros ?? []));
const sigla = (o) => { if (!COM_SIGLA.has(o.tipo) || o.outros?.some((n) => /^\p{Lu}{3,}$/u.test(n))) return []; const l = o.nome.replace(/\(.*?\)/g, '').split(/[\s-]+/).filter((p) => !LIGACAO.has(palavras(p)[0]) && /^\p{Lu}/u.test(p)); const s = l.map((p) => p[0]).join(''); return s.length > 2 && !oficiais.has(s) ? [s] : []; };
// As palavras repetem-se muito: cada uma é comparada uma só vez por pesquisa
const numeros = new Map(), vocabulario = [];
const numero = (p) => { if (!numeros.has(p)) { numeros.set(p, vocabulario.length); vocabulario.push(p); } return numeros.get(p); };
const fichario = pesquisaveis.map((o) => ({
  o,
  nomes: [[o.nome, o.todas], ...[...(o.outros ?? []), ...sigla(o)].map((n) => [n, palavras(n)])].map(([nome, p]) => ({ nome, p: p.map(numero), n: p.filter((x) => !LIGACAO.has(x)).length })),
  tipo: o.classe === 'lugar' ? palavras(`${o.tipo} ${SINONIMOS[o.tipo] ?? ''} ${o.loja ? 'loja' : ''}`).filter((x) => !LIGACAO.has(x)).map(numero) : [],
  zona: palavras([...o.freguesias, o.concelho ?? '', o.dentro ?? '', o.classe === 'rua' ? '' : (o.numero ?? o.morada ?? '')].join(' ')).filter((x) => !LIGACAO.has(x)).map(numero),
}));
// Parques cujo nome é "Parque do" mais o nome de uma zona pequena
const ZONAS = new Set(lugares.filter((l) => l.tipo === 'Zona' || l.tipo === 'Bairro').map((l) => palavras(l.nome).filter((x) => !LIGACAO.has(x)).join(' ')));
const VERDES = new Set(lugares.filter((l) => l.tipo === 'Jardim ou parque' && /^(parque|jardim|quinta) d[aeo]s? /i.test(l.nome) && ZONAS.has(palavras(l.nome).filter((x) => !LIGACAO.has(x)).slice(1).join(' '))));
const fichasDeRua = fichario.filter((f) => f.o.classe === 'rua');

/** Quanto vale cada palavra conhecida para uma palavra escrita. */
function comparar(q, ultima) {
  const v = new Float32Array(vocabulario.length), max = q.length > 6 ? 2 : 1;
  for (let i = 0; i < vocabulario.length; i++) {
    const p = vocabulario[i];
    if (p === q) v[i] = 10;
    else if (p.startsWith(q)) v[i] = ultima ? 8 : 6;
    else if (q.length > 3) {
      // Enquanto se escreve, compara com o início da palavra
      const d = Math.min(distancia(q, p, max), ultima && p.length > q.length ? distancia(q, p.slice(0, q.length), 1) + 0.5 : 9);
      if (d <= Math.min(max, d % 1 ? 1.5 : max)) v[i] = 5 - d * 1.5;
    }
  }
  return v;
}
const maior = (v, l) => { let m = 0; for (const i of l) if (v[i] > m) m = v[i]; return m; };
function pontos({ o, nomes, tipo, zona }, valores, perto, primeira) {
  const n = valores.length, fora = valores.map((v) => Math.max(maior(v, tipo) - 1.5, maior(v, zona) - 3));
  let melhor = 0, qual = null;
  for (const x of nomes) {
    let t = 0, doNome = 0;
    for (let i = 0; i < n; i++) { const a = maior(valores[i], x.p), m = Math.max(a, fora[i]); if (m <= 0) { t = 0; break; } if (a >= fora[i]) doNome++; t += m; }
    if (!t) continue;
    // Prefere nomes sem palavras a mais
    t = t / n - Math.min(3, Math.max(0, x.n - Math.max(1, doNome)) * (doNome ? 0.7 : 0.25));
    if (t > melhor) { melhor = t; qual = x; }
  }
  if (melhor <= 0) return null;
  // Depois as ruas compridas, os lugares conhecidos e o que está mais perto
  if (o.classe === 'rua') melhor += Math.min(1.2, o.metros / 1500);
  else if (o.classe === 'paragem') melhor -= 0.4;
  else if (o.conhecido || ['linha', 'metro', 'comboio'].includes(o.classe)) melhor += 1;
  if (primeira && nomes[0].p[0] === primeira) melhor += 1;
  // Quem escreve "Covelo" quer o parque, não o ponto do bairro com o mesmo nome
  if (VERDES.has(o) && qual === nomes[0] && n === qual.n - 1) melhor += 2.6;
  else if (o.tipo === 'Zona') melhor += 0.6;
  else if (o.tipo === 'Bairro') melhor -= 0.4;
  if (perto && o.classe !== 'rua') melhor += 1.6 * Math.exp(-metros(o.centro, perto) / 1800);
  return [melhor, o, qual === nomes[0] ? null : qual.nome];
}

/** Onde fica um número: no sítio certo, ou calculado entre os dois vizinhos do mesmo lado da rua. */
export function porta(rua, n) {
  const l = portas[rua.id] ?? [], certa = l.find((p) => p[0] === n), feita = (centro, aprox) => ({ id: `${rua.id}--${n}`, classe: 'porta', nome: `${rua.nome}, ${n}`, tipo: aprox ? 'Morada, sítio aproximado' : 'Morada', freguesias: rua.freguesias.slice(0, 1), centro });
  if (certa) return feita([certa[1], certa[2]], false);
  const lado = l.filter((p) => p[0] % 2 === n % 2), i = lado.findIndex((p) => p[0] > n), a = lado[i - 1], b = lado[i];
  if (i < 1 || b[0] - a[0] > 80 || metros([a[1], a[2]], [b[1], b[2]]) > 160) return null;
  const k = (n - a[0]) / (b[0] - a[0]);
  return feita([1, 2].map((q) => Math.round((a[q] + (b[q] - a[q]) * k) * 1e6) / 1e6), true);
}
/** Separa "Rua das Flores, nº 120, 2.º esq., 4050-262 Porto" no nome da rua e no número. */
export function morada(texto) {
  const p = palavras(texto.replace(/\b\d{4}-\d{3}\b.*$/, '').replace(/n\.?\s*[ºo°]\.?\s*(?=\d)/i, ' ')).filter((x, i, l) => !((x === 'n' || x === 'numero') && /^\d/.test(l[i + 1] ?? '')));
  while (p.length > 2 && p.at(-1) === 'porto') p.pop();
  const num = (x) => (/^\d{1,4}[a-z]?$/.test(x ?? '') ? parseInt(x, 10) : null);
  // "120 Rua das Flores" também serve
  if (num(p[0]) && /^(rua|avenida|praca|travessa|largo|calcada|alameda|beco|viela)$/.test(p[1] ?? '')) p.push(p.shift());
  // O número é o primeiro depois do nome: o que vem a seguir é o andar
  for (let i = 1; i < p.length; i++) if (num(p[i]) && p.slice(0, i).some((x) => x.length > 2 && !/^(rua|avenida|praca|travessa|largo|calcada|alameda)$/.test(x))) return { rua: p.slice(0, i), n: num(p[i]) };
  return null;
}

/** "igreja" ou "shoppings" também quer dizer: mostra-mos todos no mapa. */
function categoria(fortes) {
  const t = fortes.join(' ');
  if (t.length < 3) return [];
  return Object.entries(CHAMA).filter(([, l]) => l.some((x) => x.startsWith(t) || (t.length > 4 && `${x}s` === t))).slice(0, 2).map(([g]) => ({ id: g, classe: 'grupo', nome: g, tipo: 'Grupo', quantos: quantosNoGrupo(g), freguesias: [], centro: null }));
}

export function pesquisar(texto, limite = 12, perto = null) {
  const pedidas = palavras(texto);
  const fortes = pedidas.filter((p, i) => !LIGACAO.has(p) || (i === pedidas.length - 1 && pedidas.length === 1));
  const semPorta = fortes.length > 1 && /^\d+$/.test(fortes.at(-1)) ? fortes.slice(0, -1) : fortes;
  if (!semPorta.length) return { resultados: [], porta: false };
  const correr = (qs, onde = fichario) => { const v = qs.map((q, i) => comparar(q, i === qs.length - 1)); const primeira = numeros.get(qs[0]); return onde.map((f) => pontos(f, v, perto, primeira)).filter(Boolean); };
  let achados = correr(fortes);
  let falta = false;
  const m = morada(texto), certas = [];
  if (m) {
    const daRua = correr(m.rua.filter((p) => !LIGACAO.has(p)), fichasDeRua).sort((a, b) => b[0] - a[0]), melhor = daRua[0]?.[0] ?? 0;
    for (const [p, r] of daRua.slice(0, 12)) { const o = p > melhor - 1.5 && porta(r, m.n); if (o) certas.push([100 + p, o]); }
    if (!certas.length && !achados.length) { achados = daRua; falta = achados.length > 0; } else achados.push(...daRua.slice(0, 2).filter(([, r]) => certas.length && !achados.some(([, o]) => o === r)));
    achados.push(...certas.slice(0, 5));
  }
  if (!achados.length && semPorta !== fortes) { achados = correr(semPorta); falta = achados.length > 0; }
  achados.sort((a, b) => b[0] - a[0]);
  // No máximo três paragens, para não taparem as ruas
  let n = 0;
  if (!pedidas.includes('paragem')) achados = achados.filter(([, o]) => o.classe !== 'paragem' || n++ < 3);
  return { resultados: [...categoria(fortes), ...achados.slice(0, limite).map(([, o, outro]) => ({ ...resumo(o), ...(outro && { outro }), ...(GRUPO_DO_TIPO.get(o.tipo) ?? (o.loja && 'lojas') ? { grupo: GRUPO_DO_TIPO.get(o.tipo) ?? 'lojas' } : {}) }))], porta: falta };
}

export const porId = (classe, id) => (classe === 'rua' ? ruas : lugares).find((o) => o.id === id);

const ARTE = new Set(['Busto', 'Escultura', 'Fonte', 'Supermercado', 'Farmácia', 'Loja']);
const pertoDe = (centro, medir, excluir, n = 5) =>
  lugares
    .filter((l) => l.id !== excluir && l.tipo !== 'Zona' && l.tipo !== 'Bairro' && !SEM_NOME.has(l.tipo) && metros(l.centro, centro) < 2500)
    .map((l) => ({ ...resumo(l), a: Math.round(medir(l.centro)), k: l.conhecido ? 0.6 : l.sitio && !GRUPO_DO_TIPO.has(l.tipo) ? 3 : ARTE.has(l.tipo) || ['restaurantes', 'cafes', 'hoteis'].includes(GRUPO_DO_TIPO.get(l.tipo)) ? 2 : 1 }))
    .filter((l) => l.a < 450)
    .sort((x, y) => x.a * x.k - y.a * y.k)
    .slice(0, n)
    .map(({ k, ...l }) => l);

export function ficha(classe, id) {
  if (classe === 'porta') {
    const [r, n] = id.split(/--(?=\d{1,4}$)/), rua = n && ruas.find((x) => x.id === r), p = rua && porta(rua, +n);
    return p ? { ...p, rua: resumo(rua), perto: pertoDe(p.centro, (c) => metros(c, p.centro), null) } : null;
  }
  const o = porId(classe, id);
  if (!o) return null;
  if (classe === 'lugar') {
    const rua = ruaMaisPerto(o.centro, 90);
    const h = historiaDoLugar.get(o.id);
    return { ...resumo(o), ...(o.autor && { autor: o.autor }), ...(o.feito && { feito: o.feito }), ...(o.paga !== undefined && { paga: o.paga }), ...(o.rodas !== undefined && { rodas: o.rodas }), ...Object.fromEntries(['outros', 'postal', 'telefone', 'site', 'missas', 'cadeira', 'cozinha', 'tem', 'sitio'].filter((k) => o[k] !== undefined).map((k) => [k, o[k]])), ...(obras[o.id] && { obra: obras[o.id] }), ...(h && { historia: { id: h.id, nome: h.nome, quando: h.quando } }), rua: rua && resumo(rua), perto: pertoDe(o.centro, (c) => metros(c, o.centro), o.id) };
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
  igrejas: ['Igreja', 'Capela', 'Mosteiro ou convento', 'Mesquita', 'Sinagoga', 'Templo budista', 'Templo hindu'],
  mercados: ['Mercado'],
  estatuas: ['Estátua', 'Busto', 'Escultura'],
  fontes: ['Fonte'],
  universidades: ['Universidade'],
  teatros: ['Teatro', 'Cinema', 'Centro cultural'],
  bibliotecas: ['Biblioteca'],
  praias: ['Praia'],
  supermercados: ['Supermercado'],
  shoppings: ['Centro comercial'],
  farmacias: ['Farmácia'],
  wc: ['Casa de banho'],
  agua: ['Bebedouro'],
  restaurantes: ['Restaurante', 'Comida rápida', 'Restaurantes'],
  cafes: ['Café', 'Pastelaria', 'Padaria', 'Confeitaria', 'Gelataria'],
  lojas: [],
  saude: ['Hospital', 'Clínica', 'Centro de vacinação'],
  hoteis: ['Hotel', 'Hostel', 'Alojamento local'],
};
const GRUPO_DO_TIPO = new Map(Object.entries(GRUPOS).flatMap(([g, l]) => l.map((t) => [t, g])));
// Palavras que chamam um grupo inteiro
const CHAMA = { igrejas: ['igreja', 'capela', 'missa'], universidades: ['universidade', 'faculdade'], shoppings: ['shopping', 'centro comercial'], lojas: ['loja'], restaurantes: ['restaurante', 'comer', 'jantar'], cafes: ['cafe', 'pastelaria', 'padaria'], supermercados: ['supermercado'], farmacias: ['farmacia'], saude: ['hospital', 'hospitais', 'clinica'], hoteis: ['hotel', 'hoteis', 'hostel', 'alojamento'], museus: ['museu'], jardins: ['jardim', 'jardins', 'parque'], miradouros: ['miradouro'], mercados: ['mercado'], estatuas: ['estatua'], fontes: ['fonte'], teatros: ['teatro', 'cinema'], bibliotecas: ['biblioteca'], praias: ['praia'], wc: ['casa banho', 'wc'], agua: ['bebedouro'], metro: ['estacao', 'estacoes'] };

const estacoesDoPorto = [...estacoes.map((e) => ({ id: e.id, classe: 'estacao', nome: e.nome, tipo: 'Estação de metro', freguesias: [], centro: e.centro })), ...gares.filter((g) => g.noMapa).map((g) => ({ id: g.id, classe: 'gare', nome: g.nome, tipo: 'Estação de comboios', freguesias: [], centro: g.centro }))];
const cabe = (g, l) => (g === 'lojas' ? !!l.loja : g !== 'metro' && GRUPOS[g].includes(l.tipo));
export const doGrupo = (g) => (g === 'metro' ? estacoesDoPorto : lugares.filter((l) => cabe(g, l)).map((l) => { const { freguesias, morada, concelho, dentro, ...o } = resumo(l); return o; }));
const quantos = new Map(), quantosNoGrupo = (g) => { if (!quantos.has(g)) quantos.set(g, doGrupo(g).length); return quantos.get(g); };
// As estátuas e as fontes também levam a altura do chão, para assentarem no terreno
export const doGrupoComChao = async (g) => (['estatuas', 'fontes'].includes(g) ? Promise.all(doGrupo(g).map(async (o) => ({ ...o, chao: Math.max(0, Math.round((await altitude(...o.centro)) * 10) / 10) }))) : doGrupo(g));
