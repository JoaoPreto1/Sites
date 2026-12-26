// Teclado, rato e toque, resumidos em: andar (x, z), correr, olhar (dx, dy) e agir
export class Controlos {
  constructor(tela, toque) {
    this.tela = tela; this.teclas = new Set(); this.dx = this.dy = 0; this.manipulo = { x: 0, y: 0 }; this.correrToque = false; this.devagarToque = false; this.toque = toque; this.sens = 1; this.ativo = false; this.aoTecla = () => {}; this.aoPrender = () => {}; const fim = (this.fim = new AbortController()), ouve = (alvo, ev, f) => alvo.addEventListener(ev, f, { signal: fim.signal });
    ouve(window, 'keydown', (e) => { if (e.target.closest?.('input,select')) return; if (!e.repeat) this.aoTecla(e); if (this.ativo) { this.teclas.add(e.code); if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); } });
    ouve(window, 'keyup', (e) => { this.teclas.delete(e.code); this.aoLargar?.(e); });
    ouve(window, 'blur', () => { this.teclas.clear(); this.arrasta = null; });
    // Só avisa quando foi o jogador a largar o rato, não quando o jogo o largou para abrir um papel
    ouve(document, 'pointerlockchange', () => { const nosso = !this.preso && this.largado; this.largado = false; if (!nosso) this.aoPrender(this.preso); });
    ouve(window, 'mousemove', (e) => { if (!this.ativo) return; if (this.preso || this.arrasta === 'rato') { this.dx += e.movementX; this.dy += e.movementY; } });
    tela.addEventListener('mousedown', () => { if (!this.ativo || this.toque) return; if (this.preso) this.aoClique?.(); else { this.arrasta = 'rato'; this.prender(); } });
    ouve(window, 'mouseup', () => { if (this.arrasta === 'rato') this.arrasta = null; });
    let id = null, px = 0, py = 0;
    tela.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' || id !== null) return; id = e.pointerId; px = e.clientX; py = e.clientY; });
    ouve(window, 'pointermove', (e) => { if (e.pointerId !== id) return; if (this.ativo) { this.dx += (e.clientX - px) * 2.4; this.dy += (e.clientY - py) * 2.4; } px = e.clientX; py = e.clientY; });
    for (const t of ['pointerup', 'pointercancel']) ouve(window, t, (e) => { if (e.pointerId === id) id = null; });
  }
  desligar() { this.soltar(); this.fim.abort(); }
  get preso() { return document.pointerLockElement === this.tela; }
  prender() { if (this.toque) return; try { this.tela.requestPointerLock()?.catch?.(() => {}); } catch { /* o arrastar com o rato continua a funcionar */ } }
  soltar() { if (this.preso) { this.largado = true; document.exitPointerLock(); } }
  ligarManipulo(base) {
    const bola = base.firstElementChild; let id = null;
    const mover = (e) => { const r = base.getBoundingClientRect(), m = r.width / 2; let x = (e.clientX - r.left - m) / m, y = (e.clientY - r.top - m) / m; const d = Math.hypot(x, y); if (d > 1) { x /= d; y /= d; } this.manipulo = { x, y }; bola.style.transform = `translate(${x * m * 0.6}px,${y * m * 0.6}px)`; };
    const op = { signal: this.fim.signal };
    base.addEventListener('pointerdown', (e) => { id = e.pointerId; base.setPointerCapture(id); mover(e); }, op);
    base.addEventListener('pointermove', (e) => { if (e.pointerId === id) mover(e); }, op);
    for (const t of ['pointerup', 'pointercancel']) base.addEventListener(t, (e) => { if (e.pointerId !== id) return; id = null; this.manipulo = { x: 0, y: 0 }; bola.style.transform = ''; }, op);
  }
  ler(dt) {
    const t = (...k) => (k.some((c) => this.teclas.has(c)) ? 1 : 0);
    let x = t('KeyD') - t('KeyA') + this.manipulo.x, z = t('KeyS', 'ArrowDown') - t('KeyW', 'ArrowUp') + this.manipulo.y; const d = Math.hypot(x, z); if (d > 1) { x /= d; z /= d; }
    const s = 0.0021 * this.sens, r = { x, z, correr: !!t('ShiftLeft', 'ShiftRight') || this.correrToque, devagar: !!t('KeyC') || this.devagarToque, yaw: -this.dx * s + (t('ArrowLeft') - t('ArrowRight')) * 1.9 * dt * this.sens, pitch: -this.dy * s };
    this.dx = this.dy = 0; return r;
  }
}
