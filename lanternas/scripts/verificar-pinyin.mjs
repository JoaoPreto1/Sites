// Compara o pinyin escrito à mão no programa com o CC-CEDICT e lista as diferenças para rever.
import { readFileSync } from 'node:fs';
import { PRIMARIA } from '../src/conteudo/primaria.js';
import { FRASES } from '../src/conteudo/frases.js';
import { comAcentos } from '../src/services/pinyin.js';
import { GRAMATICA } from '../src/conteudo/gramatica.js';
import { CHENGYU } from '../src/conteudo/chengyu.js';
import { DIFERENCAS } from '../src/conteudo/sotaques.js';

const cedict = JSON.parse(readFileSync(new URL('../dados/gerados/cedict.json', import.meta.url), 'utf8'));
const porPalavra = new Map();
for (const [, s, p] of cedict) {
  if (!porPalavra.has(s)) porPalavra.set(s, []);
  porPalavra.get(s).push(comAcentos(p).toLowerCase().replace(/\s/g, ''));
}
// Mudanças de tom normais na fala (sandhi de 不 e 一): aceitam-se as duas formas
const norm = (p) => p.toLowerCase().replace(/[\s’'?!。？！，,]/g, '').replace(/bú/g, 'bù').replace(/yí|yì/g, 'yī');

let erros = 0;
const verificar = (hanzi, pinyin, onde) => {
  const limpo = hanzi.replace(/[？！。，?!,]/g, '');
  const opcoes = porPalavra.get(limpo);
  if (!opcoes) {
    // frase: verifica carácter a carácter só se o número de sílabas bater
    const sil = pinyin.replace(/[？！。，?!,]/g, '').trim().split(/\s+/).join('');
    if ([...limpo].length > 1 && !porPalavra.has(limpo)) return; // frases livres: revistas à mão
    console.log(`? ${onde}: ${hanzi} não está no CEDICT (${sil})`);
    return;
  }
  if (!opcoes.map(norm).includes(norm(pinyin))) {
    erros++;
    console.log(`✗ ${onde}: ${hanzi} escrito “${pinyin}”, CEDICT: ${[...new Set(opcoes)].join(' | ')}`);
  }
};

for (const ano of PRIMARIA) for (const l of ano.licoes) for (const [h, p] of l.itens) verificar(h, p, l.id);
for (const g of FRASES) for (const [h, p] of g.frases) verificar(h, p, g.id);
console.log(erros ? `${erros} diferenças para rever` : 'Sem diferenças');

// Frases: divide em palavras do CEDICT (a mais comprida primeiro) e compara sílaba a sílaba
const semTom = (p) => p.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const leituras = (pal) => (porPalavra.get(pal) ?? []).map(norm);
let avisos = 0;
const frase = (hanzi, pinyin, onde) => {
  const txt = hanzi.replace(/[？！。，?!,、]/g, '');
  if (porPalavra.has(txt)) return;
  const alvo = norm(pinyin).replace(/[…]/g, '');
  let i = 0;
  let pos = 0;
  while (i < txt.length) {
    let len = Math.min(5, txt.length - i);
    while (len > 1 && !porPalavra.has(txt.slice(i, i + len))) len--;
    const pal = txt.slice(i, i + len);
    const ops = leituras(pal);
    const certo = ops.find((o) => alvo.startsWith(o, pos)) ?? ops.find((o) => semTom(alvo).startsWith(semTom(o), pos));
    if (!certo) {
      avisos++;
      console.log(`✗ ${onde}: em “${hanzi}” a palavra ${pal} não bate com “${pinyin}” (CEDICT: ${ops.join(' | ') || '—'})`);
      return;
    }
    if (!alvo.startsWith(certo, pos)) console.log(`~ ${onde}: ${pal} em “${hanzi}”: tom diferente do CEDICT (${certo}) — confirmar`);
    pos += certo.length;
    i += len;
  }
};
for (const ano of PRIMARIA) for (const l of ano.licoes) for (const [h, p] of l.itens) frase(h, p, l.id);
for (const g of FRASES) for (const [h, p] of g.frases) frase(h, p, g.id);
for (const g of GRAMATICA) for (const [h, p] of g.exemplos) frase(h, p, g.id);
for (const [h, p] of CHENGYU) { verificar(h, p, 'chengyu'); frase(h, p, 'chengyu'); }
for (const [, [h, p]] of DIFERENCAS) verificar(h, p, 'pequim');
console.log(avisos ? `${avisos} frases para rever` : 'Frases sem erros de letras');
