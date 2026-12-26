import { PECAS, NOMES, RETRATO } from './historia.js';
import { PUZZLE } from './azulejos.js';
import { tela } from './util.js';

const el = (tag, classe, texto) => { const e = document.createElement(tag); if (classe) e.className = classe; if (texto) e.textContent = texto; return e; };

const comTecla = (classe, texto, tecla) => { const b = el('button', classe, texto); b.append(el('span', 'tecla', ` (${tecla})`)); return b; };

// Mesa de restauro: arrasta-se a peça para a falha (ou clica-se numa e depois na outra) e roda-se já no sítio
export class Restauro {
  constructor(raiz, som, aoFechar) { this.raiz = raiz; this.som = som; this.aoFechar = aoFechar; this.aberto = false; this.espreitar = false; }
  abrir(n, painel, feitas, { aoColocar, aoNome, podeNome = true }) {
    this.podeNome = podeNome;
    this.aberto = true; this.n = n; this.feitas = feitas; this.giros = {}; this.postas = {}; this.sel = null; this.aoColocar = aoColocar; this.aoNome = aoNome; this.painel = painel;
    const lado = 180, k = lado / PUZZLE.peca;
    const fundo = tela(lado * 4, lado * 5, (g) => { painel.grande ??= painel.inteira(2048); g.drawImage(painel.vazio ? (painel.grandeVazia ??= painel.inteira(2048, true)) : painel.grande, -PUZZLE.x * k, -PUZZLE.y * k, 2048 * k, 1024 * k); });
    this.raiz.replaceChildren(); this.raiz.hidden = false; this.raiz.className = 'restauro';
    const caixa = el('div', 'restauro-caixa'); this.grelha = el('div', 'restauro-grelha');
    const pecas = PECAS[n];
    for (let i = 0; i < 20; i++) {
      const p = pecas.find((q) => q.celula === i), c = el(p ? 'button' : 'div', 'celula'), x = i % 4, y = Math.floor(i / 4);
      const img = tela(lado, lado, (g) => g.drawImage(fundo, -x * lado, -y * lado)); c.append(img);
      if (p) { c.type = 'button'; c.dataset.celula = i; c.setAttribute('aria-label', `Falha na linha ${y + 1}, coluna ${x + 1}`); if (feitas.includes(p.id)) this.fixar(c, i); else { c.classList.add('falha'); c.addEventListener('click', () => (this.postas[i] ? this.rodarPosta(i) : this.colocar(this.sel, i))); } }
      this.grelha.append(c);
    }
    this.lado = el('div', 'restauro-lado'); this.titulo = el('h2', '', `Painel ${n}`); this.nota = el('p', 'restauro-nota', 'Arrasta a peça para um buraco da parede.'); this.nota.setAttribute('role', 'status');
    this.tabuleiro = el('div', 'tabuleiro');
    const acoes = el('div', 'restauro-acoes'); const rodar = comTecla('botao', 'Rodar', 'R'); rodar.type = 'button'; rodar.addEventListener('click', () => this.rodar());
    const olhar = comTecla('botao', 'Olhar para trás', 'Espaço'); olhar.type = 'button';
    const espreita = (v) => (e) => { e.preventDefault(); this.espreitar = v; if (v) olhar.setPointerCapture?.(e.pointerId); };
    olhar.addEventListener('pointerdown', espreita(true)); olhar.addEventListener('pointerup', espreita(false)); olhar.addEventListener('pointercancel', espreita(false));
    const sair = comTecla('botao fraco', 'Afastar-te', 'Esc'); sair.type = 'button'; sair.addEventListener('click', () => this.fechar());
    acoes.append(rodar, olhar, sair); this.acoes = acoes; this.lado.append(this.titulo, this.nota, this.tabuleiro, acoes); caixa.append(this.grelha, this.lado); this.raiz.append(caixa); this.pecas(); this.verFim();
    (this.tabuleiro.querySelector('button') ?? sair).focus();
  }
  fixar(c, celula) { c.replaceChildren(this.painel.peca(celula)); c.classList.remove('falha', 'erro', 'posta'); c.classList.add('certa'); }
  pecas() {
    const livres = PECAS[this.n].filter((p) => !this.feitas.includes(p.id) && this.tenho?.includes(p.id) && !Object.values(this.postas).includes(p.id));
    if (!livres.some((p) => p.id === this.sel)) this.sel = livres[0]?.id ?? null;
    this.grelha.classList.toggle('a-espera', !!this.sel);
    this.tabuleiro.replaceChildren(...livres.map((p) => {
      this.giros[p.id] ??= p.giro; const b = el('button', 'peca' + (this.sel === p.id ? ' escolhida' : '')); b.type = 'button'; b.dataset.id = p.id; b.setAttribute('aria-label', `Peça ${PECAS[this.n].indexOf(p) + 1}`); b.setAttribute('aria-pressed', String(this.sel === p.id));
      const c = this.painel.peca(p.celula); c.style.transform = `rotate(${this.giros[p.id] * 90}deg)`; b.append(c);
      b.addEventListener('click', () => { if (this.arrastou) { this.arrastou = false; return; } this.sel = p.id; this.som.azulejo(false); this.nota.textContent = 'Agora escolhe o buraco.'; this.pecas(); this.tabuleiro.querySelector('.escolhida')?.focus(); });
      b.addEventListener('pointerdown', (e) => this.arrastar(e, b, p.id)); return b;
    }));
  }
  arrastar(e, b, id) {
    if (e.button) return; const x0 = e.clientX, y0 = e.clientY; let anda = false, alvo = null; this.arrastou = false;
    const debaixo = (q) => { b.style.pointerEvents = 'none'; const c = document.elementFromPoint(q.clientX, q.clientY)?.closest?.('.celula'); b.style.pointerEvents = ''; return c; };
    // Segue-se o rato na janela toda: num gesto rápido ele sai de cima da peça
    const mover = (q) => { if (q.pointerId !== e.pointerId) return; const dx = q.clientX - x0, dy = q.clientY - y0; if (!anda && Math.hypot(dx, dy) < 6) return; anda = true; b.classList.add('no-ar'); b.style.transform = `translate(${dx}px,${dy}px)`; const c = debaixo(q); if (c !== alvo) { alvo?.classList.remove('por-cima'); alvo = c?.classList.contains('falha') ? c : null; alvo?.classList.add('por-cima'); } };
    const largar = (q) => {
      if (q.pointerId !== e.pointerId) return;
      for (const [n, f] of [['pointermove', mover], ['pointerup', largar], ['pointercancel', largar]]) removeEventListener(n, f); b.classList.remove('no-ar'); b.style.transform = ''; alvo?.classList.remove('por-cima'); if (!anda) return;
      this.arrastou = true; setTimeout(() => { this.arrastou = false; }); const c = q.type === 'pointerup' ? debaixo(q) : null; if (c?.classList.contains('falha')) this.colocar(id, Number(c.dataset.celula)); else this.nota.textContent = 'Larga a peça em cima de um buraco.';
    };
    addEventListener('pointermove', mover); addEventListener('pointerup', largar); addEventListener('pointercancel', largar);
  }
  celula(i) { return this.grelha.querySelector(`[data-celula="${i}"]`); }
  colocar(id, celula) {
    const p = PECAS[this.n].find((q) => q.id === id), c = this.celula(celula); if (this.postas[celula]) return;
    if (!p) { this.nota.textContent = this.feitas.length + Object.keys(this.postas).length < PECAS[this.n].length ? 'A peça que falta aqui ainda está na casa.' : 'Roda as peças que já puseste.'; return; }
    if (p.celula !== celula) { this.sel = id; this.som.azulejo(false); this.nota.textContent = 'Esta peça não é daqui. Experimenta outro buraco.'; c.classList.remove('erro'); void c.offsetWidth; c.classList.add('erro'); this.pecas(); return; }
    this.postas[celula] = id; const d = this.painel.peca(celula); d.style.transform = `rotate(${this.giros[id] * 90}deg)`; c.replaceChildren(d); c.classList.remove('erro'); c.classList.add('posta'); this.som.azulejo(false); this.ultima = celula; this.pecas();
    if (this.giros[id] % 4) { this.nota.textContent = 'É aqui, mas está virada. Clica nela para a rodar.'; c.setAttribute('aria-label', 'Peça virada. Rodar'); c.focus(); } else this.assenta(celula);
  }
  rodarPosta(i) { const id = this.postas[i], c = this.celula(i); this.ultima = i; this.giros[id]++; c.firstChild.style.transform = `rotate(${this.giros[id] * 90}deg)`; this.som.azulejo(false); if (this.giros[id] % 4 === 0) this.assenta(i); }
  assenta(i) {
    this.feitas.push(this.postas[i]); delete this.postas[i]; this.ultima = null; const c = this.celula(i); this.som.azulejo(true); this.fixar(c, i); c.disabled = true; c.setAttribute('aria-label', 'Peça encaixada'); this.nota.textContent = 'Encaixou.'; this.pecas(); this.aoColocar([...this.feitas]); this.verFim();
    (this.tabuleiro.querySelector('button') ?? this.grelha.querySelector('.posta'))?.focus();
  }
  rodar() {
    if (this.ultima != null && this.postas[this.ultima]) { this.rodarPosta(this.ultima); return; } const i = Object.keys(this.postas)[0]; if (i) { this.rodarPosta(Number(i)); return; }
    if (!this.sel) { this.nota.textContent = 'Não tens peças para rodar.'; return; }
    this.giros[this.sel]++; const b = this.tabuleiro.querySelector(`[data-id="${this.sel}"] canvas`); if (b) b.style.transform = `rotate(${this.giros[this.sel] * 90}deg)`; this.som.azulejo(false);
  }
  verFim() {
    if (this.feitas.length < PECAS[this.n].length) { if (!this.tabuleiro.children.length && !Object.keys(this.postas).length) this.nota.textContent = 'Ainda faltam peças. Procura-as pela casa.'; return; }
    if (this.n === 3) return;
    if (!this.podeNome) { this.nota.textContent = 'O painel está inteiro. Falta reparar o painel 3.'; return; }
    [...this.grelha.children].forEach((c, i) => c.replaceChildren(this.painel.peca(i))); this.grelha.classList.add('inteira');
    this.titulo.textContent = 'Diz-lhe o nome'; this.nota.textContent = `O retrato está inteiro. ${RETRATO[this.n]}`;
    this.tabuleiro.replaceChildren(...NOMES.map((n) => { const b = el('button', 'botao nome', n); b.type = 'button'; b.addEventListener('click', () => { if (!this.aoNome(n)) { b.disabled = true; this.nota.textContent = 'Não é esse o nome. Atrás de ti, a loiça estala.'; } }); return b; }));
    this.acoes.firstChild.hidden = true; this.tabuleiro.querySelector('button').focus();
  }
  fechar() { if (!this.aberto) return; this.aberto = false; this.espreitar = false; this.raiz.hidden = true; this.raiz.replaceChildren(); this.aoFechar(); }
}
