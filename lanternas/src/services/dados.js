// Carrega os dados abertos (gerados por scripts/preparar-dados.mjs) e cria índices de pesquisa.
import { comAcentos, semTons } from './pinyin.js';
import { lerDados as ler } from './plataforma.js';
import { HSK1 } from '../conteudo/hsk1.js';


export const palavras = ler('palavras.json');
// HSK 1 revisto à mão: leitura e significado em português confirmados (ver src/conteudo/hsk1.js)
for (const w of palavras) {
  const r = HSK1[w.s];
  if (r) [w.p, w.pt] = r;
}
export const caracteres = ler('caracteres.json');
const cedictBruto = ler('cedict.json');

// Entradas do CEDICT com pinyin acentuado; agrupa as leituras de cada palavra simplificada
export const cedict = cedictBruto.map(([t, s, p, m]) => ({ t, s, p: comAcentos(p), n: p, pk: semTons(p.replace(/\d/g, '')), m }));
export const porSimplificado = new Map();
for (const e of cedict) {
  if (!porSimplificado.has(e.s)) porSimplificado.set(e.s, []);
  porSimplificado.get(e.s).push(e);
}

// Nas palavras revistas, os significados em inglês passam a começar pela leitura certa
// (ex.: 跟 gēn «with; to follow» e não «heel»; 那 nà «that» e não nuó «beautiful»)
const soLetras = (p = '') => p.normalize('NFD').replace(/[̀-ͯ\s'’-]/g, '');
for (const w of palavras) {
  if (!w.pt) continue;
  const certas = (porSimplificado.get(w.s) ?? []).filter((e) => soLetras(e.p) === soLetras(w.p));
  if (!certas.length) continue;
  const exata = certas.find((e) => e.p.replace(/[\s'’-]/g, '') === w.p.replace(/[\s'’-]/g, '')) ?? certas[0];
  const limpar = (m) => m.filter((x) => !/^(used in|variant of|see |surname|old variant)/i.test(x));
  const primeiro = limpar(exata.m);
  if (primeiro.length) w.m = [...new Set([...primeiro, ...w.m])].slice(0, 4);
}

export const hskDe = new Map(palavras.map((w) => [w.s, w.l]));
export const palavraHsk = new Map(palavras.map((w) => [w.s, w]));
// Leitura e significado revistos de uma palavra, se existirem (sobrepõem-se ao que ficou guardado no progresso)
export const revisto = (h) => (palavraHsk.get(h)?.pt ? { p: palavraHsk.get(h).p, pt: palavraHsk.get(h).pt } : {});

// Divide um texto chinês em palavras do dicionário (a mais comprida primeiro)
export function segmentar(texto) {
  const out = [];
  let i = 0;
  const chars = [...texto];
  while (i < chars.length) {
    let len = Math.min(6, chars.length - i);
    while (len > 1 && !porSimplificado.has(chars.slice(i, i + len).join(''))) len--;
    out.push(chars.slice(i, i + len).join(''));
    i += len;
  }
  return out;
}

// Pinyin de um texto qualquer (usa a leitura do HSK quando existe, senão a primeira do CEDICT)
export function pinyinDe(texto) {
  return segmentar(texto)
    .map((pal) => {
      if (!/\p{Script=Han}/u.test(pal)) return pal;
      return palavraHsk.get(pal)?.p ?? porSimplificado.get(pal)?.[0]?.p.replace(/\s/g, '') ?? pal;
    })
    .join(' ')
    .replace(/\s+([，。？！,.?!])/g, '$1');
}

// Peças de um carácter a partir da descrição IDS do Make Me a Hanzi (⿰女子 → 女, 子)
export function pecas(c) {
  const info = caracteres[c];
  if (!info?.dec) return [];
  return [...info.dec].filter((x) => !/[⿰-⿿？]/.test(x) && x !== c);
}
