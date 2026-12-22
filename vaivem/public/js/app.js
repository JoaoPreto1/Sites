const $ = (s) => document.querySelector(s);
const caixaMapa = $('#mapa'), q = $('#q'), lista = $('#resultados'), aviso = $('#aviso'), ficha = $('#ficha'), inicio = $('#inicio');
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const estreito = matchMedia('(max-width: 760px)');
const voos = JSON.parse(caixaMapa.dataset.voos);
const VAZIO = { type: 'FeatureCollection', features: [] };
let mapa, ml, estilos, monumentos, pino, atual = null, noite = false, grupo = null, passeio = 0, pedido = 0;

const dizer = (t = '') => { aviso.textContent = t; };
async function buscar(url) {
  const r = await fetch(url).catch(() => { throw new Error('Sem ligação ao servidor. Verifica a internet e tenta outra vez.'); });
  const j = await r.json();
  if (!r.ok) throw new Error(j.erro);
  return j;
}

// O painel tapa parte do mapa: o centro útil fica ao lado dele
const margem = () => (estreito.matches ? { top: 70, bottom: innerHeight * 0.45, left: 20, right: 20 } : { top: 40, bottom: 40, left: 410, right: 70 });
const mover = (o) => { const v = { ...o, padding: margem(), essential: true }; calmo.matches ? mapa.jumpTo(v) : mapa.flyTo({ duration: 2600, curve: 1.3, ...v }); };

/* ---------- mapa ---------- */
// A imagem de capa mostra a cidade logo; o 3D começa ao primeiro gesto ou pouco depois de a página abrir
const arranque = new Promise((ok) => {
  for (const e of ['pointerdown', 'pointermove', 'touchstart', 'wheel', 'keydown']) addEventListener(e, ok, { once: true, passive: true });
  const depois = () => setTimeout(ok, 3500);
  document.readyState === 'complete' ? depois() : addEventListener('load', depois, { once: true });
});
const pronto = (async () => {
  await arranque;
  const folha = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: '/vendor/maplibre-gl.css' });
  document.head.prepend(folha);
  [ml, estilos] = await Promise.all([import('/vendor/maplibre-gl.mjs'), import('/js/estilo.js')]);
  const v = voos[0];
  mapa = new ml.Map({
    container: caixaMapa, style: estilos.estilo(estilos.PALETAS.dia), center: v.centro, zoom: v.camara[0], pitch: v.camara[1], bearing: v.camara[2],
    minZoom: 11, maxZoom: 19, maxPitch: 78, maxBounds: [[-8.78, 41.09], [-8.48, 41.23]], attributionControl: false, canvasContextAttributes: { antialias: true },
    locale: { 'Map.Title': 'Mapa 3D do Porto' },
  });
  mapa.setPadding(margem());
  mapa.addControl(new ml.AttributionControl({ compact: true }), 'bottom-right');
  window.__mapa = mapa;
  mapa.on('rotate', agulha);
  mapa.on('pitch', agulha);
  mapa.on('click', tocar);
  mapa.on('dragstart', () => { passeio = 0; $('#passeio').textContent = 'Passeio por todos'; });
  for (const c of ['grupo', 'grupo-nomes']) { mapa.on('mouseenter', c, () => { mapa.getCanvas().style.cursor = 'pointer'; }); mapa.on('mouseleave', c, () => { mapa.getCanvas().style.cursor = ''; }); }
  await new Promise((ok) => mapa.once('load', ok));
  caixaMapa.classList.add('pronto');
  if (estreito.matches) $('.maplibregl-ctrl-attrib').classList.remove('maplibregl-compact-show');
  $('#espera').textContent = '';
  setTimeout(() => $('.capa')?.remove(), 1200);
  agulha();
  const [T, mon] = await Promise.all([import('/vendor/three.min.js'), import('/js/monumentos.js')]);
  monumentos = mon.camadaMonumentos(T, ml, { noite, nevoa: estilos.PALETAS[noite ? 'noite' : 'dia'].nevoa, movel: estreito.matches });
  mapa.addLayer(monumentos, 'selecao-halo');
  window.__monumentos = monumentos;
})();
pronto.catch((e) => { console.error(e); $('#espera').textContent = 'O mapa não abriu. O teu browser precisa de WebGL ligado; a pesquisa continua a funcionar.'; });

function agulha() {
  $('#agulha').style.transform = `rotate(${-mapa.getBearing()}deg)`;
  const plano = mapa.getPitch() < 8;
  $('#vista').textContent = plano ? '3D' : '2D';
  $('#vista').setAttribute('aria-pressed', plano);
  $('#vista').setAttribute('aria-label', plano ? 'Ver inclinado, em 3D' : 'Ver mesmo de cima');
}

async function tocar(e) {
  const p = mapa.queryRenderedFeatures(e.point, { layers: ['grupo', 'grupo-nomes'] })[0];
  if (p) return ir(`lugar/${p.properties.id}`);
  try {
    const { id } = await buscar(`/api/perto?lng=${e.lngLat.lng.toFixed(6)}&lat=${e.lngLat.lat.toFixed(6)}`);
    if (id) ir(`rua/${id}`, { ficar: true });
    else dizer('Aí não há nenhuma rua com nome. Toca mais perto de uma.');
  } catch { dizer('Só há ruas do concelho do Porto. Toca do lado de cá do rio.'); }
}

/* ---------- ficha de rua ou lugar ---------- */
async function ir(sitio, { ficar = false, historico = true } = {}) {
  const n = ++pedido;
  fechar();
  try {
    const f = await buscar(`/ficha/${sitio}`);
    if (n !== pedido) return;
    dizer();
    $('#ficha-corpo').innerHTML = f.html;
    mostrar(true);
    document.title = `${f.nome}, Porto | Vaivém`;
    if (historico) history.pushState({ sitio }, '', `/${sitio}`);
    $('#ficha-nome').focus({ preventScroll: true });
    await marcar(f, ficar);
  } catch (e) { if (n === pedido) dizer(e.message); }
}
async function marcar(f, ficar) {
  await pronto;
  atual = f;
  pino?.remove();
  monumentos?.rua(f.linhas);
  mapa.getSource('selecao').setData(f.linhas ? { type: 'Feature', properties: {}, geometry: { type: 'MultiLineString', coordinates: f.linhas } } : VAZIO);
  if (!f.linhas) {
    const el = Object.assign(document.createElement('div'), { className: 'pino' });
    pino = new ml.Marker({ element: el, anchor: 'bottom' }).setLngLat(f.centro).addTo(mapa);
  }
  if (ficar) return;
  const pitch = mapa.getPitch() < 8 ? 0 : 55;
  if (!f.linhas) return mover({ center: f.centro, zoom: f.tipo === 'Zona' ? 15.4 : 17, pitch });
  const bearing = pitch ? aoLongo(f.linhas) : 0;
  const c = mapa.cameraForBounds(f.caixa, { padding: 40, maxZoom: 17.2, bearing, pitch });
  mover({ center: [(f.caixa[0] + f.caixa[2]) / 2, (f.caixa[1] + f.caixa[3]) / 2], zoom: Math.max(13, Math.min(17.2, (c?.zoom ?? 16) - (estreito.matches ? 0 : -0.35))), pitch, bearing });
}
// Direção da rua, para a câmara olhar ao longo dela e não contra as fachadas
function aoLongo(linhas) {
  let x = 0, y = 0;
  for (const l of linhas) {
    const [a, b] = [l[0], l.at(-1)], dx = (b[0] - a[0]) * 0.753, dy = b[1] - a[1], g = 2 * Math.atan2(dx, dy), m = Math.hypot(dx, dy);
    x += Math.cos(g) * m; y += Math.sin(g) * m;
  }
  const g = (Math.atan2(y, x) / 2) * (180 / Math.PI), agora = mapa.getBearing();
  const volta = Math.abs(((g - agora + 540) % 360) - 180);
  return volta > 90 ? g + 180 : g;
}
function mostrar(f) {
  ficha.hidden = !f;
  inicio.hidden = f;
  $('#corpo').scrollTop = 0;
}
function largar(historico = true) {
  pedido++;
  atual = null;
  mostrar(false);
  document.title = 'Vaivém: o Porto em 3D, visto de cima';
  pino?.remove();
  monumentos?.rua(null);
  q.value = '';
  $('#limpar').hidden = true;
  mapa?.getSource('selecao')?.setData(VAZIO);
  if (historico && location.pathname !== '/') history.pushState({}, '', '/');
}
$('#voltar').onclick = () => { largar(); q.focus({ preventScroll: true }); };
addEventListener('popstate', () => { const m = location.pathname.match(/^\/((rua|lugar)\/[a-z0-9-]+)$/); m ? ir(m[1], { historico: false }) : largar(false); });
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-ir]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  ir(a.dataset.ir);
});

/* ---------- pesquisa ---------- */
let achados = [], ativo = -1, espera, ultima = 0;
const fechar = () => { lista.hidden = true; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); ativo = -1; $('#corpo').hidden = false; };
function desenhar() {
  lista.replaceChildren(...achados.map((r, i) => {
    const li = Object.assign(document.createElement('li'), { id: `r${i}` });
    li.setAttribute('role', 'option');
    li.setAttribute('aria-selected', i === ativo);
    li.append(Object.assign(document.createElement('strong'), { textContent: r.nome }), Object.assign(document.createElement('span'), { textContent: [r.tipo, r.freguesias[0]].filter(Boolean).join(', ') }));
    li.onmousedown = (e) => e.preventDefault();
    li.onclick = () => escolher(i);
    return li;
  }));
  const ha = achados.length > 0;
  lista.hidden = !ha;
  $('#corpo').hidden = ha;
  q.setAttribute('aria-expanded', ha);
  ativo >= 0 ? q.setAttribute('aria-activedescendant', `r${ativo}`) : q.removeAttribute('aria-activedescendant');
  lista.children[ativo]?.scrollIntoView({ block: 'nearest' });
}
function escolher(i) { const r = achados[i]; if (!r) return; q.value = r.nome; q.blur(); ir(`${r.classe}/${r.id}`); }
async function procurar() {
  const t = q.value.trim(), n = ++ultima;
  $('#limpar').hidden = !q.value;
  if (t.length < 2) { achados = []; fechar(); return dizer(); }
  try {
    const { resultados, porta } = await buscar(`/api/pesquisa?q=${encodeURIComponent(t)}`);
    if (n !== ultima) return;
    achados = resultados; ativo = -1; desenhar();
    dizer(!achados.length ? 'Nada com esse nome no concelho do Porto. Experimenta só uma parte do nome.' : porta ? 'O mapa ainda não tem números de porta: mostro a rua toda.' : '');
  } catch (e) { if (n === ultima) dizer(e.message); }
}
q.oninput = () => { clearTimeout(espera); espera = setTimeout(procurar, 110); };
q.onfocus = () => { if (q.value) q.select(); };
q.onblur = () => setTimeout(() => { if (document.activeElement !== q) fechar(); }, 120);
q.onkeydown = (e) => {
  if (e.key === 'Escape') { if (!lista.hidden) fechar(); else { q.value = ''; procurar(); } }
  if (lista.hidden || !['ArrowDown', 'ArrowUp'].includes(e.key)) return;
  e.preventDefault();
  ativo = (ativo + (e.key === 'ArrowDown' ? 1 : -1) + achados.length) % achados.length;
  desenhar();
};
$('.procura').onsubmit = async (e) => { e.preventDefault(); clearTimeout(espera); const i = ativo; if (i < 0) await procurar(); escolher(Math.max(0, i)); };
$('#limpar').onclick = () => { q.value = ''; procurar(); q.focus(); };
addEventListener('keydown', (e) => { if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); } });

/* ---------- grupos e voos ---------- */
document.querySelectorAll('[data-grupo]').forEach((b) => {
  b.onclick = async () => {
    const g = grupo === b.dataset.grupo ? null : b.dataset.grupo;
    grupo = g;
    document.querySelectorAll('[data-grupo]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.grupo === g));
    try {
      await pronto;
      const l = g ? await buscar(`/api/grupos/${g}`) : [];
      if (grupo !== g) return;
      mapa.getSource('grupo').setData({ type: 'FeatureCollection', features: l.map((o) => ({ type: 'Feature', properties: { id: o.id, nome: o.nome }, geometry: { type: 'Point', coordinates: o.centro } })) });
      dizer(g ? `${l.length} no mapa. Toca num ponto para saber mais.` : '');
      if (g && mapa.getZoom() > 14.2) mover({ center: [-8.6165, 41.1515], zoom: estreito.matches ? 12.8 : 13.9, pitch: 50 });
    } catch (e) { dizer(e.message); }
  };
});
const voar = (n, d = 4200) => { const v = voos[n]; mover({ center: v.centro, zoom: v.camara[0] - (estreito.matches ? 0.5 : 0), pitch: v.camara[1], bearing: v.camara[2], duration: d, curve: 1.5 }); };
document.querySelectorAll('[data-voo]').forEach((b) => { b.onclick = async () => { await pronto; parar(); voar(+b.dataset.voo); }; });
const parar = () => { passeio = 0; $('#passeio').textContent = 'Passeio por todos'; dizer(); };
$('#passeio').onclick = async () => {
  await pronto;
  if (passeio) { parar(); return mapa.stop(); }
  const este = (passeio = Date.now());
  $('#passeio').textContent = 'Parar passeio';
  for (let n = 0; n < voos.length && passeio === este; n++) { dizer(voos[n].nome); voar(n, 5200); await new Promise((r) => setTimeout(r, 7600)); }
  if (passeio === este) parar();
};

/* ---------- comandos ---------- */
const comando = (id, f) => { $(id).onclick = async () => { await pronto; f(); }; };
const suave = (o) => mapa.easeTo({ duration: calmo.matches ? 0 : 700, essential: true, ...o });
comando('#norte', () => suave({ bearing: 0 }));
comando('#mais', () => suave({ zoom: mapa.getZoom() + 1 }));
comando('#menos', () => suave({ zoom: mapa.getZoom() - 1 }));
comando('#vista', () => suave({ pitch: mapa.getPitch() < 8 ? 60 : 0 }));
comando('#noite', () => {
  noite = !noite;
  document.documentElement.classList.toggle('noite', noite);
  $('#noite').setAttribute('aria-pressed', noite);
  const novo = estilos.estilo(estilos.PALETAS[noite ? 'noite' : 'dia']);
  // Sem relevo por um instante: obriga o terreno já pintado a refazer-se com as cores novas
  mapa.setTerrain(null);
  for (const l of novo.layers) for (const [k, v] of Object.entries(l.paint)) mapa.setPaintProperty(l.id, k, v);
  mapa.setSky(novo.sky);
  mapa.setTerrain(novo.terrain);
  mapa.setLight({ ...novo.light, intensity: noite ? 0.2 : 0.26 });
  monumentos?.luz(noite, estilos.PALETAS[noite ? 'noite' : 'dia'].nevoa);
  mapa.triggerRepaint();
});
comando('#aqui', () => {
  if (!navigator.geolocation) return dizer('Este browser não sabe dizer onde estás.');
  dizer('À procura da tua posição…');
  navigator.geolocation.getCurrentPosition(
    ({ coords: c }) => {
      if (c.longitude < -8.78 || c.longitude > -8.48 || c.latitude < 41.09 || c.latitude > 41.23) return dizer('Estás fora da zona do mapa, que só mostra o Porto.');
      dizer();
      const el = Object.assign(document.createElement('div'), { className: 'eu' });
      new ml.Marker({ element: el }).setLngLat([c.longitude, c.latitude]).addTo(mapa);
      mover({ center: [c.longitude, c.latitude], zoom: 17, pitch: 50 });
    },
    (e) => dizer(e.code === 1 ? 'Não deste autorização para ver a tua posição. Podes mudá-lo no cadeado, ao lado do endereço.' : 'Não consegui saber onde estás. Tenta outra vez ao ar livre.'),
    { enableHighAccuracy: true, timeout: 12000 },
  );
});

if (caixaMapa.dataset.ficha) buscar(`/ficha/${caixaMapa.dataset.ficha}`).then((f) => marcar(f, false)).catch((e) => dizer(e.message));
