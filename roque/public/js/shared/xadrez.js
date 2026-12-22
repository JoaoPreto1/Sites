// Regras do xadrez, usadas no servidor (validar partidas) e no browser (tabuleiros).
// Casas de 0 (a1) a 63 (h8). Peças como 'wp' ou 'bk': cor e tipo (p n b r q k).

export const nomeCasa = (i) => 'abcdefgh'[i % 8] + (Math.floor(i / 8) + 1);
export const indice = (c) => 'abcdefgh'.indexOf(c[0]) + (Number(c[1]) - 1) * 8;
const outra = (cor) => (cor === 'w' ? 'b' : 'w');

const SALTOS = { n: [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]], k: [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]] };
const LINHAS = { b: [[1, 1], [1, -1], [-1, 1], [-1, -1]], r: [[1, 0], [-1, 0], [0, 1], [0, -1]] };
LINHAS.q = [...LINHAS.b, ...LINHAS.r];

export function inicial() {
  const casas = Array(64).fill(null);
  [...'rnbqkbnr'].forEach((t, i) => {
    casas[i] = `w${t}`;
    casas[i + 8] = 'wp';
    casas[i + 48] = 'bp';
    casas[i + 56] = `b${t}`;
  });
  return { casas, vez: 'w', roque: 'KQkq', passagem: null };
}

const anda = (i, dx, dy) => {
  const x = (i % 8) + dx;
  const y = Math.floor(i / 8) + dy;
  return x < 0 || x > 7 || y < 0 || y > 7 ? -1 : y * 8 + x;
};

export function atacada(casas, i, por) {
  const dy = por === 'w' ? -1 : 1;
  for (const dx of [-1, 1]) {
    const o = anda(i, dx, dy);
    if (o >= 0 && casas[o] === `${por}p`) return true;
  }
  for (const t of ['n', 'k']) if (SALTOS[t].some(([x, y]) => casas[anda(i, x, y)] === por + t)) return true;
  for (const t of ['b', 'r']) {
    for (const [x, y] of LINHAS[t]) {
      let o = anda(i, x, y);
      while (o >= 0 && !casas[o]) o = anda(o, x, y);
      if (o >= 0 && (casas[o] === por + t || casas[o] === `${por}q`)) return true;
    }
  }
  return false;
}

export const emXeque = (e, cor = e.vez) => atacada(e.casas, e.casas.indexOf(`${cor}k`), outra(cor));

// Lances possíveis sem confirmar se o rei fica em xeque
function candidatos(e) {
  const { casas, vez } = e;
  const lances = [];
  const junta = (de, para, promo) => lances.push(promo ? { de, para, promo } : { de, para });

  casas.forEach((peca, de) => {
    if (peca?.[0] !== vez) return;
    const t = peca[1];
    if (t === 'p') {
      const dy = vez === 'w' ? 1 : -1;
      const linha = Math.floor(de / 8);
      const poe = (para) => (Math.floor(para / 8) % 7 === 0 ? [...'qrbn'].forEach((p) => junta(de, para, p)) : junta(de, para));
      const um = anda(de, 0, dy);
      if (um >= 0 && !casas[um]) {
        poe(um);
        const dois = anda(um, 0, dy);
        if (linha === (vez === 'w' ? 1 : 6) && !casas[dois]) junta(de, dois);
      }
      for (const dx of [-1, 1]) {
        const o = anda(de, dx, dy);
        if (o >= 0 && (casas[o] ? casas[o][0] !== vez : o === e.passagem)) poe(o);
      }
      return;
    }
    if (SALTOS[t]) {
      for (const [x, y] of SALTOS[t]) {
        const o = anda(de, x, y);
        if (o >= 0 && casas[o]?.[0] !== vez) junta(de, o);
      }
    } else {
      for (const [x, y] of LINHAS[t]) {
        let o = anda(de, x, y);
        while (o >= 0 && !casas[o]) {
          junta(de, o);
          o = anda(o, x, y);
        }
        if (o >= 0 && casas[o][0] !== vez) junta(de, o);
      }
    }
    if (t === 'k' && !atacada(casas, de, outra(vez))) {
      const livre = (...cs) => cs.every((c) => !casas[c]);
      if (e.roque.includes(vez === 'w' ? 'K' : 'k') && livre(de + 1, de + 2) && !atacada(casas, de + 1, outra(vez))) junta(de, de + 2);
      if (e.roque.includes(vez === 'w' ? 'Q' : 'q') && livre(de - 1, de - 2, de - 3) && !atacada(casas, de - 1, outra(vez))) junta(de, de - 2);
    }
  });
  return lances;
}

export function aplicar(e, { de, para, promo }) {
  const casas = [...e.casas];
  const peca = casas[de];
  casas[de] = null;
  casas[para] = promo ? peca[0] + promo : peca;
  if (peca[1] === 'p' && para === e.passagem) casas[para + (peca[0] === 'w' ? -8 : 8)] = null;
  if (peca[1] === 'k' && Math.abs(para - de) === 2) {
    const [torre, destino] = para > de ? [de + 3, de + 1] : [de - 4, de - 1];
    casas[destino] = casas[torre];
    casas[torre] = null;
  }
  // Perde-se o direito ao roque quando o rei ou a torre saem do sítio, ou a torre é tomada
  const perde = { 0: 'Q', 7: 'K', 4: 'KQ', 56: 'q', 63: 'k', 60: 'kq' };
  const fora = (perde[de] ?? '') + (perde[para] ?? '');
  return {
    casas,
    vez: outra(e.vez),
    roque: [...e.roque].filter((c) => !fora.includes(c)).join(''),
    passagem: peca[1] === 'p' && Math.abs(para - de) === 16 ? (de + para) / 2 : null,
  };
}

export const legais = (e) => candidatos(e).filter((l) => !emXeque(aplicar(e, l), e.vez));

// Notação portuguesa: R rei, D dama, T torre, B bispo, C cavalo
const LETRA = { k: 'R', q: 'D', r: 'T', b: 'B', n: 'C' };
export const NOME = { p: 'peão', n: 'cavalo', b: 'bispo', r: 'torre', q: 'dama', k: 'rei' };

export function escrever(e, l, todos = legais(e)) {
  const t = e.casas[l.de][1];
  const toma = Boolean(e.casas[l.para]) || (t === 'p' && l.para === e.passagem);
  let s;
  if (t === 'k' && Math.abs(l.para - l.de) === 2) s = l.para > l.de ? 'O-O' : 'O-O-O';
  else if (t === 'p') s = (toma ? `${nomeCasa(l.de)[0]}x` : '') + nomeCasa(l.para) + (l.promo ? `=${LETRA[l.promo]}` : '');
  else {
    const rivais = todos.filter((o) => o.para === l.para && o.de !== l.de && e.casas[o.de][1] === t);
    let origem = '';
    if (rivais.length) {
      const [col, lin] = nomeCasa(l.de);
      if (!rivais.some((o) => nomeCasa(o.de)[0] === col)) origem = col;
      else origem = rivais.some((o) => nomeCasa(o.de)[1] === lin) ? col + lin : lin;
    }
    s = LETRA[t] + origem + (toma ? 'x' : '') + nomeCasa(l.para);
  }
  const depois = aplicar(e, l);
  if (emXeque(depois)) s += legais(depois).length ? '+' : '#';
  return s;
}

const PT = { R: 'k', D: 'q', T: 'r', B: 'b', C: 'n' };
const EN = { K: 'k', Q: 'q', R: 'r', B: 'b', N: 'n' };

function encontrar(e, texto, letras) {
  const todos = legais(e);
  const s = texto.replace(/[+#!?]+$/g, '').replace(/0/g, 'O');
  if (/^O-O(-O)?$/.test(s)) {
    const passo = s === 'O-O' ? 2 : -2;
    return todos.find((l) => e.casas[l.de][1] === 'k' && l.para - l.de === passo);
  }
  const m = s.match(/^([A-Z])?([a-h])?([1-8])?x?([a-h][1-8])(?:=?([A-Z]))?$/);
  if (!m || (m[1] && !letras[m[1]])) return undefined;
  const tipo = m[1] ? letras[m[1]] : 'p';
  const promo = m[5] ? letras[m[5]] : undefined;
  const servem = todos.filter((l) => {
    const c = nomeCasa(l.de);
    return e.casas[l.de][1] === tipo && nomeCasa(l.para) === m[4] && (!m[2] || c[0] === m[2]) && (!m[3] || c[1] === m[3]) && l.promo === promo;
  });
  return servem.length === 1 ? servem[0] : undefined;
}

// Lê uma partida escrita à mão ou copiada de um ficheiro PGN, em português ou inglês.
// Pára no primeiro lance impossível e diz qual foi.
export function lerPartida(texto) {
  const limpo = texto.replace(/\[[^\]]*\]/g, ' ').replace(/\{[^}]*\}/g, ' ').replace(/\([^)]*\)/g, ' ').replace(/\d+\.(\.\.)?/g, ' ').replace(/…/g, ' ');
  const palavras = limpo.split(/\s+/).filter((p) => p && !/^(1-0|0-1|1\/2-1\/2|½-½|\*|\.+|\$\d+)$/.test(p));
  const letras = palavras.some((p) => /^[NQK]|=[NQ]/.test(p)) ? EN : PT;
  let e = inicial();
  const lances = [];
  for (const p of palavras) {
    const l = encontrar(e, p, letras);
    if (!l) {
      const n = Math.floor(lances.length / 2) + 1;
      return { lances, estado: e, erro: `O lance ${n} das ${e.vez === 'w' ? 'brancas' : 'pretas'} (${p.slice(0, 12)}) não é possível nesta posição` };
    }
    lances.push({ uci: nomeCasa(l.de) + nomeCasa(l.para) + (l.promo ?? ''), san: escrever(e, l) });
    e = aplicar(e, l);
  }
  return { lances, estado: e, erro: null };
}

export const deUci = (u) => ({ de: indice(u), para: indice(u.slice(2)), ...(u[4] && { promo: u[4] }) });

// Posição depois de n lances (todos, se n não vier)
export const posicao = (ucis, n = ucis.length) => ucis.slice(0, n).reduce((e, u) => aplicar(e, deUci(u)), inicial());

// '1-0', '0-1', '½-½' ou null se a partida ainda não acabou no tabuleiro
export function desfecho(e) {
  if (legais(e).length) return null;
  return emXeque(e) ? (e.vez === 'w' ? '0-1' : '1-0') : '½-½';
}
