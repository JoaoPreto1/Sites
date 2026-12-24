import { THREE, CALMO, NIVEIS, TOQUE, cam, mudarNivel, nivel } from './base.js';
import { corpo, irPara, mudarModo } from './corpo.js';
import { aoCarregar, ligarManche, ligarSubir, rato, retomar, soltar } from './entrada.js';
import { ligarSom, som, sopro } from './som.js';

const h = (tag, props = {}, ...filhos) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...filhos.flat().filter((x) => x !== undefined && x !== null && x !== false));
  return e;
};
export { h };

let D; let W; let raiz; let aberto = null; let foco = null; let pinos = []; let lista; let ficha; let mapa; let leituras; let perto; let aviso; let botaoModo; let botaoSom;
export const progressoPontos = { vistos: new Set(), aoMudar: () => {} };

export function dizer(texto) {
  aviso.textContent = texto;
  aviso.classList.add('ve');
  clearTimeout(dizer.t);
  dizer.t = setTimeout(() => aviso.classList.remove('ve'), 4200);
}

export function montarPainel(el, dados, mundo, { aoSair }) {
  D = dados; W = mundo; raiz = el;
  const modo = (m, nome) => h('button', { type: 'button', 'data-modo': m, 'aria-pressed': String(m === corpo.modo), onclick: () => trocar(m) }, nome);
  botaoModo = h('div', { class: 'cx modo', role: 'group', 'aria-label': 'Como te moves' }, modo('andar', D.modos.andar), modo('voar', D.modos.voar));

  lista = h('ul', {}, D.pontos.map((p) => h('li', { 'data-id': p.id }, h('button', { type: 'button', onclick: () => abrir(p.id) }, h('i', { 'aria-hidden': 'true' }), h('b', {}, p.nome), h('span', {}, p.tipo)))));
  const caderno = h('details', { class: 'cx lista rola', open: !TOQUE && innerHeight > 620 }, h('summary', {}, h('span', {}, D.lista.titulo), h('small', { 'data-conta': true })), h('p', {}, D.lista.sub), lista);

  mapa = h('canvas', { width: 300, height: 300, 'aria-hidden': 'true' });
  leituras = h('dl', {});
  const canto = h('div', { class: 'cx mapa' }, mapa, leituras);

  botaoSom = h('button', { type: 'button', 'aria-pressed': 'false', onclick: () => { ligarSom(!som.ligado); botaoSom.setAttribute('aria-pressed', String(som.ligado)); botaoSom.textContent = som.ligado ? 'Som ligado' : 'Som'; } }, 'Som');
  const qualidade = h('select', { 'aria-label': 'Qualidade da imagem', onchange: (e) => { mudarNivel(e.target.value); e.target.blur(); } }, NIVEIS.map((n) => h('option', { value: n, selected: n === nivel }, { leve: 'Imagem leve', media: 'Imagem média', alta: 'Imagem alta' }[n])));
  const extra = h('div', { class: 'cx extra' }, botaoSom, qualidade, h('button', { type: 'button', onclick: aoSair }, 'Sair'));

  const tecla = (k, t) => h('span', {}, h('kbd', {}, k), t);
  const ajuda = h('div', { class: 'cx teclas' });
  const pintarAjuda = () => ajuda.replaceChildren(tecla('W A S D', corpo.modo === 'voar' ? 'dirigir' : 'andar'), tecla('Rato', 'olhar'), tecla('Espaço', corpo.modo === 'voar' ? 'subir' : 'saltar'), corpo.modo === 'voar' ? tecla('C', 'descer') : tecla('Shift', 'correr'), tecla('E', 'ver de perto'), tecla('F', corpo.modo === 'voar' ? 'pousar' : 'voar'), ...(rato.preso ? [tecla('Esc', 'soltar o rato')] : []));
  pintarAjuda();

  perto = h('button', { type: 'button', class: 'perto', hidden: true, onclick: () => foco && abrir(foco.id) });
  aviso = h('p', { class: 'aviso', role: 'status' });
  ficha = h('section', { class: 'cx info rola', hidden: true, 'aria-labelledby': 'ficha-t' });
  const pinosEl = h('div', { class: 'pinos' });
  raiz.replaceChildren(h('div', { class: 'marca' }, h('p', { class: 'nome' }, D.nome), h('p', {}, D.frase)), pinosEl, botaoModo, caderno, ficha, canto, ajuda, extra, perto, aviso);
  if (!TOQUE) {
    raiz.append(h('i', { class: 'mira', 'aria-hidden': 'true' }), h('p', { class: 'clica' }, 'Clica para olhar com o rato'));
    rato.aoMudar = (preso) => { raiz.classList.toggle('preso', preso); pintarAjuda(); };
  }

  if (TOQUE) {
    const manche = h('div', { class: 'manche', 'aria-hidden': 'true' }, h('i'));
    const sobe = h('button', { type: 'button' }, 'Saltar');
    const desce = h('button', { type: 'button', hidden: true }, 'Descer');
    ligarManche(manche);
    ligarSubir(sobe, 1);
    ligarSubir(desce, -1);
    raiz.append(manche, h('div', { class: 'dedos' }, sobe, desce));
    ouvirModo.push((m) => { sobe.textContent = m === 'voar' ? 'Subir' : 'Saltar'; desce.hidden = m !== 'voar'; });
    raiz.classList.add('tel');
  }
  ouvirModo.push((m) => { for (const b of botaoModo.children) b.setAttribute('aria-pressed', String(b.dataset.modo === m)); pintarAjuda(); });
  corpo.aoMudar = (m) => ouvirModo.forEach((f) => f(m));
  corpo.aoMexer = () => { if (aberto) fechar(false); retomar(); };

  pinos = D.pontos.map((p) => {
    const w = W.pontos[p.id];
    const m = h('small');
    const b = h('button', { type: 'button', class: 'pino', tabindex: '-1', 'aria-hidden': 'true', onclick: () => abrir(p.id) }, h('b', {}, p.pino ?? p.nome, m));
    pinosEl.append(b);
    return { id: p.id, p, w, b, m, t: b.lastChild, larg: 0 };
  });
  aoCarregar('KeyE', () => { if (aberto) fechar(); else if (foco) abrir(foco.id); });
  aoCarregar('KeyF', () => trocar(corpo.modo === 'voar' ? 'andar' : 'voar'));
  aoCarregar('KeyM', () => botaoSom.click());
  aoCarregar('Escape', () => { if (aberto) fechar(); else return false; });
  desenharMapa();
  marcar();
}
const ouvirModo = [];

export function trocar(m) {
  if (aberto) { fechar(false); retomar(); }
  sopro({ freq: 500, ate: 1400, dura: 0.5, volume: 0.12 });
  mudarModo(m);
}

function marcar() {
  const v = progressoPontos.vistos;
  for (const li of lista.children) li.classList.toggle('visto', v.has(li.dataset.id));
  raiz.querySelector('[data-conta]').textContent = `${D.pontos.filter((p) => v.has(p.id)).length} de ${D.pontos.length}`;
}
export const refazerProgresso = marcar;

export function abrir(id, { viajar = true } = {}) {
  const p = D.pontos.find((x) => x.id === id);
  if (!p) return;
  if (aberto) W.pontos[aberto]?.aoFechar?.();
  soltar();
  aberto = id;
  const w = W.pontos[id];
  const acoes = p.acoes.map((a) => h('button', {
    type: 'button',
    onclick: async (e) => {
      const b = e.currentTarget;
      const r = await w.acoes?.[a.id]?.(b);
      if (typeof r === 'string') b.textContent = r;
    },
  }, a.texto));
  if (p.ligacao) acoes.unshift(h('a', { href: p.ligacao.url, target: '_blank', rel: 'noopener' }, p.ligacao.texto));
  const zona = h('div', { class: 'propria' });
  ficha.replaceChildren(
    h('button', { type: 'button', class: 'x', 'aria-label': 'Fechar', onclick: () => fechar() }, '×'),
    h('h2', { id: 'ficha-t', tabindex: '-1' }, p.titulo), h('p', { class: 's' }, p.sub), ...p.texto.map((t) => h('p', {}, t)),
    p.factos?.length ? h('dl', {}, p.factos.map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, b)))) : '',
    zona, h('div', { class: 'fb' }, acoes), p.fonte ? h('p', { class: 'fonte' }, p.fonte) : '',
  );
  w.zona?.(zona, p);
  ficha.hidden = false;
  ficha.scrollTop = 0;
  raiz.classList.add('com-ficha');
  if (TOQUE || innerWidth < 760) raiz.querySelector('.lista').open = false;
  ficha.querySelector('h2').focus({ preventScroll: true });
  if (!progressoPontos.vistos.has(id)) {
    progressoPontos.vistos.add(id);
    marcar();
    progressoPontos.aoMudar(id);
  }
  if (viajar) irPara(typeof w.vista === 'function' ? w.vista() : w.vista, () => { if (aberto === id) w.aoAbrir?.(); });
  else w.aoAbrir?.();
}

export function fechar(comFoco = true) {
  if (!aberto) return;
  W.pontos[aberto]?.aoFechar?.();
  const li = lista.querySelector(`[data-id="${aberto}"] button`);
  aberto = null;
  ficha.hidden = true;
  raiz.classList.remove('com-ficha');
  if (comFoco) (li?.offsetParent ? li : raiz.querySelector('summary')).focus({ preventScroll: true });
  if (comFoco) retomar();
}
export const pinoEm = (x, y) => pinos.find((q) => { if (!q.b.classList.contains('ve')) return false; const c = q.b.getBoundingClientRect(); return x > c.left - 12 && x < c.right + 12 && y > c.top - 12 && y < c.bottom + 12; })?.id;
export const fichaAberta = () => aberto;

const v = new THREE.Vector3();
let espera = 0; let desvio = 0;
export function atualizarPainel(dt) {
  const L = innerWidth; const A = innerHeight;
  // no telemóvel a ficha tapa a metade de baixo, por isso a imagem sobe
  const alvo = aberto && L < 760 && A > L ? 0.21 : 0;
  if (desvio !== alvo) {
    desvio = CALMO || Math.abs(alvo - desvio) < 0.002 ? alvo : desvio + (alvo - desvio) * Math.min(1, dt * 5);
    if (desvio) cam.setViewOffset(L, A, 0, A * desvio, L, A); else cam.clearViewOffset();
  }
  const postos = [];
  let melhor = null; let melhorD = Infinity;
  const ordem = pinos.map((q) => { q.d = cam.position.distanceTo(q.w.pino); return q; }).sort((a, b) => a.d - b.d);
  // as etiquetas não passam por baixo da lista nem do mapa
  const tapa = [raiz.querySelector('.lista'), raiz.querySelector('.mapa'), raiz.querySelector('.extra')].map((e) => e.getBoundingClientRect());
  for (const q of ordem) {
    v.copy(q.w.pino).project(cam);
    const x = (v.x * 0.5 + 0.5) * L; const y = (-v.y * 0.5 + 0.5) * A;
    const ver = !aberto && v.z < 1 && q.d < (q.w.ver ?? W.ver ?? Infinity) && x > 70 && x < L - 70 && y > (TOQUE ? 120 : 84) && y < A - (TOQUE ? 190 : 110) && (q.w.visivel?.() ?? true) && !tapa.some((c) => x > c.left - 76 && x < c.right + 76 && y - 72 < c.bottom && y > c.top - 6);
    const cabe = ver && !postos.some((o) => Math.abs(o[0] - x) < (TOQUE ? 120 : 170) && Math.abs(o[1] - y) < 46);
    q.b.classList.toggle('ve', cabe);
    if (cabe) { postos.push([x, y]); q.b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`; }
    const ao = Math.hypot(q.w.pino.x - corpo.pos.x, q.w.pino.z - corpo.pos.z);
    if (ao < (q.w.alcance ?? W.alcance) && ao < melhorD && (corpo.modo === 'andar' || Math.abs(corpo.pos.y - q.w.pino.y) < W.alcance * 1.5)) { melhor = q; melhorD = ao; }
  }
  if (aberto) melhor = null;
  if (melhor !== foco) {
    foco = melhor;
    perto.hidden = !foco;
    if (foco) perto.replaceChildren(...(TOQUE ? [] : [h('kbd', {}, 'E')]), `Ver de perto: ${foco.p.nome}`);
  }
  espera -= dt;
  if (espera > 0) return;
  espera = 0.2;
  for (const q of ordem) q.m.textContent = W.distancia(q.d);
  const l = W.medidas(corpo.modo);
  if (leituras.childElementCount !== l.length * 1) leituras.replaceChildren(...l.map(() => h('div', {}, h('dt'), h('dd'))));
  l.forEach(([a, b], i) => { leituras.children[i].firstChild.textContent = a; leituras.children[i].lastChild.textContent = b; });
  ponto();
}

// ── Mapa pequeno, desenhado uma vez a partir do próprio terreno
let fundo;
function desenharMapa() {
  const m = W.mapa; const n = 300;
  fundo = document.createElement('canvas');
  fundo.width = fundo.height = n;
  const x = fundo.getContext('2d');
  m.desenhar(x, n, (a) => ((a - m.cx) / m.tam + 0.5) * n, (b) => ((b - m.cz) / m.tam + 0.5) * n, n / m.tam);
}
export function mapaDeAlturas(x, n, m, cor, altura, relevo = 1.4) {
  const q = 150; const d = x.createImageData(q, q); const H = new Float32Array(q * q);
  for (let j = 0; j < q; j++) for (let i = 0; i < q; i++) H[j * q + i] = altura(m.cx + (i / q - 0.5) * m.tam, m.cz + (j / q - 0.5) * m.tam);
  const c = new THREE.Color();
  for (let j = 0; j < q; j++) {
    for (let i = 0; i < q; i++) {
      const a = H[j * q + i]; const k = (j * q + i) * 4;
      cor(c, a);
      const s = 1 - Math.max(-0.45, Math.min(0.45, ((H[j * q + Math.min(q - 1, i + 1)] - a + (H[Math.min(q - 1, j + 1) * q + i] - a)) / (m.tam / q)) * relevo));
      d.data[k] = c.r * 255 * s; d.data[k + 1] = c.g * 255 * s; d.data[k + 2] = c.b * 255 * s; d.data[k + 3] = 255;
    }
  }
  const t = document.createElement('canvas');
  t.width = t.height = q;
  t.getContext('2d').putImageData(d, 0, 0);
  x.drawImage(t, 0, 0, n, n);
}
const dir = new THREE.Vector3();
function ponto() {
  const n = 300; const m = W.mapa; const x = mapa.getContext('2d');
  x.drawImage(fundo, 0, 0);
  const s = corpo.parado || corpo.viagem ? cam.position : corpo.pos;
  const X = (a) => Math.min(284, Math.max(16, ((a - m.cx) / m.tam + 0.5) * n));
  const Z = (b) => Math.min(284, Math.max(16, ((b - m.cz) / m.tam + 0.5) * n));
  for (const q of pinos) { x.fillStyle = progressoPontos.vistos.has(q.id) ? m.visto : '#fff'; x.beginPath(); x.arc(X(q.w.pino.x), Z(q.w.pino.z), 5, 0, 7); x.fill(); }
  cam.getWorldDirection(dir);
  const a = X(s.x); const b = Z(s.z); const an = Math.atan2(dir.z, dir.x);
  x.fillStyle = '#ffffff66';
  x.beginPath(); x.moveTo(a, b); x.arc(a, b, 58, an - 0.5, an + 0.5); x.fill();
  x.fillStyle = '#e8502a'; x.strokeStyle = '#fff'; x.lineWidth = 4;
  x.beginPath(); x.arc(a, b, 10, 0, 7); x.stroke(); x.fill();
}
export { CALMO };
