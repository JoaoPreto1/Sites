import { aplicarModo, guardarModo, outroModo } from './tema.js';

const canvas = document.getElementById('tela');
const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
const leve = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
const principal = () => document.getElementById('conteudo');
let cena = null, aCarregar = null, ocupado = false;

// ---------- botão: a linha passa pelo ecrã e cada texto muda de cor quando ela lhe toca
document.getElementById('trocar').addEventListener('click', async () => {
  if (ocupado) return;
  const modo = outroModo();
  guardarModo(modo);
  if (!cena) { aplicarModo(modo); trocarPoster(modo); (await aCarregar)?.trocar(document.body.dataset.modo); return; }
  ocupado = true;
  const textos = [...document.querySelectorAll('.tinta')].map((e) => { const q = e.getBoundingClientRect(); return { e, x: (q.left + q.width / 2) / innerWidth }; });
  await cena.trocar(modo, (k) => { for (const { e, x } of textos) if (k * 1.08 - 0.04 > x) e.dataset.modo = modo; document.body.dataset.passar = k > 0.03 ? 'sim' : ''; });
  aplicarModo(modo);
  delete document.body.dataset.passar;
  ocupado = false;
});
function trocarPoster(modo) {
  const p = document.getElementById('poster');
  if (p) for (const a of ['srcset', 'src']) p[a] = p[a].replace(/cerebro-(fios|vidro)/g, `cerebro-${modo}`);
}

// ---------- zonas
const ligacoes = () => [...document.querySelectorAll('#zonas a')];
const ponto = (a) => a.dataset.ponto.split(' ').map(Number);
const porZona = (z) => ligacoes().find((a) => Number(a.dataset.zona) === z);
let apontada = null;
function focar(a) {
  apontada = a;
  for (const l of ligacoes()) l.classList.toggle('acesa', l === a);
  const alvo = a ?? ligacoes()[0];
  if (alvo) cena?.focar(Number(alvo.dataset.zona), ponto(alvo));
}
let caminhos = [];
function prepararLinhas() {
  const svg = document.getElementById('linhas');
  if (!svg) { caminhos = []; return; }
  const novo = (n) => svg.appendChild(document.createElementNS('http://www.w3.org/2000/svg', n));
  svg.replaceChildren();
  caminhos = ligacoes().map((a) => ({ a, p: ponto(a), linha: novo('path'), bola: novo('circle') }));
}
function desenharLinhas() {
  for (const { a, p, linha, bola } of caminhos) {
    const s = cena.noEcra(p), l = a.getBoundingClientRect(), f = a.querySelector('strong').getBoundingClientRect(), q = { left: l.left, right: l.right, top: f.top, height: f.height }, esq = q.left < innerWidth / 2;
    const cor = getComputedStyle(a).getPropertyValue(a === apontada ? '--acento' : '--tinta');
    const x = esq ? q.right + 14 : q.left - 14, y = q.top + q.height * 0.55, forca = s.frente ? (a === apontada ? 1 : 0.5) : 0.14;
    linha.setAttribute('d', `M${x} ${y}L${s.x} ${s.y}`); linha.setAttribute('stroke', cor); linha.setAttribute('opacity', forca); linha.setAttribute('stroke-width', a === apontada ? 2 : 1);
    bola.setAttribute('cx', s.x); bola.setAttribute('cy', s.y); bola.setAttribute('r', a === apontada ? 7 : 4.5); bola.setAttribute('fill', cor); bola.setAttribute('opacity', s.frente ? 1 : 0.2);
  }
}
const zonaDe = (doc) => { const p = doc.querySelector('.projeto'); return p ? { id: Number(p.dataset.zona), ponto: ponto(p) } : null; };

// ---------- mudar de página sem sair da cena
const paginas = new Map();
const buscar = (url) => { const k = new URL(url, location.href).pathname; if (!paginas.has(k)) paginas.set(k, fetch(k).then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); }).catch((e) => { paginas.delete(k); throw e; })); return paginas.get(k); };
async function ir(url, empurrar = true) {
  if (!cena) { location.href = url; return; }
  if (ocupado) return;
  ocupado = true;
  let doc;
  try { doc = new DOMParser().parseFromString(await buscar(url), 'text/html'); } catch { location.href = url; return; }
  const destino = doc.body.dataset.lugar, partida = document.body.dataset.lugar, zona = zonaDe(doc);
  if (empurrar) history.pushState(null, '', url);
  principal().classList.add('fora');
  cena.aoPintar = null; focar(null);
  const mesma = zona && destino === partida; // outro projeto da mesma zona: só muda o ecrã
  if (calma && !mesma) document.documentElement.classList.remove('com-cena');
  const montar = async () => {
    const novo = doc.getElementById('conteudo'); novo.classList.add('fora');
    for (const p of novo.querySelectorAll('#poster')) p.removeAttribute('srcset');
    principal().replaceWith(novo); scrollTo(0, 0);
    document.title = doc.title; document.body.dataset.lugar = destino;
    if (!mesma) await abrirGaleria();
    cena.medir();
  };
  let montado;
  if (mesma) await Promise.all([cena.irPara(slugDe(doc)), new Promise((r) => setTimeout(r, calma ? 0 : 280)).then(montar)]);
  else {
    if (zona && partida !== 'cerebro') { await cena.viajar(null); document.body.dataset.lugar = 'cerebro'; }
    if (zona) { cena.focar(zona.id, zona.ponto); await Promise.race([imagemPronta(doc), new Promise((r) => setTimeout(r, 1200))]); }
    await cena.viajar(zona, () => (montado = montar()));
    await montado;
  }
  if (calma && !mesma) { await new Promise((r) => setTimeout(r, 260)); document.documentElement.classList.add('com-cena'); }
  arrumar();
  principal().classList.remove('fora');
  (principal().querySelector('h1') ?? principal()).setAttribute('tabindex', '-1');
  principal().querySelector('h1')?.focus({ preventScroll: true });
  ocupado = false;
  // se entretanto se carregou em "voltar" no browser, segue para lá
  if (new URL(url, location.href).pathname !== location.pathname) ir(location.href, false);
}
const slugDe = (doc) => doc.querySelector('.projeto')?.dataset.slug;
const imagemPronta = (doc) => (slugDe(doc) ? cena.carregar(`${slugDe(doc)}-1`).catch(() => {}) : null);
const abrirGaleria = (c = cena) => { const s = slugDe(document); return s ? c.galeria([...document.querySelectorAll('.vizinhos li a')].map((a) => a.pathname.split('/').pop()), s) : null; };
function arrumar() {
  prepararLinhas(); focar(null);
  cena.aoPintar = caminhos.length ? desenharLinhas : null;
}

addEventListener('popstate', () => { if (!ocupado) ir(location.href, false); });
document.addEventListener('click', (e) => {
  const vista = e.target.closest('.vistas button');
  if (vista) {
    for (const b of vista.parentElement.children) b.setAttribute('aria-pressed', String(b === vista));
    const img = document.querySelector('.ecra img');
    img.removeAttribute('srcset'); img.src = `/img/${vista.dataset.imagem}-1300.webp`; img.alt = vista.dataset.alt;
    cena?.mostrar(vista.dataset.imagem).catch(() => {});
    return;
  }
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  const a = e.target.closest('a');
  if (!a || !cena || a.origin !== location.origin || !/^\/(sobre|projetos\/.+)?$/.test(a.pathname)) return;
  e.preventDefault();
  if (a.pathname !== location.pathname && !puxou) ir(a.href);
});
addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.dataset.lugar !== 'cerebro' && cena) ir('/');
  if (cena && !e.altKey && !e.ctrlKey && !e.metaKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) passar(e.key === 'ArrowRight' ? 1 : -1);
});
const passar = (s) => { const a = document.querySelector(s > 0 ? '.proximo' : '.anterior'); if (a) ir(a.href); };
// dentro de um tema, arrastar para o lado muda de projeto
let puxao = null;
addEventListener('pointerdown', (e) => { puxao = cena && document.querySelector('.ecra') && (e.target === canvas || e.target.closest('.ecra, .passo')) ? { x: e.clientX, y: e.clientY } : null; });
const soltar = (e) => { if (!puxao) return; const dx = e.clientX - puxao.x, dy = e.clientY - puxao.y; puxao = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) { puxou = true; setTimeout(() => (puxou = false)); passar(dx < 0 ? 1 : -1); } };
let puxou = false;
addEventListener('pointerup', soltar);
addEventListener('dragstart', (e) => { if (e.target.closest?.('.passo, .ecra')) e.preventDefault(); });
document.addEventListener('pointerover', (e) => { const a = e.target.closest?.('#zonas a'); if (a) focar(a); const l = e.target.closest?.('a[href^="/projetos/"], a[href="/sobre"]'); if (l) buscar(l.href).catch(() => {}); });
document.addEventListener('pointerout', (e) => { if (e.target.closest?.('#zonas a') && !e.relatedTarget?.closest?.('#zonas a')) focar(null); });
document.addEventListener('focusin', (e) => { const a = e.target.closest('#zonas a'); if (a && a !== apontada) focar(a); });

// ---------- rodar e tocar no cérebro
let dedo = null, porVer = null;
canvas.addEventListener('pointerdown', (e) => { if (document.body.dataset.lugar !== 'cerebro' || ocupado) return; dedo = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: e.timeStamp }; canvas.setPointerCapture(e.pointerId); cena?.agarrar(true); });
addEventListener('pointermove', (e) => {
  cena?.rato(e.clientX, e.clientY);
  if (dedo) { cena?.rodar(e.clientX - dedo.x, e.clientY - dedo.y, e.timeStamp - dedo.t); dedo.x = e.clientX; dedo.y = e.clientY; dedo.t = e.timeStamp; return; }
  if (!cena || ocupado || e.pointerType === 'touch' || e.target !== canvas || document.body.dataset.lugar !== 'cerebro') return;
  if (!porVer) requestAnimationFrame(() => { const a = porZona(cena.zonaEm(porVer.x, porVer.y)) ?? null; canvas.style.cursor = a ? 'pointer' : ''; if (a !== apontada) focar(a); porVer = null; });
  porVer = { x: e.clientX, y: e.clientY };
});
const largar = (e) => {
  if (!dedo) return;
  const parado = Math.hypot(e.clientX - dedo.x0, e.clientY - dedo.y0) < 7; dedo = null; cena?.agarrar(false);
  if (parado && e.type === 'pointerup' && cena) { const a = porZona(cena.zonaEm(e.clientX, e.clientY)); if (a) ir(a.href); }
};
canvas.addEventListener('pointerup', largar);
canvas.addEventListener('pointercancel', largar);

// ---------- a cena só começa depois de a página estar pronta, ou assim que alguém mexe
function comecar() {
  aCarregar ??= (async () => {
    try {
      const { criarCena } = await import('./cena/cena.js');
      await document.fonts.load('900 100px Archivo').catch(() => {});
      const nova = await criarCena({ canvas, modo: document.body.dataset.modo, zona: zonaDe(document), leve, calma });
      await abrirGaleria(nova);
      cena = nova;
      arrumar();
      requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('com-cena')));
      return nova;
    } catch (erro) {
      console.warn('A cena 3D não abriu; a página continua a funcionar sem ela.', erro);
      return null;
    }
  })();
  return aCarregar;
}
const espera = () => setTimeout(comecar, 2500);
if (document.readyState === 'complete') espera(); else addEventListener('load', espera);
for (const t of ['pointermove', 'pointerdown', 'keydown', 'touchstart']) addEventListener(t, comecar, { once: true, passive: true });
