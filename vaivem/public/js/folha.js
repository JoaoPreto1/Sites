// O painel no telemóvel: em pé é uma folha com três alturas, deitado é uma barra estreita que se abre.
export const EM_PE = '(max-width: 560px), (max-width: 760px) and (min-height: 501px)';
export const DEITADO = '(max-height: 500px) and (min-width: 561px)';
const ORDEM = ['baixo', 'meio', 'alto'], raiz = globalThis.document?.documentElement;

/** A altura que fica quando se larga: conta para onde ia o dedo. Exportada para os testes. */
export function encaixar(h, vel, alturas) {
  const alvo = h + vel * 180, nomes = Object.keys(alturas);
  return nomes.reduce((m, n) => (Math.abs(alturas[n] - alvo) < Math.abs(alturas[m] - alvo) ? n : m));
}

export function folha(painel, corpo, puxador) {
  const pe = matchMedia(EM_PE), deitado = matchMedia(DEITADO);
  const alturas = () => ({ baixo: 98, meio: Math.round(Math.max(290, innerHeight * 0.45)), alto: innerHeight - 56 });
  let nivel = 'meio';
  const medida = (h) => raiz.style.setProperty('--folha', `${h}px`);
  const rotulo = () => puxador.setAttribute('aria-label', deitado.matches ? (nivel === 'baixo' ? 'Abrir o painel' : 'Encolher o painel') : { baixo: 'Abrir o painel', meio: 'Painel em ecrã inteiro', alto: 'Encolher o painel' }[nivel]);
  function por(n) {
    if (deitado.matches && n === 'alto') n = 'meio';
    nivel = n;
    raiz.dataset.folha = n;
    pe.matches ? medida(alturas()[n]) : raiz.style.removeProperty('--folha');
    puxador.setAttribute('aria-expanded', n !== 'baixo');
    rotulo();
  }
  const acertar = () => por(deitado.matches && corpo.querySelector('#ficha')?.hidden ? 'baixo' : nivel);
  pe.addEventListener('change', () => por('meio')); deitado.addEventListener('change', acertar);
  addEventListener('resize', () => { if (pe.matches) medida(alturas()[nivel]); });

  /* Arrastar: pela pega, pela pesquisa e pelos separadores; na lista, só a puxar para baixo quando já está no cimo */
  let g = null;
  const comeca = (y, livre) => { g = { y, h: painel.offsetHeight, uy: y, ut: performance.now(), vel: 0, livre, mexeu: false }; };
  const anda = (y) => {
    const d = g.y - y;
    if (!g.mexeu && Math.abs(d) < 7) return false;
    if (!g.mexeu && !g.livre && (d > 0 || corpo.scrollTop > 0)) { g = null; return false; }
    g.mexeu = true; raiz.classList.add('a-arrastar');
    const t = performance.now(), a = alturas();
    if (t > g.ut) g.vel = 0.6 * ((g.uy - y) / (t - g.ut)) + 0.4 * g.vel;
    g.uy = y; g.ut = t;
    medida(Math.max(a.baixo - 12, Math.min(a.alto, g.h + d)));
    return true;
  };
  const larga = () => {
    if (g?.mexeu) { raiz.classList.remove('a-arrastar'); por(encaixar(painel.offsetHeight, performance.now() - g.ut > 120 ? 0 : g.vel, alturas())); painel.dataset.arrastou = '1'; setTimeout(() => delete painel.dataset.arrastou, 60); }
    g = null;
  };
  painel.addEventListener('touchstart', (e) => { if (!pe.matches || e.touches.length > 1 || e.target.closest('input[type=range], select, textarea')) return; comeca(e.touches[0].clientY, !!e.target.closest('#puxador, .procura, .abas, #ficha-nome')); }, { passive: true });
  painel.addEventListener('touchmove', (e) => { if (g && anda(e.touches[0].clientY) && e.cancelable) e.preventDefault(); }, { passive: false });
  painel.addEventListener('touchend', larga); painel.addEventListener('touchcancel', larga);
  // Com rato, numa janela estreita, arrasta-se pela pega
  puxador.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || !pe.matches) return;
    comeca(e.clientY, true); puxador.setPointerCapture(e.pointerId);
    const m = (x) => g && anda(x.clientY), f = () => { larga(); puxador.removeEventListener('pointermove', m); };
    puxador.addEventListener('pointermove', m); puxador.addEventListener('pointerup', f, { once: true });
  });
  painel.addEventListener('click', (e) => { if (painel.dataset.arrastou) { e.preventDefault(); e.stopPropagation(); } }, true);
  puxador.addEventListener('click', () => por(deitado.matches ? (nivel === 'baixo' ? 'meio' : 'baixo') : { baixo: 'meio', meio: 'alto', alto: 'baixo' }[nivel]));
  puxador.addEventListener('keydown', (e) => { const d = { ArrowUp: 1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); por(ORDEM[Math.max(0, Math.min(2, ORDEM.indexOf(nivel) + d))]); } });
  // Quem anda com o teclado nunca fica com o foco numa parte escondida
  corpo.addEventListener('focusin', (e) => { if (nivel === 'baixo' && pe.matches && e.target.id !== 'ficha-nome') por('meio'); });
  painel.addEventListener('focusin', (e) => { if (e.target.matches('input[type=text]')) por('alto'); });
  por(deitado.matches && corpo.querySelector('#ficha').hidden ? 'baixo' : 'meio');

  return {
    por, pe, deitado, nivel: () => nivel,
    /** Quando se abre uma ficha: nem escondida, nem a tapar o mapa. */
    mostrar() { if (nivel !== 'meio') por('meio'); },
    /** O que o painel tapa do mapa. */
    margem() {
      const c = document.body.classList, cartao = document.querySelector('#viagem');
      if (c.contains('limpo')) return { top: 40, bottom: 40, left: 40, right: 40 };
      if (pe.matches) return { top: 60, bottom: c.contains('a-seguir') ? cartao.offsetHeight + 24 : Math.min(alturas()[nivel], innerHeight * 0.5), left: 20, right: 20 };
      if (deitado.matches) return { top: 20, bottom: 20, left: c.contains('a-seguir') ? 20 : nivel === 'baixo' ? 80 : Math.min(340, innerWidth * 0.46) + 20, right: 70 };
      return { top: 40, bottom: 40, left: 410, right: 70 };
    },
  };
}
