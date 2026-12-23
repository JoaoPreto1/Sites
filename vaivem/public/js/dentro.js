// "Estou neste": a câmara vai para dentro do veículo, à altura dos olhos de quem vai sentado à janela.
const RAD = Math.PI / 180, OLHAR = 84, ALCANCE = 110;
const el = (t, p = {}, ...f) => { const e = Object.assign(document.createElement(t), p); e.append(...f); return e; };
const LADOS = [['esquerda', 'Esquerda', -62], ['frente', 'Frente', 0], ['direita', 'Direita', 62]];

/** Com a direção em que se vai, diz de que lado fica um sítio. */
export function deQueLado(rumo, para) {
  const a = ((((para - rumo) % 360) + 540) % 360) - 180;
  return Math.abs(a) < 28 ? 'em frente' : Math.abs(a) > 140 ? 'atrás' : a > 0 ? 'à direita' : 'à esquerda';
}

/** Entra no veículo. `aoSair` corre quando a pessoa sai ou quando ele deixa de existir. */
export function entrar({ mapa, camada, quem, id, titulo, cor, altura = 2.35, sitios, agora, calmo, aoSair }) {
  let olhar = 0, vivo = true, y, antes = performance.now(), ultimo = 0, r0;
  const guarda = { centro: quem.onde(id), pitch: mapa.getPitch(), bearing: mapa.getBearing(), maxPitch: mapa.getMaxPitch(), maxZoom: mapa.getMaxZoom(), limites: mapa.getMaxBounds(), fov: mapa.getVerticalFieldOfView(), margem: mapa.getPadding() };
  // Vistos da rua, os nomes e as bolas do mapa amontoavam-se no horizonte, e as linhas de cor tapavam a estrada
  const escondidas = mapa.getStyle().layers.filter((l) => (l.type === 'symbol' || l.type === 'circle' || /^(selecao|metro|transito)/.test(l.id)) && mapa.getLayoutProperty(l.id, 'visibility') !== 'none').map((l) => l.id);

  const proxima = el('p', { className: 'proxima' }), fora = el('p', { className: 'la-fora' }), escuro = el('p', { className: 'tunel', textContent: 'Debaixo da terra', hidden: true });
  const lados = el('div', { className: 'lados', role: 'group' }, ...LADOS.map(([k, nome, a]) => { const b = el('button', { type: 'button', textContent: nome, onclick: () => virar(a) }); b.dataset.angulo = a; b.dataset.lado = k; return b; }));
  lados.setAttribute('aria-label', 'Para que lado olhar');
  const sair = el('button', { type: 'button', className: 'sair', textContent: 'Sair', onclick: () => fim(true) });
  const caixa = el('section', { className: 'dentro' }, el('div', { className: 'vidro' }), escuro, el('header', {}, titulo, proxima), el('footer', {}, fora, lados, sair));
  caixa.setAttribute('role', 'dialog'); caixa.setAttribute('aria-modal', 'true'); caixa.setAttribute('aria-label', 'Vista de dentro do veículo');
  caixa.style.setProperty('--cor', cor);
  const virar = (a) => { olhar = Math.max(-ALCANCE, Math.min(ALCANCE, a)); for (const b of lados.children) b.setAttribute('aria-pressed', Math.abs(b.dataset.angulo - olhar) < 25); };
  virar(olhar);

  let pega = null;
  caixa.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; pega = [e.clientX, olhar]; caixa.setPointerCapture(e.pointerId); });
  caixa.addEventListener('pointermove', (e) => { if (pega) virar(pega[1] - (e.clientX - pega[0]) * 0.16); });
  for (const t of ['pointerup', 'pointercancel']) caixa.addEventListener(t, () => { pega = null; });
  caixa.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); return fim(true); }
    if (e.key === 'ArrowLeft') virar(olhar - 12);
    if (e.key === 'ArrowRight') virar(olhar + 12);
    if (e.key === 'Tab') { const b = [...caixa.querySelectorAll('button')], i = b.indexOf(document.activeElement); e.preventDefault(); b[(i + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus(); }
  });
  document.body.append(caixa);
  sair.focus({ preventScroll: true });

  mapa.stop();
  mapa.setMaxBounds(null); mapa.setMaxZoom(22); mapa.setMaxPitch(89); mapa.setPadding({ top: 0, bottom: 0, left: 0, right: 0 });
  mapa.setCenterClampedToGround(false); mapa.setVerticalFieldOfView(innerWidth < innerHeight ? 62 : 48);
  for (const c of escondidas) mapa.setLayoutProperty(c, 'visibility', 'none');
  camada.dentro(true); quem.dentro(id);

  let volta = 0;
  function passo() {
    if (!vivo) return;
    volta = requestAnimationFrame(passo);
    const t = performance.now();
    if (calmo && t - ultimo < 1500) return;
    ultimo = t;
    const o = quem.olho(id), dt = Math.min(0.5, (t - antes) / 1000);
    antes = t;
    if (!o) return fim(false);
    const rumo = 90 - o.r / RAD, falta = r0 === undefined ? 0 : ((((rumo - r0) % 360) + 540) % 360) - 180;
    r0 = r0 === undefined ? rumo : r0 + falta * Math.min(1, dt * 4);
    y = y === undefined || Math.abs(o.y - y) > 6 ? o.y : y + (o.y - y) * Math.min(1, dt * 3);
    // Senta-se do lado para onde olha
    const c = Math.cos(o.r), s = -Math.sin(o.r), banco = Math.max(-1, Math.min(1, olhar / 60)) * 1.05, x = o.x - s * banco + c * 1.5, z = o.z + c * banco + s * 1.5;
    const para = r0 + olhar, d = 90, h = innerHeight / 2 / Math.tan((mapa.getVerticalFieldOfView() * RAD) / 2), longe = Math.sin(OLHAR * RAD) * d;
    const centro = camada.lnglat(x + Math.sin(para * RAD) * longe, z - Math.cos(para * RAD) * longe);
    mapa.jumpTo({ center: centro, elevation: y + altura - Math.cos(OLHAR * RAD) * d, zoom: Math.log2((40075016.686 * Math.cos(centro[1] * RAD) * h) / (512 * d)), bearing: para, pitch: OLHAR });
    escuro.hidden = !o.tunel; caixa.classList.toggle('no-tunel', !!o.tunel);
    if (t - (passo.texto ?? 0) > 600) {
      passo.texto = t;
      const diz = agora() ?? '';
      if (proxima.textContent !== diz) proxima.textContent = diz;
      let perto = null;
      for (const q of o.tunel ? [] : sitios) { const [a, b] = camada.xz(q.centro), m = Math.hypot(a - o.x, b - o.z); if (m < 380 && (!perto || m < perto.m)) perto = { m, nome: q.nome, lado: deQueLado(rumo, Math.atan2(a - o.x, -(b - o.z)) / RAD) }; }
      const f = perto ? `${perto.nome}, ${perto.lado}, a ${Math.max(10, Math.round(perto.m / 10) * 10)} m` : '';
      if (fora.textContent !== f) fora.textContent = f;
    }
  }
  function fim(quis) {
    if (!vivo) return;
    vivo = false; cancelAnimationFrame(volta);
    const onde = quem.onde(id) ?? guarda.centro;
    quem.dentro(null); camada.dentro(false);
    for (const c of escondidas) if (mapa.getLayer(c)) mapa.setLayoutProperty(c, 'visibility', 'visible');
    mapa.setVerticalFieldOfView(guarda.fov); mapa.setCenterClampedToGround(true); mapa.setPadding(guarda.margem);
    mapa.jumpTo({ center: onde, zoom: 17.6, pitch: Math.min(60, guarda.pitch), bearing: guarda.bearing });
    mapa.setMaxPitch(guarda.maxPitch); mapa.setMaxZoom(guarda.maxZoom); mapa.setMaxBounds(guarda.limites);
    caixa.remove();
    aoSair(quis);
  }
  passo();
  return { sair: () => fim(true), virar };
}
