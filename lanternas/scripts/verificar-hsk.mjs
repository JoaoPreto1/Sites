// Confirma a lista revista à mão (src/conteudo/hsk1.js) contra o CC-CEDICT e a lista oficial do HSK 1:
// - cada palavra do HSK 1 tem entrada;
// - o pinyin de cada entrada é uma leitura que o CC-CEDICT dá a essa palavra
//   (aceita as mudanças de tom de 一 e 不 e o tom neutro, que os manuais escrevem assim).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { HSK1 } from '../src/conteudo/hsk1.js';

const raiz = fileURLToPath(new URL('../dados/', import.meta.url));
const cedict = JSON.parse(readFileSync(`${raiz}gerados/cedict.json`, 'utf8'));
const palavras = JSON.parse(readFileSync(`${raiz}gerados/palavras.json`, 'utf8'));

const leituras = new Map();
for (const [, s, p] of cedict) {
  if (!leituras.has(s)) leituras.set(s, []);
  leituras.get(s).push(p.toLowerCase().replace(/u:/g, 'ü').split(' '));
}

const TONS = { ā: 'a1', á: 'a2', ǎ: 'a3', à: 'a4', ē: 'e1', é: 'e2', ě: 'e3', è: 'e4', ī: 'i1', í: 'i2', ǐ: 'i3', ì: 'i4', ō: 'o1', ó: 'o2', ǒ: 'o3', ò: 'o4', ū: 'u1', ú: 'u2', ǔ: 'u3', ù: 'u4', ǖ: 'ü1', ǘ: 'ü2', ǚ: 'ü3', ǜ: 'ü4' };
// "xièxie" → ["xie", "xie"] e tons [4, 5]: tira os tons e compara sílaba a sílaba
const semTons = (p) => p.toLowerCase().replace(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/g, (c) => TONS[c][0]);
const tonsDe = (p) => [...p.toLowerCase()].filter((c) => TONS[c]).map((c) => Number(TONS[c][1]));

const erros = [];
for (const w of palavras.filter((x) => x.l === 1)) if (!HSK1[w.s]) erros.push(`falta no hsk1.js: ${w.s}`);

for (const [h, [p, pt]] of Object.entries(HSK1)) {
  if (!pt?.trim()) erros.push(`${h}: sem significado`);
  let opcoes = leituras.get(h) ?? [];
  // expressões que não são entrada do dicionário (ex.: 车上): todas as combinações das leituras de cada carácter
  if (!opcoes.length && [...h].every((c) => leituras.has(c))) {
    opcoes = [...h].reduce((acc, c) => acc.flatMap((a) => leituras.get(c).map((l) => [...a, ...l])), [[]]);
  }
  if (!opcoes.length) {
    erros.push(`${h}: não está no CC-CEDICT`);
    continue;
  }
  const letras = semTons(p).replace(/[\s'’-]/g, '');
  const tons = tonsDe(p);
  const bate = opcoes.some((silabas) => {
    if (silabas.map((s) => s.replace(/\d/, '')).join('') !== letras) return false;
    // os tons escritos têm de bater com as sílabas que não são neutras (com a exceção de 一 e 不)
    const esperados = silabas.map((s, i) => ({ t: Number(s.at(-1)), c: [...h][i] }));
    const comTom = esperados.filter((e) => e.t !== 5);
    if (comTom.length !== tons.length && esperados.length !== tons.length) return false;
    let k = 0;
    for (const e of esperados) {
      if (e.t === 5) continue;
      const t = tons[k++];
      if (t === e.t) continue;
      if ((e.c === '一' || e.c === '不') && (t === 2 || t === 4)) continue;
      if (t === undefined) continue; // lido neutro na fala (ex.: 认识 rènshi)
      return false;
    }
    return true;
  });
  if (!bate) erros.push(`${h}: «${p}» não bate com o CC-CEDICT (${opcoes.map((s) => s.join(' ')).join(' / ')})`);
}

if (erros.length) {
  console.log(erros.join('\n'));
  process.exitCode = 1;
} else console.log(`✓ HSK 1: ${Object.keys(HSK1).length} palavras, todas com pinyin confirmado no CC-CEDICT`);
