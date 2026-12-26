import { PECAS, NOMES, NOME_CERTO } from './historia.js';
import { PUZZLE } from './azulejos.js';
import { tela } from './util.js';

const el = (tag, classe, texto) => { const e = document.createElement(tag); if (classe) e.className = classe; if (texto) e.textContent = texto; return e; };

const comTecla = (classe, texto, tecla) => { const b = el('button', classe, texto); b.append(el('span', 'tecla', ` (${tecla})`)); return b; };

// Mesa de restauro: escolhe-se uma peça, roda-se e coloca-se no sítio
export class Restauro {
  constructor(raiz, som, aoFechar) { this.raiz = raiz; this.som = som; this.aoFechar = aoFechar; this.aberto = false; this.espreitar = false; }
  abrir(n, painel, feitas, { aoColocar, aoNome }) {
    this.aberto = true; this.n = n; this.feitas = feitas; this.giros = {}; this.sel = null; this.aoColocar = aoColocar; this.aoNome = aoNome; this.painel = painel;
    const lado = 180, k = lado / PUZZLE.peca;
    const fundo = tela(lado * 4, lado * 5, (g) => { painel.grande ??= painel.inteira(2048); g.drawImage(painel.vazio ? (painel.grandeVazia ??= painel.inteira(2048, true)) : painel.grande, -PUZZLE.x * k, -PUZZLE.y * k, 2048 * k, 1024 * k); });
    this.raiz.replaceChildren(); this.raiz.hidden = false; this.raiz.className = 'restauro';
    const caixa = el('div', 'restauro-caixa'); this.grelha = el('div', 'restauro-grelha');
    const pecas = PECAS[n];
    for (let i = 0; i < 20; i++) {
      const p = pecas.find((q) => q.celula === i), c = el(p ? 'button' : 'div', 'celula'), x = i % 4, y = Math.floor(i / 4);
      const img = tela(lado, lado, (g) => g.drawImage(fundo, -x * lado, -y * lado)); c.append(img);
      if (p) { c.type = 'button'; c.dataset.celula = i; c.setAttribute('aria-label', `Falha na linha ${y + 1}, coluna ${x + 1}`); if (feitas.includes(p.id)) this.fixar(c, i); else { c.classList.add('falha'); c.addEventListener('click', () => this.colocar(c, i)); } }
      this.grelha.append(c);
    }
    this.lado = el('div', 'restauro-lado'); this.titulo = el('h2', '', `Painel ${n}`); this.nota = el('p', 'restauro-nota', 'Escolhe uma peça, roda-a e põe-na no sítio.'); this.nota.setAttribute('role', 'status');
    this.tabuleiro = el('div', 'tabuleiro');
    const acoes = el('div', 'restauro-acoes'); const rodar = comTecla('botao', 'Rodar', 'R'); rodar.type = 'button'; rodar.addEventListener('click', () => this.rodar());
    const olhar = comTecla('botao', 'Olhar para trás', 'Espaço'); olhar.type = 'button';
    const espreita = (v) => (e) => { e.preventDefault(); this.espreitar = v; if (v) olhar.setPointerCapture?.(e.pointerId); };
    olhar.addEventListener('pointerdown', espreita(true)); olhar.addEventListener('pointerup', espreita(false)); olhar.addEventListener('pointercancel', espreita(false));
    const sair = comTecla('botao fraco', 'Afastar-te', 'Esc'); sair.type = 'button'; sair.addEventListener('click', () => this.fechar());
    acoes.append(rodar, olhar, sair); this.acoes = acoes; this.lado.append(this.titulo, this.nota, this.tabuleiro, acoes); caixa.append(this.grelha, this.lado); this.raiz.append(caixa); this.pecas(); this.verFim();
    (this.tabuleiro.querySelector('button') ?? sair).focus();
  }
  fixar(c, celula) { c.replaceChildren(this.painel.peca(celula)); c.classList.remove('falha', 'erro'); c.classList.add('certa'); }
  pecas() {
    this.tabuleiro.replaceChildren();
    for (const p of PECAS[this.n]) {
      if (this.feitas.includes(p.id) || !this.tenho?.includes(p.id)) continue;
      this.giros[p.id] ??= p.giro; const b = el('button', 'peca' + (this.sel === p.id ? ' escolhida' : '')); b.type = 'button'; b.dataset.id = p.id; b.setAttribute('aria-label', `Peça ${PECAS[this.n].indexOf(p) + 1}`); b.setAttribute('aria-pressed', String(this.sel === p.id));
      const c = this.painel.peca(p.celula); c.style.transform = `rotate(${this.giros[p.id] * 90}deg)`; b.append(c);
      b.addEventListener('click', () => { if (this.sel === p.id) this.rodar(); else { this.sel = p.id; this.som.azulejo(false); this.pecas(); this.tabuleiro.querySelector('.escolhida')?.focus(); } });
      this.tabuleiro.append(b);
    }
  }
  rodar() {
    if (!this.sel) { this.nota.textContent = 'Primeiro escolhe uma peça.'; return; }
    this.giros[this.sel] = this.giros[this.sel] + 1; const b = this.tabuleiro.querySelector(`[data-id="${this.sel}"] canvas`); if (b) b.style.transform = `rotate(${this.giros[this.sel] * 90}deg)`; this.som.azulejo(false);
  }
  colocar(c, celula) {
    const p = PECAS[this.n].find((q) => q.id === this.sel);
    if (!p) { this.nota.textContent = 'Primeiro escolhe uma peça.'; return; }
    if (p.celula !== celula || this.giros[p.id] % 4) { this.som.azulejo(false); this.nota.textContent = p.celula === celula ? 'É aqui, mas a peça está virada.' : 'Esta peça não é daqui.'; c.classList.remove('erro'); void c.offsetWidth; c.classList.add('erro'); return; }
    this.feitas.push(p.id); this.sel = null; this.som.azulejo(true); this.fixar(c, celula); c.replaceWith(Object.assign(c.cloneNode(false), { disabled: true })); const nova = this.grelha.querySelector(`[data-celula="${celula}"]`); nova.append(this.painel.peca(celula));
    this.nota.textContent = 'Encaixou.'; this.pecas(); this.aoColocar(this.feitas); this.verFim();
  }
  verFim() {
    if (this.feitas.length < PECAS[this.n].length) { if (!this.tabuleiro.children.length) this.nota.textContent = 'Ainda faltam peças. Procura-as pela casa.'; return; }
    if (this.n !== 7) return;
    [...this.grelha.children].forEach((c, i) => c.replaceChildren(this.painel.peca(i))); this.grelha.classList.add('inteira');
    this.titulo.textContent = 'Diz-lhe o nome'; this.nota.textContent = 'O retrato está inteiro. Quem é a senhora do leque?';
    this.tabuleiro.replaceChildren(...NOMES.map((n) => { const b = el('button', 'botao nome', n); b.type = 'button'; b.addEventListener('click', () => { const certo = n === NOME_CERTO; if (!certo) { b.disabled = true; this.nota.textContent = 'O nome fica no ar. Atrás de ti, a loiça estala.'; } this.aoNome(certo); }); return b; }));
    this.acoes.firstChild.hidden = true; this.tabuleiro.querySelector('button').focus();
  }
  fechar() { if (!this.aberto) return; this.aberto = false; this.espreitar = false; this.raiz.hidden = true; this.raiz.replaceChildren(); this.aoFechar(); }
}
