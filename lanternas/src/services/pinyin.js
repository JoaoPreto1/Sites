// Pinyin com números (hao3) para pinyin com acentos (hǎo), e utilidades de tons.
const MARCAS = {
  a: 'āáǎàa', e: 'ēéěèe', i: 'īíǐìi', o: 'ōóǒòo', u: 'ūúǔùu', ü: 'ǖǘǚǜü',
};

export function silaba(s) {
  const m = s.match(/^([a-zü:v]+)([1-5])$/i);
  if (!m) return s.replace(/u:|v/g, 'ü');
  let [, base, tom] = m;
  base = base.replace(/u:|v/gi, 'ü');
  const t = Number(tom) - 1;
  const lower = base.toLowerCase();
  // regra: a ou e levam o acento; em "ou" vai no o; senão na última vogal
  let idx = lower.search(/[ae]/);
  if (idx < 0 && lower.includes('ou')) idx = lower.indexOf('o');
  if (idx < 0) {
    for (let i = lower.length - 1; i >= 0; i--) if ('iouü'.includes(lower[i])) { idx = i; break; }
  }
  if (idx < 0) return base;
  const v = lower[idx];
  let marcada = MARCAS[v][t];
  if (base[idx] !== lower[idx]) marcada = marcada.toUpperCase();
  return base.slice(0, idx) + marcada + base.slice(idx + 1);
}

export const comAcentos = (numerico) =>
  numerico
    .split(/\s+/)
    .map(silaba)
    .join(' ');

// Tom de cada sílaba de um pinyin com acentos (5 = neutro)
export function tons(pinyin) {
  return pinyin
    .toLowerCase()
    .split(/[\s’'-]+/)
    .filter(Boolean)
    .map((s) => {
      for (const letras of Object.values(MARCAS)) for (let t = 0; t < 4; t++) if (s.includes(letras[t])) return t + 1;
      return 5;
    });
}

// Remove os acentos (para pesquisa)
export const semTons = (p) =>
  p.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ü/g, 'v').toLowerCase().replace(/[\s’']/g, '');
