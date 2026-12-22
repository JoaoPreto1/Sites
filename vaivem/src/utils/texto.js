const ABREVIATURAS = {
  r: 'rua', av: 'avenida', avd: 'avenida', pc: 'praca', pca: 'praca', prc: 'praca', tv: 'travessa', trav: 'travessa',
  lg: 'largo', lgo: 'largo', cc: 'calcada', calc: 'calcada', esc: 'escadas', al: 'alameda', bc: 'beco', dr: 'doutor',
  eng: 'engenheiro', prof: 'professor', sta: 'santa', sto: 'santo', s: 'sao', d: 'dom', gen: 'general', est: 'estacao',
};

export const semAcentos = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export const slug = (t) => semAcentos(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// "Av. da Boavista" e "avenida boavista" dão as mesmas palavras
export const palavras = (t) =>
  semAcentos(t)
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((p) => ABREVIATURAS[p] ?? p);

export const LIGACAO = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'a', 'o', 'as', 'os']);

// Distância de edição, a desistir logo que passe do máximo
export function distancia(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let antes = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const linha = [i];
    let menor = i;
    for (let j = 1; j <= b.length; j++) {
      linha[j] = Math.min(antes[j] + 1, linha[j - 1] + 1, antes[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      menor = Math.min(menor, linha[j]);
    }
    if (menor > max) return max + 1;
    antes = linha;
  }
  return antes[b.length];
}
