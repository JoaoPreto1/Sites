import { HORA_CERTA, MELODIA, VOLTAS } from './historia.js';
import { tela } from './util.js';

const el = (tag, classe, texto) => { const e = document.createElement(tag); if (classe) e.className = classe; if (texto) e.textContent = texto; return e; };
const botao = (texto, classe, acao) => { const b = el('button', `botao ${classe}`, texto); b.type = 'button'; b.addEventListener('click', acao); return b; };
const TECLAS = ['dó', 'ré', 'mi', 'fá', 'sol', 'lá', 'si'];

// Relógio e cravo. Tal como no restauro, o tempo continua a passar atrás de ti.
export class Enigma {
  constructor(raiz, som, aoFechar) { this.raiz = raiz; this.som = som; this.aoFechar = aoFechar; this.aberto = false; this.espreitar = false; }
  montar(titulo, nota, objeto, extra) {
    this.aberto = true; this.raiz.hidden = false; this.raiz.className = 'restauro';
    this.nota = el('p', 'restauro-nota', nota); this.nota.setAttribute('role', 'status');
    const olhar = botao('Olhar para trás', '', () => {}); olhar.append(el('span', 'tecla', ' (Espaço)'));
    const espreita = (v) => (e) => { e.preventDefault(); this.espreitar = v; if (v) olhar.setPointerCapture?.(e.pointerId); };
    olhar.addEventListener('pointerdown', espreita(true)); olhar.addEventListener('pointerup', espreita(false)); olhar.addEventListener('pointercancel', espreita(false));
    const acoes = el('div', 'restauro-acoes'), lado = el('div', 'restauro-lado'), caixa = el('div', 'restauro-caixa'); acoes.append(...extra, olhar, botao('Afastar-te', 'fraco', () => this.fechar()));
    lado.append(el('h2', '', titulo), this.nota, acoes); caixa.append(objeto, lado); this.raiz.replaceChildren(caixa);
  }
  relogio(aoCerto) {
    let h = 11, m = 25; const c = tela(520, 520, () => {}); c.className = 'relogio'; c.setAttribute('role', 'img');
    const pintar = () => {
      const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 260, 260); g.clearRect(-260, -260, 520, 520);
      const d = g.createRadialGradient(-60, -80, 20, 0, 0, 260); d.addColorStop(0, '#e9e2cb'); d.addColorStop(1, '#8d8060'); g.fillStyle = '#2a1a0c'; g.beginPath(); g.arc(0, 0, 256, 0, 7); g.fill(); g.fillStyle = d; g.beginPath(); g.arc(0, 0, 236, 0, 7); g.fill();
      g.fillStyle = g.strokeStyle = '#1b1510'; g.font = '40px Bodoni, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((n, i) => { const a = (i / 6) * Math.PI; g.save(); g.translate(Math.sin(a) * 190, -Math.cos(a) * 190); g.rotate(a); g.fillText(n, 0, 0); g.restore(); });
      for (let i = 0; i < 60; i++) { const a = (i / 30) * Math.PI; g.lineWidth = i % 5 ? 1.5 : 5; g.beginPath(); g.moveTo(Math.sin(a) * 218, -Math.cos(a) * 218); g.lineTo(Math.sin(a) * 230, -Math.cos(a) * 230); g.stroke(); }
      for (const [a, l, w] of [[((h % 12) + m / 60) / 6 * Math.PI, 118, 13], [(m / 30) * Math.PI, 182, 8]]) { g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(-Math.sin(a) * 26, Math.cos(a) * 26); g.lineTo(Math.sin(a) * l, -Math.cos(a) * l); g.stroke(); }
      g.beginPath(); g.arc(0, 0, 14, 0, 7); g.fill(); c.setAttribute('aria-label', `Relógio a marcar ${h} horas e ${m} minutos`);
    };
    const mexer = (dh, dm) => { h = ((h + dh + 11) % 12) + 1; m = (m + dm + 60) % 60; this.som.tique(); this.nota.textContent = `${h} h ${String(m).padStart(2, '0')}`; pintar(); };
    pintar();
    this.montar('O relógio parado', 'Os ponteiros mexem-se. O pêndulo não.', c, [
      botao('Hora: avançar', '', () => mexer(1, 0)), botao('Hora: recuar', '', () => mexer(-1, 0)), botao('Minutos: avançar', '', () => mexer(0, 5)), botao('Minutos: recuar', '', () => mexer(0, -5)),
      botao('Abrir a caixa', 'largo', () => { if (h === HORA_CERTA.h && m === HORA_CERTA.m) { this.fechar(); aoCerto(); } else { this.som.trancada(); this.nota.textContent = 'A caixa não abre. Não é esta a hora.'; } }),
    ]); this.raiz.querySelector('button').focus();
  }
  cravo(aoCerto, aoErro) {
    let feito = []; const t = el('div', 'cravo');
    for (const n of TECLAS) t.append(botao(n, 'tecla-cravo', () => {
      this.som.cravo(n); feito.push(n);
      if (MELODIA[feito.length - 1] !== n) { feito = []; this.nota.textContent = 'Não é assim. Alguém na sala suspirou.'; aoErro(); return; }
      this.nota.textContent = feito.join(', '); if (feito.length === MELODIA.length) { t.querySelectorAll('button').forEach((b) => { b.disabled = true; }); setTimeout(() => { if (this.aberto) { this.fechar(); aoCerto(); } }, 700); }
    }));
    this.montar('O cravo', 'Falta-lhe a cantiga. São cinco notas.', t, []); t.querySelector('button').focus();
  }
  torneiras(aoCerto) {
    const v = [1, 1, 1], t = el('div', 'torneiras');
    const nomes = ['Poente', 'Meio', 'Nascente'], pintar = (b, i) => { b.firstChild.style.transform = `rotate(${v[i] * 90}deg)`; b.lastChild.textContent = `${nomes[i]}: ${v[i]}`; b.setAttribute('aria-label', `Torneira ${['do poente', 'do meio', 'do nascente'][i]}, ${v[i]} voltas`); };
    nomes.forEach((n, i) => {
      const b = botao('', 'torneira', () => { v[i] = (v[i] + 1) % 5; pintar(b, i); this.som.tique(); this.nota.textContent = v[i] ? 'A água mexe-se lá em baixo.' : 'Fechada.'; });
      b.append(tela(200, 200, (g) => { g.translate(100, 100); g.strokeStyle = '#6b7078'; g.lineWidth = 20; g.beginPath(); g.arc(0, 0, 78, 0, 7); g.stroke(); g.strokeStyle = '#868c95'; g.lineWidth = 14; for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -74); g.stroke(); } g.fillStyle = '#b5482c'; g.beginPath(); g.arc(0, -78, 13, 0, 7); g.fill(); g.fillStyle = '#3a3e45'; g.beginPath(); g.arc(0, 0, 22, 0, 7); g.fill(); }), el('span', '')); pintar(b, i); t.append(b);
    });
    this.montar('As três torneiras', 'Cada clique dá uma volta. Depois da quarta, fecha.', t, [botao('Abrir o ralo', 'largo', () => { if (v.every((n, i) => n === VOLTAS[i])) { this.fechar(); aoCerto(); } else { this.som.trancada(); this.nota.textContent = 'A água sobe em vez de descer. Não são estas as voltas.'; } })]); t.querySelector('button').focus();
  }
  fechar() { if (!this.aberto) return; this.aberto = false; this.espreitar = false; this.raiz.hidden = true; this.raiz.replaceChildren(); this.aoFechar(); }
}
