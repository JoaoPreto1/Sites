// Carrega os dados abertos (gerados por scripts/preparar-dados.mjs) e cria índices de pesquisa.
import { comAcentos, semTons } from './pinyin.js';
import { lerDados as ler } from './plataforma.js';


export const palavras = ler('palavras.json');
export const caracteres = ler('caracteres.json');
const cedictBruto = ler('cedict.json');

// Entradas do CEDICT com pinyin acentuado; agrupa as leituras de cada palavra simplificada
export const cedict = cedictBruto.map(([t, s, p, m]) => ({ t, s, p: comAcentos(p), n: p, pk: semTons(p.replace(/\d/g, '')), m }));
export const porSimplificado = new Map();
for (const e of cedict) {
  if (!porSimplificado.has(e.s)) porSimplificado.set(e.s, []);
  porSimplificado.get(e.s).push(e);
}

export const hskDe = new Map(palavras.map((w) => [w.s, w.l]));
export const palavraHsk = new Map(palavras.map((w) => [w.s, w]));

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
