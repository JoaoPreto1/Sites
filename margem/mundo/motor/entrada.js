// Teclado, rato e dedos. Quem anda lê daqui o que a pessoa quer fazer.
export const quer = { frente: 0, lado: 0, sobe: 0, corre: false, salta: false, rodaX: 0, rodaY: 0 };
const teclas = new Set();
const ouvintes = {};
export const aoCarregar = (codigo, f) => { ouvintes[codigo] = f; };
let ativo = false;
export const ligarEntrada = (v) => { ativo = v; if (!v) largar(); };
let manche = [0, 0];
let botaoSobe = 0;

function largar() { teclas.clear(); manche = [0, 0]; botaoSobe = 0; }
const aEscrever = (e) => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
const JOGO = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight', 'KeyC']);

addEventListener('keydown', (e) => {
  if (!ativo || aEscrever(e) || e.ctrlKey || e.metaKey || e.altKey) return;
  // num botão, o espaço carrega nele
  if (e.code === 'Space' && e.target.closest?.('button, a, summary')) return;
  if (ouvintes[e.code] && !e.repeat) { if (ouvintes[e.code](e) !== false) e.preventDefault(); return; }
  if (!JOGO.has(e.code)) return;
  if (e.target.closest?.('.rola') && e.code.startsWith('Arrow')) return;
  e.preventDefault();
  if (e.code === 'Space' && !e.repeat) quer.salta = true;
  teclas.add(e.code);
});
addEventListener('keyup', (e) => teclas.delete(e.code));
addEventListener('blur', largar);

const t = (...c) => (c.some((k) => teclas.has(k)) ? 1 : 0);
export function lerEntrada(dt) {
  quer.frente = t('KeyW', 'ArrowUp') - t('KeyS', 'ArrowDown') + manche[1];
  quer.lado = t('KeyD') - t('KeyA') + manche[0];
  quer.sobe = t('Space') - t('KeyC') + botaoSobe;
  quer.corre = teclas.has('ShiftLeft') || teclas.has('ShiftRight') || Math.hypot(...manche) > 0.95;
  // as setas dos lados rodam o olhar, para se poder andar só com o teclado
  quer.rodaX += (t('ArrowLeft') - t('ArrowRight')) * dt * 1.7;
}
export const mexeu = () => Math.abs(quer.frente) + Math.abs(quer.lado) + Math.abs(quer.sobe) > 0.05 || quer.salta;

// Arrastar no ecrã roda o olhar; um toque sem arrastar escolhe o que lá está
export function ligarEcra(canvas, aoTocar) {
  let id = null; let x = 0; let y = 0; let d = 0; let t0 = 0;
  canvas.addEventListener('pointerdown', (e) => {
    if (!ativo || id !== null) return;
    id = e.pointerId; x = e.clientX; y = e.clientY; d = 0; t0 = performance.now();
    canvas.setPointerCapture(id);
    canvas.classList.add('a-olhar');
  });
  canvas.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return;
    const dx = e.clientX - x; const dy = e.clientY - y;
    x = e.clientX; y = e.clientY; d += Math.abs(dx) + Math.abs(dy);
    const s = e.pointerType === 'touch' ? 0.0062 : 0.0036;
    quer.rodaX += dx * s;
    quer.rodaY += dy * s;
  });
  const fim = (e) => {
    if (e.pointerId !== id) return;
    id = null;
    canvas.classList.remove('a-olhar');
    if (e.type === 'pointerup' && d < 9 && performance.now() - t0 < 450) aoTocar(e.clientX, e.clientY);
  };
  canvas.addEventListener('pointerup', fim);
  canvas.addEventListener('pointercancel', fim);
}

export function ligarManche(el) {
  const bola = el.firstElementChild;
  let id = null;
  const mover = (e) => {
    const r = el.getBoundingClientRect();
    const raio = r.width / 2;
    let a = (e.clientX - r.left - raio) / (raio * 0.72);
    let b = (e.clientY - r.top - raio) / (raio * 0.72);
    const l = Math.hypot(a, b);
    if (l > 1) { a /= l; b /= l; }
    manche = [a, -b];
    bola.style.transform = `translate(${a * raio * 0.55}px, ${b * raio * 0.55}px)`;
  };
  el.addEventListener('pointerdown', (e) => { id = e.pointerId; el.setPointerCapture(id); mover(e); e.preventDefault(); });
  el.addEventListener('pointermove', (e) => { if (e.pointerId === id) mover(e); });
  const fim = (e) => { if (e.pointerId === id) { id = null; manche = [0, 0]; bola.style.transform = ''; } };
  el.addEventListener('pointerup', fim);
  el.addEventListener('pointercancel', fim);
}
export function ligarSubir(el, valor) {
  const v = (n) => (e) => { botaoSobe = n; if (n > 0) quer.salta = true; e.preventDefault(); };
  el.addEventListener('pointerdown', v(valor));
  for (const f of ['pointerup', 'pointercancel', 'pointerleave']) el.addEventListener(f, () => { botaoSobe = 0; });
  // com o teclado ou um leitor de ecrã, o botão dá um impulso curto
  el.addEventListener('keydown', (e) => { if (e.code === 'Enter' || e.code === 'Space') { v(valor)(e); setTimeout(() => { botaoSobe = 0; }, 350); } });
}
