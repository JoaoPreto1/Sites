// Transforma os dados abertos descarregados (dados/brutos) em ficheiros compactos (dados/gerados).
// Fontes: complete-hsk-vocabulary (MIT), Make Me a Hanzi (LGPL / Arphic), CC-CEDICT (CC BY-SA 4.0).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('../dados/', import.meta.url));
mkdirSync(`${raiz}gerados`, { recursive: true });
const guardar = (nome, dados) => {
  writeFileSync(`${raiz}gerados/${nome}`, JSON.stringify(dados));
  console.log('✓', nome, Array.isArray(dados) ? dados.length : Object.keys(dados).length);
};

// 1. Vocabulário HSK (novo HSK 3.0: níveis 1 a 6 e 7-9)
const hsk = JSON.parse(readFileSync(`${raiz}brutos/hsk.json`, 'utf8'));
const leituraPrincipal = {};
for (const linha of readFileSync(`${raiz}brutos/makemeahanzi.txt`, 'utf8').split('\n')) {
  if (!linha.trim()) continue;
  const c = JSON.parse(linha);
  if (c.pinyin?.[0]) leituraPrincipal[c.character] = c.pinyin[0];
}
const palavras = [];
const PARTICULAS = new Set(['了', '的', '着', '地', '得', '吧', '呢']);
for (const w of hsk) {
  const nivel = w.level.find((l) => l.startsWith('new-'));
  if (!nivel) continue;
  // a leitura principal: sem formas raras (“used in…”, “variant of…”, apelidos), a que tiver mais significados
  const rara = (f) => f.meanings.every((m) => /^(used in|variant of|see |surname|old variant|\(dialect\)|\(old\))/i.test(m));
  // nas partículas (e nas palavras que são sobretudo partículas: 吗, 啊, 嘛…), a leitura do dia a dia é a do tom neutro
  const neutra = (PARTICULAS.has(w.simplified) || w.pos?.[0] === 'y') && w.forms.find((f) => f.transcriptions.numeric.endsWith('5'));
  // leituras só literárias ou antigas (那 nuó «beautiful», 没 mò «drowned») ficam para trás
  const antiga = (f) => f.meanings.every((m) => /^\((literary|archaic|old|classical|dialect)\)|^(drowned|grain)/i.test(m));
  // num carácter sozinho, a leitura principal do Make Me a Hanzi desempata (年 nián «year», não «grain»)
  const principal = (f) => w.simplified.length === 1 && leituraPrincipal[w.simplified] === f.transcriptions.pinyin;
  const forma =
    neutra ||
    [...w.forms].sort((a, b) => Number(rara(a)) - Number(rara(b)) || Number(antiga(a)) - Number(antiga(b)) || Number(principal(b)) - Number(principal(a)) || b.meanings.length - a.meanings.length)[0];
  palavras.push({
    s: w.simplified,
    t: forma.traditional,
    p: forma.transcriptions.pinyin,
    n: forma.transcriptions.numeric,
    m: [forma, ...w.forms.filter((f) => f !== forma)].flatMap((f) => f.meanings).filter((m) => !/^(used in|variant of|see |surname)/i.test(m)).slice(0, 4),
    l: Number(nivel.split('-')[1]),
    f: w.frequency ?? 99999,
    c: forma.classifiers ?? [],
  });
}
palavras.sort((a, b) => a.l - b.l || a.f - b.f);
guardar('palavras.json', palavras);

// 2. Caracteres: decomposição, radical e etimologia
const caracteres = {};
for (const linha of readFileSync(`${raiz}brutos/makemeahanzi.txt`, 'utf8').split('\n')) {
  if (!linha.trim()) continue;
  const c = JSON.parse(linha);
  caracteres[c.character] = {
    p: c.pinyin,
    d: c.definition ?? '',
    dec: c.decomposition,
    r: c.radical,
    ...(c.etymology && { e: c.etymology }),
  };
}
guardar('caracteres.json', caracteres);

// 3. CC-CEDICT: [tradicional, simplificado, pinyin numérico, significados]
const cedict = [];
for (const linha of readFileSync(`${raiz}brutos/cedict/cedict_ts.u8`, 'utf8').split('\n')) {
  if (!linha || linha.startsWith('#')) continue;
  const m = linha.match(/^(\S+) (\S+) \[([^\]]+)\] \/(.+)\/\s*$/);
  if (m) cedict.push([m[1], m[2], m[3], m[4].split('/')]);
}
guardar('cedict.json', cedict);
