import { BASE } from './base.js';
import { favoritos } from './favoritos.js';
import { percursos } from './percurso.js';
import { folha as criarFolha, EM_PE } from './folha.js';
import { posicao as criarPosicao } from './posicao.js';
import { avisos as criarAvisos, descrever } from './avisos.js';

// Em inglês, o que os módulos escrevem é traduzido antes de se ver
if (BASE) (await import('./ingles.js')).vigiar();
const $ = (s) => document.querySelector(s);
const caixaMapa = $('#mapa'), q = $('#q'), lista = $('#resultados'), aviso = $('#aviso'), ficha = $('#ficha'), inicio = $('#inicio');
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const estreito = matchMedia(EM_PE);
const folha = criarFolha($('.painel'), $('#corpo'), $('#puxador')), movel = estreito.matches || folha.deitado.matches || matchMedia('(pointer: coarse)').matches;
const voos = JSON.parse(caixaMapa.dataset.voos);
const TOCAVEIS = ['grupo', 'grupo-nomes', 'favoritos', 'favoritos-nomes', 'historia', 'estacoes', 'estacoes-nomes', 'gares', 'gares-nomes', 'paragens', 'paragens-nomes'];
const VAZIO = { type: 'FeatureCollection', features: [] };
let bus, daUnir, metros, comboios, vivo, povo, luz, rede, redeDoMetro, redeDosComboios, historia = [], aba = 'explorar', anoAntes = null, seguido = null, relogioBus, relogioFicha, soFav = false, viagemDentro = null;
let mapa, ml, estilos, monumentos, pino, atual = null, paleta, passeio = 0, pedido = 0;

const dizer = (t = '') => { aviso.textContent = t; };
let preso = false;
async function buscar(url) {
  // Um servidor que não responde conta como estar sem ele
  const r = await fetch(url, { signal: AbortSignal.timeout(preso ? 5000 : 12_000) }).catch((e) => { preso = e.name === 'TimeoutError'; avisarRede(true); throw Object.assign(new Error('Sem ligação ao servidor. Verifica a internet e tenta outra vez.'), { semServidor: true }); });
  const j = await r.json();
  preso = r.headers.has('X-Guardado');
  if (r.headers.get('X-Guardado')) { j.guardado = new Date(r.headers.get('X-Guardado')); avisarRede(true); } else if (url.startsWith('/api/autocarros')) avisarRede(false);
  if (!r.ok) throw new Error(j.erro);
  return j;
}

// O painel tapa parte do mapa: o centro útil fica ao lado dele
const margem = () => folha.margem();
const mover = (o) => { const v = { ...o, padding: margem(), essential: true }; calmo.matches ? mapa.jumpTo(v) : mapa.flyTo({ duration: 2600, curve: 1.3, ...v }); };

/* ---------- mapa ---------- */
// A imagem de capa mostra a cidade logo; o 3D começa ao primeiro gesto ou pouco depois de a página abrir
const arranque = new Promise((ok) => {
  // Aberto pelo ícone do telemóvel não há nada a esperar
  if (matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches) return ok();
  for (const e of ['pointerdown', 'pointermove', 'touchstart', 'wheel', 'keydown']) addEventListener(e, ok, { once: true, passive: true });
  const depois = () => setTimeout(ok, 3500);
  document.readyState === 'complete' ? depois() : addEventListener('load', depois, { once: true });
});
const pronto = (async () => {
  await arranque;
  const folha = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: '/vendor/maplibre-gl.css' });
  document.head.prepend(folha);
  [ml, estilos] = await Promise.all([import('/vendor/maplibre-gl.mjs'), import('./estilo.js')]);
  paleta = estilos.PALETAS[document.documentElement.classList.contains('noite') ? 'noite' : 'dia'];
  const v = voos[0], [{ lembrado }, { aquecer }] = await Promise.all([import('./so-transportes.js'), import('./aquecer.js')]), plano = lembrado(), simples = movel || plano;
  mapa = new ml.Map({
    container: caixaMapa, style: simples ? { ...estilos.estilo(paleta), terrain: undefined } : estilos.estilo(paleta), center: v.centro, zoom: v.camara[0], pitch: v.camara[1], bearing: v.camara[2],
    minZoom: 11, maxZoom: 19, maxPitch: 78, maxBounds: [[-8.84, 41.06], [-8.44, 41.40]], attributionControl: false, canvasContextAttributes: { antialias: !movel || devicePixelRatio < 2 }, ...(movel && { clickTolerance: 7, fadeDuration: 600 }),
    locale: { 'Map.Title': 'Mapa 3D do Porto' },
  });
  // O relevo vinha com quatro vezes mais triângulos do que os nossos dados têm de pormenor
  const chaoLeve = () => { if (mapa.terrain) mapa.terrain.meshSize = 64; };
  mapa.on('terrain', chaoLeve); chaoLeve();
  mapa.setPadding(margem());
  mapa.addControl(new ml.AttributionControl({ compact: true }), 'bottom-right');
  window.__mapa = mapa;
  // O 3D vem a caminho enquanto o mapa abre, em vez de um ficheiro de cada vez no fim
  const relevoPronto = simples && !plano ? aquecer(mapa) : null;
  if (simples) mostrarCedo();
  const tresD = Promise.all([import('/vendor/three.min.js?v=6'), import('./monumentos.js')]);
  tresD.catch(() => {});
  for (const f of ['luz', 'chuva', 'autocarros', 'metros', 'vida', 'modo-leve']) import(`./${f}.js`).catch(() => {});
  window.__nitidez = (await import('./nitidez.js')).nitidez(mapa, movel, () => leve?.lento());
  mapa.on('rotate', agulha);
  mapa.on('pitch', agulha);
  mapa.on('click', tocar);
  // Quem arrasta o mapa quer ver o mapa: o painel desce sozinho
  mapa.on('dragstart', (e) => { if (e.originalEvent && folha.pe.matches && folha.nivel() !== 'baixo') folha.por('baixo'); });
  mapa.on('dragstart', () => { largarSeguido(); passeio = 0; $('#passeio').textContent = 'Passeio por todos'; });
  for (const c of TOCAVEIS) { mapa.on('mouseenter', c, () => { mapa.getCanvas().style.cursor = 'pointer'; }); mapa.on('mouseleave', c, () => { mapa.getCanvas().style.cursor = ''; }); }
  // Se um pedaço do mapa ficar preso na rede, o resto não espera por ele
  // No telemóvel as faixas e passadeiras entram só no fim, quando a página já responde
  const ruas = (v) => { for (const l of mapa.getStyle().layers) if (l.source === 'pormenor') mapa.setLayoutProperty(l.id, 'visibility', v); };
  if (movel) { mapa.once('style.load', () => ruas('none')); pronto.finally(() => setTimeout(() => { if (!transportes?.ligado) ruas('visible'); }, 1200)); }
  await new Promise((ok) => { mapa.once('load', ok); mapa.once('style.load', () => setTimeout(ok, 9000)); });
  if (movel) (await import('./leve.js')).aliviar(mapa);
  const { luzes } = await import('./luz.js');
  if (simples) await aberto;
  await relevoPronto?.();
  luz = luzes({ mapa, aoMudar(p) { paleta = p; if (atual?.linhas) mostrarFio(atual.linhas.map((pontos) => ({ pontos, cor: p.selecao }))); else if (!atual && aba === 'ir') viagem.repintar(); } });
  window.__luz = luz;
  if (plano) luz.plano(true);
  mostrarMapa();
  if (movel) $('.maplibregl-ctrl-attrib').classList.remove('maplibregl-compact-show');
  agulha();
  const [T, mon] = await tresD;
  monumentos = mon.camadaMonumentos(T, ml, { luz: luz.estado(), paleta, movel, plano });
  mapa.addLayer(monumentos, 'paragens');
  // Os nomes das ruas ficam no chão: nem casas nem autocarros são tapados por eles
  for (const l of mapa.getStyle().layers) if (l['source-layer'] === 'transportation_name') mapa.moveLayer(l.id, 'monumentos');
  mapa.addLayer(monumentos.placas);
  window.__monumentos = monumentos;
  luz.ligar(monumentos, (await import('./chuva.js')).chuva(T, monumentos, mapa, { movel, calmo }));
  const { ritmar, intervalo } = await import('./acordar.js');
  if (movel) ritmar(() => intervalo(monumentos.mpp(), leve?.ligado || transportes?.ligado));
  const { soTransportes: m2 } = await import('./so-transportes.js');
  leve = (await import('./modo-leve.js')).modoLeve({ caixa: $('#modo-leve'), nota: $('#leve-nota'), aoMudar(v) { monumentos.leve(v); window.__nitidez.leve(v); verTransportes(); } });
  window.__leve = leve;
  transportes = m2({ mapa, caixa: $('#so-transportes'), monumentos, luz, aoMudar() { verTransportes(); aplicarFiltro(); agulha(); } });
  window.__so = transportes;
  if (plano) transportes.por(true, { guardar: false });
  await Promise.all([...[ligarAutocarros, ligarUnir, ligarMetro, ligarComboios].map((f) => insistir(f)), ligarVida(), ligarHistoria()]);
})();
// O mapa mostra-se logo que tem ruas, com os autocarros em pontos; as casas entram depois, à vista
let aberto = null, tirarCedo = null, transportes;
function mostrarMapa() {
  if (caixaMapa.classList.contains('pronto')) return;
  caixaMapa.classList.add('pronto');
  $('#espera').textContent = '';
  setTimeout(() => $('.capa')?.closest('picture').remove(), 1200);
}
function mostrarCedo() {
  const lista = fetch('/api/autocarros', { signal: AbortSignal.timeout(6000) }).then((r) => (r.ok ? r.json() : null)).catch(() => null), modulo = import('./cedo.js');
  aberto = new Promise((ok) => {
    const ver = () => { if (!mapa.isSourceLoaded('omt') || !mapa.areTilesLoaded()) return; mapa.off('render', ver); mostrarMapa(); ok(); };
    mapa.once('style.load', async () => {
      mapa.on('render', ver); setTimeout(() => { mostrarMapa(); ok(); }, 5000);
      const [r, m] = await Promise.all([lista, modulo]);
      if (r?.veiculos && !bus?.quantos) tirarCedo = m.cedo(mapa, r.veiculos);
    });
  });
}
// Os pontos saem quando os autocarros a sério já se podem desenhar
function largarCedo() { if (!tirarCedo) return; if (!monumentos.pronta()) return void setTimeout(largarCedo, 150); tirarCedo(); tirarCedo = null; }
// O que não abriu à primeira tenta-se outra vez, cada vez mais espaçado
async function insistir(ligar, n = 0) {
  if (await ligar() !== false) return contarNaCidade();
  contarNaCidade();
  setTimeout(() => insistir(ligar, n + 1), Math.min(60_000, 5000 * 2 ** n));
}
pronto.catch((e) => { console.error(e); $('#espera').textContent = 'O mapa não abriu. O teu browser precisa de WebGL ligado; a pesquisa continua a funcionar.'; });

function agulha() {
  $('#agulha').style.transform = `rotate(${-mapa.getBearing()}deg)`;
  const plano = mapa.getPitch() < 8;
  $('#vista').textContent = plano ? '3D' : '2D';
  $('#vista').setAttribute('aria-pressed', plano);
  $('#vista').setAttribute('aria-label', plano ? '3D, ver inclinado' : '2D, ver mesmo de cima');
}

// Um dedo não acerta no meio de um ponto: vale o que estiver mais perto dele
function maisPerto(o) {
  const r = movel ? 22 : 9;
  let melhor = null;
  for (const f of mapa.queryRenderedFeatures([[o.x - r, o.y - r], [o.x + r, o.y + r]], { layers: TOCAVEIS })) {
    if (f.geometry.type !== 'Point') continue;
    // Tocar no nome também conta, mas menos do que tocar no próprio ponto
    const q = mapa.project(f.geometry.coordinates), d = Math.min(Math.hypot(q.x - o.x, q.y - o.y), f.layer.type === 'symbol' ? r + 1 : Infinity);
    if (!melhor || d < melhor.d) melhor = { d, p: f.properties };
  }
  return melhor;
}

async function tocar(e) {
  const { tocado } = await import('./pecas.js');
  if (document.body.classList.contains('limpo')) return limpar(false);
  const perto = maisPerto(e.point), p = perto?.p;
  if (viagem.aEscolher) { folha.mostrar(); return viagem.tocou([e.lngLat.lng, e.lngLat.lat], p?.nome); }
  // Um autocarro ao pé da paragem só ganha se estiver mais perto do dedo do que ela
  const ganha = (id) => id && !(perto && perto.d < tocado.d) && id, b = ganha(bus?.tocar(e.point));
  if (b) return abrirAutocarro(b);
  for (const c of [metros, comboios, daUnir]) { const t = ganha(c?.tocar(e.point)); if (t) return abrirMetro(t); }
  const el = vivo?.tocar(e.point);
  if (el) return dizer(`Elétrico 1 para ${el.destino}, ${el.parado ? `parado em ${el.paragem}` : `a caminho de ${el.paragem}`}. Horas aproximadas.`);
  if (p) return ir(p.sitio);
  const m = !transportes?.ligado && monumentos?.tocar(e.point);
  if (m && historia.some((h) => h.id === m)) return ir(`historia/${m}`, { ficar: true });
  try {
    const { id } = await buscar(`/api/perto?lng=${e.lngLat.lng.toFixed(6)}&lat=${e.lngLat.lat.toFixed(6)}`);
    if (id) ir(`rua/${id}`, { ficar: true });
    else dizer('Aí não há nenhuma rua com nome. Toca mais perto de uma.');
  } catch (x) { folha.mostrar(); dizer(x.semServidor ? 'Sem ligação ao Vaivém, as ruas não abrem. Toca numa paragem, numa estação ou num autocarro.' : 'Só há ruas do concelho do Porto. Toca do lado de cá do rio.'); }
}

/* ---------- ir de A a B ---------- */
const viagem = percursos({
  buscar, dizer, calmo, aqui, mostrarFio, enquadrar, camada: () => monumentos, mapa: async () => { await pronto; return { mapa, ml }; },
  aMudar(p, comeca) { if (comeca) return mover({ center: [p[0], p[1]], zoom: Math.max(16, mapa.getZoom()), pitch: 58, duration: 1500 }); if (!mapa.isMoving()) mapa.jumpTo({ center: [p[0], p[1]] }); },
});

/* ---------- ficha de rua ou lugar ---------- */
// Paragens, estações e linhas também se fazem no aparelho, quando o servidor não responde ou demora
const DO_APARELHO = /^(paragem|estacao|gare|linha|metro|comboio)\//;
async function doAparelho(sitio) {
  const h = await (await import('./ficha-local.js')).horarioDoAparelho();
  return h?.ficha(sitio, { vivos: sitio.startsWith('paragem/') ? direta?.aChegar(sitio.slice(8)) : [] }) ?? null;
}
async function fichaDe(sitio) {
  const daqui = async (senao) => (await doAparelho(sitio).catch(() => null)) ?? senao(), rede = buscar(`${BASE}/ficha/${sitio}`);
  if (!DO_APARELHO.test(sitio)) return rede;
  const certa = rede.then((f) => (f.guardado ? daqui(() => f) : f), (e) => { if (!e.semServidor) throw e; return daqui(() => { throw e; }); });
  certa.catch(() => {});
  return Promise.race([certa, new Promise((ok) => setTimeout(ok, 2500)).then(() => daqui(() => certa))]);
}
async function ir(sitio, { ficar = false, historico = true } = {}) {
  const n = ++pedido;
  largarSeguido();
  fechar();
  try {
    const f = await fichaDe(sitio);
    if (n !== pedido) return;
    dizer();
    $('#ficha-corpo').innerHTML = f.html;
    mostrar(true);
    document.title = `${f.nome}${f.classe === 'linha' || f.classe === 'paragem' ? ' da STCP' : ['metro', 'estacao', 'comboio', 'gare'].includes(f.classe) ? '' : ', Porto'} | Vaivém`;
    if (historico) history.pushState({ sitio }, '', `${BASE}/${sitio}`);
    $('#ficha-nome').focus({ preventScroll: true });
    semRede(f);
    await marcar(f, ficar);
  } catch (e) { if (n === pedido) { folha.mostrar(); dizer(e.message); } }
}
async function marcar(f, ficar) {
  atual = f;
  prepararFicha(f);
  await pronto;
  if (atual !== f) return;
  pino?.remove();
  viagem.ativo(false);
  if (f.classe === 'historia') { verAno(f.ate ? Math.round((f.ano + f.ate) / 2) : +$('#ano').value < f.ano ? 2026 : +$('#ano').value, !!f.ate); }
  const tracos = f.tracos?.map((t) => (f.classe === 'metro' ? metros?.tracoDe(t) : f.classe === 'comboio' ? comboios?.tracoDe(t) : bus?.tracos[t])?.ll).filter(Boolean);
  mostrarFio(f.linhas ? f.linhas.map((pontos) => ({ pontos, cor: cores().selecao })) : tracos?.map((pontos) => ({ pontos, cor: f.cor })));
  aplicarFiltro();
  abrirArte(f);
  if (tracos?.length) {
    const t = tracos.flat().filter(([lng, lat]) => f.classe !== 'comboio' || (lng > -8.7 && lng < -8.53 && lat > 41.09 && lat < 41.23)), x = t.map((p) => p[0]), y = t.map((p) => p[1]);
    return ficar || enquadrar([Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]);
  }
  if (!f.linhas && f.classe !== 'historia' && !arteDe(f)) {
    const el = Object.assign(document.createElement('div'), { className: 'pino' });
    pino = new ml.Marker({ element: el, anchor: 'bottom' }).setLngLat(f.centro).addTo(mapa);
  }
  if (ficar) return;
  if (f.camara) return mover({ center: f.centro, zoom: f.camara[0] - (estreito.matches ? 0.7 : 0), pitch: f.camara[1], bearing: f.camara[2] });
  const pitch = mapa.getPitch() < 8 ? 0 : 55;
  if (!f.linhas) return mover({ center: f.centro, zoom: f.tipo === 'Zona' ? 15.4 : f.id === 'she-changes' || /guerra-peninsular/.test(f.id) ? 17.8 : arteDe(f) ? 19 : ['paragem', 'estacao', 'gare'].includes(f.classe) ? 17.1 : 17, pitch });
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
  if (f) folha.mostrar();
}
function largar(historico = true) {
  pedido++;
  largarSeguido();
  clearInterval(relogioFicha);
  atual = null;
  abrirArte(null);
  mostrar(false);
  document.title = 'Vaivém: o Porto em 3D, visto de cima';
  pino?.remove();
  mostrarFio(null);
  if (anoAntes !== null) verAno(anoAntes);
  aplicarFiltro();
  if (aba === 'ir') viagem.ativo(true);
  q.value = '';
  $('#limpar').hidden = true;
  if (historico && location.pathname !== (BASE || '/')) history.pushState({}, '', BASE || '/');
}
$('#voltar').onclick = () => { largar(); $('.abas [aria-selected=true]').focus({ preventScroll: true }); };
addEventListener('popstate', () => viagemDentro?.sair());
addEventListener('popstate', () => { const m = location.pathname.slice(BASE.length).match(/^\/((rua|lugar|porta|paragem|linha|historia|estacao|metro|gare|comboio)\/[a-z0-9-]+)$/); m ? ir(m[1], { historico: false }) : largar(false); });
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-ir]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  ir(a.dataset.ir);
});

/* ---------- sem rede e instalar ---------- */
function avisarRede(falta, comAutocarros = false) {
  const e = $('#sem-rede'), t = !falta ? '' : comAutocarros ? 'Sem ligação ao Vaivém. O mapa, as paragens e os autocarros em direto funcionam; a pesquisa e os percursos não.' : 'Sem rede. Não há posições em direto, mas os horários guardados continuam.';
  if (falta && !comAutocarros && direta && navigator.onLine) return;
  if (e.textContent === t) return;
  e.hidden = !falta;
  e.textContent = t;
}
addEventListener('offline', () => avisarRede(true));
addEventListener('online', () => { avisarRede(false); if (bus) lerAutocarros(); });
/** Uma ficha guardada traz horas velhas: refazem-se com o horário deste aparelho. */
async function semRede(f) {
  if (!f.guardado) return;
  const e = $('#passagens'), { seguintes, listaGuardada } = await import('./horario.js');
  if (!e) { const o = $('#ficha-corpo .acoes'); if (['linha', 'metro', 'comboio'].includes(f.classe) && !$('#ficha-corpo .de-antes')) o?.after(Object.assign(document.createElement('p'), { className: 'nota de-antes', textContent: `Sem rede. As partidas são as que viste às ${f.guardado.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })}.` })); return; }
  const h = await buscar(`/api/horario/${f.classe}/${f.id}`).catch(() => null);
  if (e.isConnected) e.replaceChildren(listaGuardada(h && seguintes(h), f.classe === 'gare'));
}
const guardarFavoritos = async () => { if (navigator.onLine) (await import('./horario.js')).guardarHorarios(favoritos.todos().map((f) => f.sitio)); };
let convite;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); convite = e; $('#instalar').hidden = false; });
addEventListener('appinstalled', () => { $('#instalar').hidden = true; dizer('O Vaivém ficou instalado.'); });
$('#instalar').onclick = async () => {
  if (!convite) return dizer('No iPhone: toca em Partilhar e depois em Adicionar ao ecrã principal.');
  convite.prompt(); if ((await convite.userChoice).outcome === 'accepted') $('#instalar').hidden = true; convite = null;
};
// No iPhone não há convite: explica-se como se faz
if (/iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone) $('#instalar').hidden = false;
pronto.then(() => { if (movel) setTimeout(async () => { try { await (await import('./leve.js')).guardarPorto(mapa); } catch { /* tenta na próxima vez */ } }, 15_000); }, () => {});
pronto.then(() => setTimeout(async () => { try { await (await import('./ficha-local.js')).guardarHorarioTodo(); } catch { /* tenta na próxima vez */ } }, movel ? 6000 : 12_000), () => {});
pronto.finally(() => navigator.serviceWorker?.register('/sw.js').then(guardarFavoritos).catch(() => {}));

/* ---------- pesquisa ---------- */
// Os resultados aparecem à medida que se escreve; sem nada escrito, mostra os últimos que se abriram
const RECENTES = 'vaivem:recentes', recentes = () => { try { return JSON.parse(localStorage.getItem(RECENTES)) ?? []; } catch { return []; } };
const SINAIS = { rua: '<path d="M8 3 5 21M16 3l3 18M12 4v3M12 11v3M12 18v2"/>', porta: '<path d="M6 21V4h12v17M3.5 21h17M14.5 12.500v.1"/>', transporte: '<rect x="5" y="4" width="14" height="13" rx="3"/><path d="M5 11.500h14M8 20v-3M16 20v-3"/>', recente: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>', sitio: '<path d="M12 21c4.5-5 7-8.3 7-11.500a7 7 0 0 0-14 0C5 12.7 7.5 16 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>' };
let achados = [], ativo = -1, espera, ultima = 0, guarda = new Map();
const fechar = () => { lista.hidden = true; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); ativo = -1; $('#corpo').hidden = false; };
const sinal = (r) => {
  const b = r.grupo || r.classe === 'grupo' ? document.querySelector(`[data-grupo="${r.grupo ?? r.id}"] svg`)?.cloneNode(true) : null;
  if (b) return b;
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  for (const [k, v] of Object.entries({ viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' })) s.setAttribute(k, v);
  s.innerHTML = SINAIS[r.recente ? 'recente' : SINAIS[r.classe] ? r.classe : ['paragem', 'linha', 'estacao', 'metro', 'gare', 'comboio'].includes(r.classe) ? 'transporte' : 'sitio'];
  return s;
};
// Marca no nome as letras que já se escreveram
const simples = (t) => [...t].map((c) => c.normalize('NFD')[0].toLowerCase()).join('');
function marcado(nome, texto, em = 'strong') {
  const no = document.createElement(em), n = simples(nome), corte = new Set();
  for (const p of simples(texto).split(/[^a-z0-9]+/).filter(Boolean)) for (const m of n.matchAll(new RegExp(`(?<![a-z0-9])${p}`, 'g'))) for (let i = 0; i < p.length; i++) corte.add(m.index + i);
  const letras = [...nome];
  for (let i = 0; i < letras.length;) { let j = i; while (j < letras.length && corte.has(j) === corte.has(i)) j++; const t = letras.slice(i, j).join(''); no.append(corte.has(i) ? Object.assign(document.createElement('mark'), { textContent: t }) : t); i = j; }
  return no;
}
function desenhar() {
  const meu = onde.qual(), escrito = q.value.trim();
  lista.replaceChildren(...achados.map((r, i) => {
    const li = Object.assign(document.createElement('li'), { id: `r${i}` }), corpo = Object.assign(document.createElement('div'), { className: 'texto' });
    li.setAttribute('role', 'option');
    li.setAttribute('aria-selected', i === ativo);
    if (r.cor) li.style.setProperty('--cor', r.cor), li.classList.add('de-linha');
    const nome = r.classe === 'grupo' ? document.querySelector(`[data-grupo="${r.id}"] span`)?.textContent ?? r.id : r.nome;
    corpo.append(marcado(nome, escrito), r.outro && !r.recente ? marcado(`${r.outro}, ${[r.tipo, r.concelho !== 'Porto' ? r.concelho : null].filter(Boolean).join(', ')}`, escrito, 'span') : Object.assign(document.createElement('span'), { textContent: r.classe === 'grupo' ? `Mostrar ${r.quantos} no mapa` : [r.outro, r.tipo, r.dentro ? `em ${r.dentro}` : r.morada ?? r.freguesias?.[0]?.split(',')[0], r.concelho && r.concelho !== 'Porto' ? r.concelho : null].filter(Boolean).join(', ') }));
    li.append(sinal(r), corpo);
    if (meu && r.centro) { const d = Math.hypot((r.centro[0] - meu[0]) * 83830, (r.centro[1] - meu[1]) * 111195); li.append(Object.assign(document.createElement('small'), { textContent: d < 1000 ? `${Math.max(10, Math.round(d / 10) * 10)} m` : `${(d / 1000).toFixed(1).replace('.', ',')} km` })); }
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
function escolher(i) {
  const r = achados[i]; if (!r) return;
  if (r.classe === 'grupo') { q.value = ''; $('#limpar').hidden = true; achados = []; q.blur(); fechar(); if (!ligados.has(r.id)) document.querySelector(`[data-grupo="${r.id}"]`)?.click(); if (folha.nivel() === 'alto') folha.mostrar(); return; }
  q.value = r.nome; q.blur();
  const { recente, outro, ...novo } = r;
  try { localStorage.setItem(RECENTES, JSON.stringify([novo, ...recentes().filter((x) => x.classe !== r.classe || x.id !== r.id)].slice(0, 6))); } catch { /* sem memória */ }
  ir(`${r.classe}/${r.id}`);
}
async function procurar() {
  const t = q.value.trim(), n = ++ultima;
  $('#limpar').hidden = !q.value;
  if (t.length < 2) { achados = t ? [] : recentes().map((r) => ({ ...r, recente: true })); ativo = -1; dizer(); return achados.length && document.activeElement === q ? desenhar() : fechar(); }
  try {
    // O centro do mapa serve para pôr primeiro o que está mais perto
    const c = mapa?.getCenter(), perto = c && c.lng > -8.8 && c.lng < -8.4 && c.lat > 41 && c.lat < 41.3 ? `&lng=${c.lng.toFixed(2)}&lat=${c.lat.toFixed(2)}` : '', url = `/api/pesquisa?q=${encodeURIComponent(t)}${perto}`;
    const { resultados, porta } = guarda.get(url) ?? await buscar(url);
    guarda.set(url, { resultados, porta }); if (guarda.size > 60) guarda.delete(guarda.keys().next().value);
    if (n !== ultima) return;
    achados = resultados; ativo = -1; desenhar();
    dizer(!achados.length ? 'Nada com esse nome. Experimenta só uma parte do nome, ou o tipo de sítio.' : porta ? 'Não encontrei esse número: mostro a rua toda.' : '');
  } catch (e) { if (n === ultima) dizer(e.message); }
}
q.oninput = () => { clearTimeout(espera); espera = setTimeout(procurar, 70); };
q.onfocus = () => { if (q.value) q.select(); else procurar(); };
q.onblur = () => setTimeout(() => { if (document.activeElement !== q) fechar(); }, 120);
q.onkeydown = (e) => {
  if (e.key === 'Escape') { if (!lista.hidden) fechar(); else { q.value = ''; procurar(); } }
  if (lista.hidden || !['ArrowDown', 'ArrowUp'].includes(e.key)) return;
  e.preventDefault();
  ativo = (ativo + (e.key === 'ArrowDown' ? 1 : -1) + achados.length) % achados.length;
  desenhar();
};
$('.procura').onsubmit = async (e) => { e.preventDefault(); clearTimeout(espera); const i = ativo; if (i < 0) await procurar(); escolher(Math.max(0, i)); };
$('#lingua').onclick = (e) => { e.preventDefault(); location.href = BASE ? location.pathname.slice(3) || '/' : `/en${location.pathname === '/' ? '' : location.pathname}`; };
$('#limpar').onclick = () => { q.value = ''; procurar(); q.focus(); };
addEventListener('keydown', (e) => { if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); } });

/* ---------- grupos e voos ---------- */
// Cada grupo liga-se e desliga-se sozinho; os que ficam ligados voltam na próxima visita
const GRUPOS_CHAVE = 'vaivem:grupos', botoesGrupo = [...document.querySelectorAll('[data-grupo]')], ligados = new Map();
const pedidos = new Map(), lerGrupo = (g) => { if (!pedidos.has(g)) pedidos.set(g, buscar(`/api/grupos/${g}`).catch((e) => { pedidos.delete(g); throw e; })); return pedidos.get(g); };
let figuras, aberta = null, horas = null;
const abertos = $('#so-abertos'), COM_HORAS = ['supermercados', 'shoppings', 'farmacias', 'wc', 'restaurantes', 'cafes', 'lojas', 'saude'], EN = BASE ? { 'Casa de banho': 'Toilet', Bebedouro: 'Drinking water' } : {};
const arteDe = (f) => (['Estátua', 'Busto', 'Escultura'].includes(f?.tipo) ? 'estatuas' : f?.tipo === 'Fonte' ? 'fontes' : null);
// A ficha de uma estátua mostra-a em 3D mesmo com o grupo desligado
const abrirArte = (f) => { const g = arteDe(f); if (g !== aberta) { aberta = g; mostrarGrupos().catch(() => {}); } };
async function mostrarGrupos() {
  botoesGrupo.forEach((b) => b.setAttribute('aria-pressed', ligados.has(b.dataset.grupo)));
  $('#tirar-grupos').hidden = !ligados.size;
  try { localStorage.setItem(GRUPOS_CHAVE, JSON.stringify([...ligados.keys()])); } catch { /* vale até fechar a página */ }
  await pronto;
  if (COM_HORAS.some((g) => ligados.has(g))) horas ??= await import('./aberto.js');
  let semHora = 0, fechados = 0;
  const ponto = (o, g) => {
    const e = COM_HORAS.includes(g) ? horas?.estado(o.horario) : null;
    // As casas de banho quase nunca têm horário: essas ficam, a não ser que se saiba que estão fechadas
    if (abertos.checked && COM_HORAS.includes(g)) { if (e && !e.aberto) { fechados++; return []; } if (!e && g !== 'wc') { semHora++; return []; } }
    return { type: 'Feature', properties: { sitio: `${o.classe}/${o.id}`, nome: EN[o.nome] ?? o.nome, grupo: g, ...(e && !e.aberto && { fechado: 1 }) }, geometry: { type: 'Point', coordinates: o.centro } };
  };
  mapa.getSource('grupo').setData({ type: 'FeatureCollection', features: [...ligados].flatMap(([g, l]) => (l ?? []).flatMap((o) => ponto(o, g))) });
  const nota = $('#abertos-nota'), usa = COM_HORAS.some((g) => ligados.get(g));
  nota.hidden = !usa;
  nota.textContent = !usa ? '' : abertos.checked ? `Escondi ${fechados} fechados e ${semHora} sem horário conhecido.` : 'Os que estão fechados aparecem mais apagados.';
  // As estátuas e as fontes em 3D só se descarregam quando alguém as liga
  const arte = ['estatuas', 'fontes'].filter((g) => ligados.get(g) || g === aberta);
  if (arte.length || figuras) { figuras ??= import('./estatuas.js').then((m) => m.estatuas(monumentos)); const f = await figuras; for (const g of ['estatuas', 'fontes']) f.ver(g, ligados.get(g) ?? (g === aberta ? await lerGrupo(g) : null)); mapa.triggerRepaint(); }
}
async function ligarGrupo(g) {
  ligados.set(g, null);
  await mostrarGrupos();
  const l = await lerGrupo(g).catch((e) => { ligados.delete(g); mostrarGrupos(); throw e; });
  if (!ligados.has(g)) return null;
  ligados.set(g, l);
  await mostrarGrupos();
  return l;
}
botoesGrupo.forEach((b) => {
  b.onclick = async () => {
    const g = b.dataset.grupo;
    if (ligados.delete(g)) { dizer(''); return mostrarGrupos(); }
    try {
      const l = await ligarGrupo(g);
      if (!l) return;
      dizer(`${l.length} no mapa. Toca num ponto para saber mais.`);
      // Só recua se aqui à volta não houver nenhum
      const vista = mapa.getBounds();
      if (mapa.getZoom() > 14.2 && !l.some((o) => vista.contains(o.centro))) mover({ center: [-8.6165, 41.1515], zoom: estreito.matches ? 12.8 : 13.9, pitch: 50 });
    } catch (e) { dizer(e.message); }
  };
});
try { abertos.checked = localStorage.getItem('vaivem:abertos') === '1'; } catch { /* sem memória */ }
abertos.onchange = () => { try { localStorage.setItem('vaivem:abertos', abertos.checked ? '1' : '0'); } catch { /* vale até fechar a página */ } if (abertos.checked && !COM_HORAS.some((g) => ligados.has(g))) dizer('Liga primeiro os supermercados, os shoppings ou as farmácias.'); mostrarGrupos(); };
setInterval(() => { if (!document.hidden && COM_HORAS.some((g) => ligados.has(g))) mostrarGrupos(); }, 60_000);
$('#tirar-grupos').onclick = () => { ligados.clear(); dizer(''); mostrarGrupos(); botoesGrupo[0].focus(); };
try { for (const g of JSON.parse(localStorage.getItem(GRUPOS_CHAVE)) ?? []) if (botoesGrupo.some((b) => b.dataset.grupo === g)) ligarGrupo(g).catch(() => {}); } catch { /* sem memória */ }
const voar = (n, d = 4200) => { const v = voos[n]; if (folha.nivel() === 'alto') folha.mostrar(); mover({ center: v.centro, zoom: v.camara[0] - (estreito.matches ? 0.5 : 0), pitch: v.camara[1], bearing: v.camara[2], duration: d, curve: 1.5 }); };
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
// No telemóvel não há botão do norte: visto de cima, o mapa fica logo direito
comando('#vista', () => suave(mapa.getPitch() < 8 ? { pitch: 60 } : { pitch: 0, ...(movel && { bearing: 0 }) }));
/* ---------- só a cidade ---------- */
let escondidas = [];
function limpar(sim) {
  document.body.classList.toggle('limpo', sim);
  monumentos?.limpo(sim);
  if (sim) escondidas = mapa.getStyle().layers.filter((l) => (['symbol', 'circle'].includes(l.type) || ['transito', 'metro', 'metro-tunel', 'selecao', 'selecao-halo'].includes(l.id)) && l.layout?.visibility !== 'none').map((l) => l.id);
  for (const l of escondidas) if (mapa.getLayer(l)) mapa.setLayoutProperty(l, 'visibility', sim ? 'none' : 'visible');
  const s = $('#sair-limpo');
  s.hidden = !sim;
  if (sim) { s.classList.remove('apagado'); setTimeout(() => s.classList.add('apagado'), 3200); s.focus({ preventScroll: true }); } else { escondidas = []; $('#limpo').focus({ preventScroll: true }); }
}
comando('#limpo', () => limpar(true));
$('#sair-limpo').onclick = () => limpar(false);
addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('limpo')) limpar(false); });
const onde = criarPosicao({ botao: $('#aqui'), convite: $('#convite'), dizer, mover, livre: () => !seguido && !viagemDentro && !passeio, pegar: async () => { await pronto; return { mapa, ml }; } });
function aqui() { return onde.agora(); }
pronto.then(() => onde.comecar({ movel, voar: location.pathname.replace(/^\/en/, '').length < 2 })).catch(() => {});

/* ---------- desenhar por cima do mapa ---------- */
const cores = () => paleta;
function mostrarFio(l) {
  monumentos?.fio(l);
  mapa?.getSource('selecao')?.setData(l?.length ? { type: 'FeatureCollection', features: l.map(({ pontos, cor }) => ({ type: 'Feature', properties: { cor }, geometry: { type: 'LineString', coordinates: pontos.map((p) => p.slice(0, 2)) } })) } : VAZIO);
}
function enquadrar([a, b, c, d]) {
  const pitch = mapa.getPitch() < 8 ? 0 : 45, bearing = mapa.getBearing(), v = mapa.cameraForBounds([a, b, c, d], { padding: 30, maxZoom: 16.6, bearing, pitch });
  mover({ center: [(a + c) / 2, (b + d) / 2], zoom: Math.max(11.8, Math.min(16.6, (v?.zoom ?? 14) - 0.15)), pitch, bearing, duration: 1600 });
}

/* ---------- autocarros ---------- */
async function ligarAutocarros() {
  try {
    const m = await import('./autocarros.js');
    rede = await buscar('/api/rede?v=3');
    bus = m.autocarros(monumentos, mapa, rede, { movel, calmo });
    window.__bus = bus;
    verTransportes();
    mapa.getSource('paragens').setData({ type: 'FeatureCollection', features: rede.paragens.map(([id, nome, lng, lat]) => ({ type: 'Feature', properties: { sitio: `paragem/${id}`, nome }, geometry: { type: 'Point', coordinates: [lng, lat] } })) });
    aplicarFiltro();
    await lerAutocarros();
    setInterval(() => { const e = $('#neste-momento'), a = e && atual?.classe === 'autocarro' && bus.agora(atual.id); if (e) e.textContent = !a ? '' : a.parado ? `Agora, por estimativa: parado em ${a.paragem}` : a.a < 15 ? `Agora, por estimativa: a chegar a ${a.paragem}` : `Agora, por estimativa: a ${a.a < 1000 ? `${Math.round(a.a / 10) * 10} m` : `${(a.a / 1000).toFixed(1).replace('.', ',')} km`} de ${a.paragem}`; }, 500);
    clearInterval(relogioBus);
    relogioBus = setInterval(() => { if (!document.hidden) lerAutocarros(); }, 15_000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) lerAutocarros(); });
  } catch (e) { console.error(e); $('#frota-estado').textContent = e.message; return false; }
}
// Um horário guardado de manhã serve à tarde, com o relógio do aparelho; de um dia para o outro, não
function acertarHoras(d) {
  if (!d.guardado) return false;
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts().map((x) => [x.type, x.value]));
  d.seg = +p.hour * 3600 + +p.minute * 60 + +p.second;
  return !!d.dia && d.dia !== p.year + p.month + p.day;
}
async function ligarUnir() {
  const estado = $('#unir-estado');
  try {
    const [m, r] = await Promise.all([import('./unir.js'), buscar('/api/unir')]);
    if (acertarHoras(r)) return (estado.textContent = 'Sem rede, e o horário da UNIR de hoje não ficou guardado.');
    daUnir = m.unir(monumentos, mapa, r, { movel, calmo });
    window.__unir = daUnir;
    verTransportes(); aplicarFiltro();
    const contar = () => { const n = daUnir.quantos(); estado.textContent = n ? `${n} ${n === 1 ? 'autocarro' : 'autocarros'} da UNIR em viagem, em ${daUnir.quantasLinhas()} linhas, segundo o horário. As posições são estimadas e não contam com atrasos.` : 'A esta hora não há autocarros da UNIR em viagem, segundo o horário.'; };
    contar();
    setInterval(contar, 30_000);
  } catch (e) { console.error(e); estado.textContent = `Os autocarros da UNIR não apareceram. ${e.message}`; return false; }
}
async function ligarMetro() {
  const estado = $('#metro-estado');
  try {
    const m = await import('./metros.js');
    redeDoMetro = await buscar('/api/metro');
    if (acertarHoras(redeDoMetro)) return (estado.textContent = 'Sem rede, e o horário do metro de hoje não ficou guardado.');
    metros = m.metros(monumentos, mapa, redeDoMetro, { movel, calmo });
    window.__metros = metros;
    verTransportes();
    mapa.getSource('metro').setData(metros.desenho);
    mapa.getSource('estacoes').setData({ type: 'FeatureCollection', features: redeDoMetro.estacoes.map(([id, nome, lng, lat]) => ({ type: 'Feature', properties: { sitio: `estacao/${id}`, nome }, geometry: { type: 'Point', coordinates: [lng, lat] } })) });
    aplicarFiltro();
    const contar = () => { const n = metros.quantos(); estado.textContent = `${n ? `${n} metros em viagem a esta hora` : 'A esta hora não há metros em viagem'}, segundo o horário. As posições são estimadas: o Metro do Porto não as publica.${redeDoMetro.certo ? '' : ' O horário publicado já acabou, por isso uso o último.'}`; };
    contar();
    setInterval(contar, 30_000);
    if (atual?.classe === 'metro') marcar(atual, false);
  } catch (e) { console.error(e); estado.textContent = `O metro não apareceu. ${e.message}`; return false; }
}
let leve, rodas, zonasLentas = null;
async function ligarVida() {
  const estado = $('#vida-estado');
  try {
    const m = await import('./vida.js');
    vivo = m.vida(monumentos, mapa, await buscar('/api/eletrico').then((d) => (acertarHoras(d), d)), { movel, calmo, luz: () => luz.estado() });
    window.__vida = vivo;
    const e = await import('./estacoes.js'), festa = e.natal(monumentos, mapa, { luz: () => luz.estado(), calmo }), qual = $('#estacao-ano');
    povo = (await import('./ruas.js')).ruas(monumentos, mapa, { movel, calmo, luz: () => luz.estado() });
    window.__ruas = povo;
    rodas = (await import('./trafego.js')).trafego(monumentos, mapa, { geometria: povo.carro, movel, calmo, luz: () => luz.estado(), autocarros: () => [...(bus?.posicoes() ?? []), ...(daUnir?.posicoes() ?? [])] });
    window.__rodas = rodas; window.__nitidez.aberto();
    if (zonasLentas) rodas.zonas(zonasLentas);
    // Sem escolha, é a estação de hoje, e as luzes de Natal só na altura delas
    const vestir = () => { const v = qual.value; monumentos.estacao(v === '' ? e.estacaoDe(new Date()) : v === '4' ? e.INVERNO : +v); festa.ver(v === '4' || (v === '' && e.eNatal(new Date()))); };
    qual.onchange = vestir; vestir();
    verTransportes(); aplicarFiltro();
    const contar = () => { const n = vivo.quantos(); estado.textContent = `${n ? `${n} ${n === 1 ? 'elétrico' : 'elétricos'} na linha 1, entre o Infante e o Passeio Alegre` : 'A esta hora não há elétricos'}. O percurso é o verdadeiro, mas as horas são aproximadas: a STCP não põe os elétricos nos dados abertos. ${vivo.aNavegar() ? 'Os barcos andam às horas a que costuma haver cruzeiros.' : 'A esta hora, ou com este tempo, não costuma haver cruzeiros no Douro.'} As filas de carros aparecem onde os autocarros vão mais lentos do que é normal. O resto do movimento é uma estimativa pela hora, pelo dia e pela chuva.`; };
    contar();
    setInterval(contar, 30_000);
  } catch (e) { console.error(e); estado.textContent = `Os barcos e o elétrico não apareceram. ${e.message}`; }
}
async function ligarComboios() {
  const estado = $('#comboios-estado');
  try {
    const m = await import('./metros.js');
    redeDosComboios = await buscar('/api/comboios');
    if (acertarHoras(redeDosComboios)) return (estado.textContent = 'Sem rede, e o horário dos comboios de hoje não ficou guardado.');
    comboios = m.metros(monumentos, mapa, redeDosComboios, { movel, calmo, comboio: true });
    window.__comboios = comboios;
    verTransportes();
    mapa.getSource('gares').setData({ type: 'FeatureCollection', features: redeDosComboios.estacoes.filter((g) => g[4]).map(([id, nome, lng, lat]) => ({ type: 'Feature', properties: { sitio: `gare/${id}`, nome }, geometry: { type: 'Point', coordinates: [lng, lat] } })) });
    aplicarFiltro();
    const contar = () => { const n = comboios.quantos(); estado.textContent = `${n ? `${n} ${n === 1 ? 'comboio' : 'comboios'} em viagem entre Aveiro, Braga, Guimarães e o Marco` : 'A esta hora não há comboios em viagem'}, segundo o horário. As posições são estimadas e não contam com atrasos.${redeDosComboios.certo ? '' : ' O horário publicado já acabou, por isso uso o último.'}`; };
    contar();
    setInterval(contar, 30_000);
    if (atual?.classe === 'comboio') marcar(atual, false);
  } catch (e) { console.error(e); estado.textContent = `Os comboios não apareceram. ${e.message}`; return false; }
}
function abrirMetro(id) {
  const deles = [comboios, daUnir].find((c) => c?.tem(id)) ?? metros;
  const n = ++pedido;
  largarSeguido(); clearInterval(relogioFicha); fechar(); dizer();
  const f = deles.ficha(id);
  if (!f) return;
  atual = { classe: 'veiculo', id, linha: f.linha.id, comboio: deles === comboios, unir: deles === daUnir };
  viagem.ativo(false); pino?.remove();
  deles.escolher(id);
  mostrarFio([{ pontos: deles.traco(id), cor: f.linha.cor }]);
  aplicarFiltro();
  let dados;
  const desenhar = async () => {
    const g = deles.ficha(id), { cartaoMetro } = await import('./fichas.js');
    if (n !== pedido) return;
    if (!g) { dizer(`Este ${atual?.comboio ? 'comboio' : atual?.unir ? 'autocarro' : 'metro'} chegou ao fim da linha.`); return largar(); }
    const foco = document.activeElement?.id === 'seguir';
    dados = g; cartao(g);
    $('#ficha-corpo').replaceChildren(cartaoMetro(g, seguido === id, () => { seguido === id ? largarSeguido() : seguir(id); cartao(dados); $('#seguir').textContent = seguido ? 'Deixar de seguir' : 'Seguir no mapa'; }, () => entrarNo(id)));
    if (foco) $('#seguir').focus();
  };
  desenhar().then(() => {
    if (n !== pedido) return;
    mostrar(true);
    document.title = `${atual.comboio ? 'Comboio' : atual.unir ? 'Autocarro' : 'Metro'} ${f.linha.nome} para ${f.destino} | Vaivém`;
    $('#ficha-nome').focus({ preventScroll: true });
    relogioFicha = setInterval(() => { if (!document.hidden) desenhar(); }, 10_000);
  });
}
async function lerTransito() {
  try {
    const t = await buscar('/api/transito'), e = $('#transito-estado'), n = t.zonas.length * 50;
    zonasLentas = t.zonas; rodas?.zonas(t.zonas);
    mapa.getSource('transito')?.setData({ type: 'FeatureCollection', features: t.zonas.map((z) => ({ type: 'Feature', properties: { nivel: z.nivel, autocarros: z.autocarros, kmh: z.kmh }, geometry: { type: 'LineString', coordinates: z.pontos } })) });
    e.textContent = !t.pronto ? 'A medir o trânsito pelo andamento dos autocarros. Demora um ou dois minutos.' : `${n ? `${n < 1000 ? `${n} m` : `${(n / 1000).toFixed(1).replace('.', ',')} km`} de ruas mais lentas do que é normal a esta hora.` : 'Nenhuma rua mais lenta do que é normal a esta hora.'} Medido em ${String(t.km).replace('.', ',')} km por onde passaram autocarros nos últimos 15 minutos.`;
  } catch { /* fica a última leitura */ }
}
let direta = null;
async function lerAutocarros() {
  const estado = $('#frota-estado');
  try {
    // Longe do servidor, o telemóvel pergunta ele próprio à fonte
    const r = await buscar('/api/autocarros').catch(async (e) => {
      if (!rede?.padroes || !navigator.onLine) throw e;
      direta ??= (await import('./frota-direta.js')).frotaDireta(rede, bus.tracos);
      const d = await direta.lista().catch(() => { throw e; });
      avisarRede(true, true);
      return d;
    });
    bus.atualizar(r.veiculos); largarCedo();
    if (!r.direta) lerTransito();
    const conta = new Map();
    for (const v of r.veiculos) conta.set(v[1], (conta.get(v[1]) ?? 0) + 1);
    document.querySelectorAll('#linhas [data-linha]').forEach((a) => a.classList.toggle('parada', !conta.has(a.dataset.linha)));
    const n = r.veiculos.length;
    estado.textContent = (n ? `${n} ${n === 1 ? 'autocarro' : 'autocarros'} da STCP na rua agora, em ${conta.size} linhas.` : 'Agora não há autocarros da STCP na rua.') + (r.outroHorario ? ' Hoje a STCP anda com um horário especial.' : n < 40 ? ' À noite e nos feriados há menos.' : '') + (r.atrasada ? ' A fonte está a falhar: estas posições podem ter alguns minutos.' : '');
    contarNaCidade();
    if (atual?.classe === 'linha') naRua(atual.id);
    if (seguido && !bus.frota.has(seguido) && !metros?.tem(seguido) && !comboios?.tem(seguido) && !daUnir?.tem(seguido)) { dizer('Este autocarro deixou de enviar a posição.'); largar(); }
  } catch (e) { estado.textContent = e.message; contarNaCidade(); }
}
// No canto do mapa: quantos autocarros andam na cidade. Um toque afasta e mostra-os todos
function contarNaCidade() {
  const e = $('#na-cidade'), n = ($('#ver-autocarros').checked && bus?.quantos || 0) + ($('#ver-unir').checked && daUnir?.quantos() || 0), t = n ? `${n} ${n === 1 ? 'autocarro' : 'autocarros'} na rua` : bus?.quantos === 0 && !daUnir ? 'A procurar autocarros' : 'Sem autocarros agora';
  e.hidden = +$('#ano').value < 2026 || !($('#ver-autocarros').checked || $('#ver-unir').checked);
  if (e.lastElementChild.textContent !== t) e.lastElementChild.textContent = t;
  e.classList.toggle('nenhum', !n);
}
$('#na-cidade').onclick = () => { largarSeguido(); if (folha.pe.matches) folha.por('baixo'); mover({ center: [-8.617, 41.158], zoom: estreito.matches ? 12.1 : 13, pitch: 40, bearing: 0 }); if (bus) lerAutocarros(); };
const naRua = (id) => { const e = $('#na-rua'); if (!e || !bus) return; const n = [...bus.frota.values()].filter((b) => b.linha.id === id).length; e.textContent = n ? `, ${n} na rua agora` : ', nenhum na rua agora'; };
async function abrirAutocarro(id) {
  const n = ++pedido;
  largarSeguido(); clearInterval(relogioFicha); fechar(); dizer();
  const b = bus.frota.get(id);
  atual = { classe: 'autocarro', id };
  viagem.ativo(false); pino?.remove();
  bus.escolher(id);
  mostrarFio(b.t ? [{ pontos: b.t.ll, cor: b.linha.cor }] : null);
  aplicarFiltro();
  let dados;
  const desenhar = async () => {
    try {
      const f = await buscar(`/api/autocarros/${id}`).catch((e) => { const d = direta?.ficha(id); if (!d) throw e; return d; });
      if (n !== pedido) return;
      const { cartaoAutocarro } = await import('./fichas.js');
      const aSeguir = seguido === id;
      dados = f; cartao(f);
      $('#ficha-corpo').replaceChildren(cartaoAutocarro(f, aSeguir, () => { seguido === id ? largarSeguido() : seguir(id); cartao(dados); $('#seguir').textContent = seguido ? 'Deixar de seguir' : 'Seguir no mapa'; }, () => entrarNo(id)));
      return true;
    } catch (e) { if (n === pedido) dizer(e.message); }
  };
  if (!await desenhar()) return;
  mostrar(true);
  document.title = `Linha ${b.linha.nome} em direto | Vaivém`;
  $('#ficha-nome').focus({ preventScroll: true });
  relogioFicha = setInterval(() => { if (!document.hidden) desenhar(); }, 15_000);
}
async function entrarNo(id) {
  const quem = quemLeva(id);
  if (viagemDentro || !quem.olho(id)) return;
  largarSeguido();
  // Lá de dentro vê-se a cidade: precisa das casas
  if (transportes?.ligado) transportes.por(false, { mexer: false });
  const [{ entrar }, { cartaoTitulo }] = await Promise.all([import('./dentro.js'), import('./fichas.js')]);
  const b = quem === bus ? bus.frota.get(id) : quem.ficha(id);
  if (!b) return;
  document.body.classList.add('a-bordo');
  const proxima = () => {
    if (quem !== bus) { const f = quem.ficha(id); return f && `${f.agora[0].toUpperCase()}${f.agora.slice(1)}`; }
    const a = bus.agora(id);
    return a?.paragem ? (a.parado ? `Parado em ${a.paragem}` : `Próxima paragem: ${a.paragem}`) : 'Sem posição certa nesta parte da linha';
  };
  viagemDentro = entrar({ mapa, camada: monumentos, quem, id, titulo: cartaoTitulo(b.linha, b.destino), cor: b.linha.cor, altura: quem === bus || quem === daUnir ? 2.35 : 2.7, sitios: historia, agora: proxima, calmo: calmo.matches, aoSair(quis) {
    viagemDentro = null; document.body.classList.remove('a-bordo'); aplicarFiltro();
    if (!quis) dizer('Esta viagem acabou.');
    $('#estou')?.focus();
  } });
}
/* ---------- a seguir: o painel encolhe para um cartão ---------- */
function cartao(f) {
  if (!seguido) return;
  const p = f.seguintes[0], c = $('#viagem');
  import('./fichas.js').then(({ cartaoTitulo }) => { if (seguido) $('#viagem-linha').replaceChildren(...cartaoTitulo(f.linha, f.destino).childNodes); });
  c.style.setProperty('--cor', f.linha.cor);
  const [nome, quanto] = p ? [p.nome, p.min < 1 ? 'a chegar' : `${p.min} min`] : ['Fim da linha', ''];
  if ($('#viagem-paragem').textContent !== nome) $('#viagem-paragem').textContent = nome;
  $('#viagem-min').textContent = quanto;
}
function encolher(sim) {
  if (document.body.classList.contains('a-seguir') === sim) return;
  document.body.classList.toggle('a-seguir', sim);
  $('#viagem').hidden = !sim;
  if (!sim) folha.por(folha.nivel());
}
new ResizeObserver(() => { if (estreito.matches && document.body.classList.contains('a-seguir')) document.documentElement.style.setProperty('--folha', `${$('#viagem').offsetHeight + 8}px`); }).observe($('#viagem'));
$('#viagem-parar').onclick = () => { largarSeguido(); $('#seguir')?.focus(); };
$('#viagem-tudo').onclick = () => { encolher(false); folha.mostrar(); mapa.setPadding(margem()); $('#seguir')?.focus({ preventScroll: true }); };
const quemLeva = (id) => [metros, comboios, daUnir].find((c) => c?.tem(id)) ?? bus;
function seguir(id) {
  const quem = quemLeva(id), p = quem.onde(id);
  if (!p) return;
  seguido = id;
  encolher(true);
  $('#viagem-parar').focus({ preventScroll: true });
  // A câmara vai atrás do autocarro, virada para onde ele vai, para as casas não o taparem
  let vira = true;
  mover({ center: p, zoom: Math.max(18.5, mapa.getZoom()), pitch: 60, bearing: quem.rumo(id) ?? mapa.getBearing(), duration: 1400 });
  mapa.once('rotatestart', (e) => { if (e.originalEvent) vira = false; });
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const passo = () => {
    if (seguido !== id) return;
    const q = quem.onde(id), r = quem.rumo(id);
    if (q && !mapa.isMoving()) {
      const agora = mapa.getBearing(), falta = r === null ? 0 : ((((r - agora) % 360) + 540) % 360) - 180;
      mapa.jumpTo(vira && !calmo && Math.abs(falta) > 0.3 ? { center: q, bearing: agora + falta * 0.025 } : { center: q });
    }
    requestAnimationFrame(passo);
  };
  setTimeout(passo, 1500);
}
function largarSeguido() { if (seguido) { seguido = null; encolher(false); const b = $('#seguir'); if (b) b.textContent = 'Seguir no mapa'; } if (atual?.classe !== 'autocarro') bus?.escolher(null); if (atual?.classe !== 'veiculo') { metros?.escolher(null); comboios?.escolher(null); daUnir?.escolher(null); } }
// Ao recuar no tempo, os transportes de hoje saem do mapa
function verTransportes() {
  const hoje = +$('#ano').value >= 2026, v = (id) => hoje && $(id).checked, camadas = (l, sim) => { for (const c of l) if (mapa?.getLayer(c)) mapa.setLayoutProperty(c, 'visibility', sim ? 'visible' : 'none'); };
  bus?.ver(v('#ver-autocarros'));
  daUnir?.ver(v('#ver-unir'));
  metros?.ver(v('#ver-metro'));
  comboios?.ver(v('#ver-comboios'));
  const so = transportes?.ligado;
  vivo?.ver(v('#ver-vida') && !so); povo?.ver(v('#ver-vida') && !leve?.ligado && !so); rodas?.ver(v('#ver-vida') && !leve?.ligado && !so); monumentos?.candeeiros(v('#ver-vida') && !so);
  camadas(['gares', 'gares-nomes'], v('#ver-comboios'));
  camadas(['metro', 'metro-tunel', 'estacoes', 'estacoes-nomes'], v('#ver-metro'));
  camadas(['transito'], v('#ver-transito'));
  camadas(['paragens', 'paragens-nomes'], hoje);
  contarNaCidade();
}
for (const id of ['#ver-transito', '#ver-metro', '#ver-comboios', '#ver-autocarros', '#ver-unir', '#ver-vida']) $(id).onchange = verTransportes;

/* ---------- fichas ---------- */
function prepararFicha(f) {
  clearInterval(relogioFicha);
  bus?.escolher(null); metros?.escolher(null); comboios?.escolher(null); daUnir?.escolher(null);
  acertarGuardar(); acertarAvisar();
  if (f.classe === 'linha') { naRua(f.id); atrasoDaLinha(f.id); }
  if (['paragem', 'estacao', 'gare'].includes(f.classe)) relogioFicha = setInterval(async () => {
    if (document.hidden) return;
    try { const n = await fichaDe(`${f.classe}/${f.id}`), e = $('#passagens'); if (atual === f && e) if (n.guardado) semRede(n); else e.innerHTML = new DOMParser().parseFromString(n.html, 'text/html').querySelector('#passagens').innerHTML; } catch { /* fica a última hora conhecida */ }
  }, 20_000);
}
const acertarGuardar = () => document.querySelectorAll('[data-guardar]').forEach((b) => { const t = favoritos.tem(b.dataset.guardar); b.setAttribute('aria-pressed', t); b.querySelector('span').textContent = t ? 'Guardado' : 'Guardar'; });
$('#ficha').addEventListener('click', (e) => {
  const g = e.target.closest('[data-guardar]'), l = e.target.closest('[data-levar]');
  if (g && atual) dizer(favoritos.trocar({ sitio: g.dataset.guardar, nome: atual.nome, tipo: atual.tipo, centro: atual.centro, cor: atual.cor }) ? 'Guardado nos favoritos, neste browser.' : 'Saiu dos favoritos.');
  const v = e.target.closest('[data-avisar]');
  if (v && atual) abrirAvisar(v);
  if (l) { const p = { nome: l.dataset.nome, centro: l.dataset.levar.split(',').map(Number) }; largar(); abrirAba('ir'); viagem.por('para', p); $('#de').focus(); }
});

/* ---------- avisos de chegada ---------- */
const avisar = criarAvisos({ buscar, dizer, abrir: (sitio) => ir(sitio) });
window.__avisos = avisar;
function abrirAvisar(b) {
  const aberto = $('.avisar');
  if (aberto) { aberto.remove(); b.setAttribute('aria-expanded', 'false'); return; }
  const daLinha = ['linha', 'metro', 'comboio'].includes(atual.classe), linhas = [...document.querySelectorAll('#ficha-corpo .placas a')].map((a) => ({ id: a.dataset.ir.split('/')[1], nome: a.textContent.trim(), percurso: a.getAttribute('aria-label').split(', ').slice(1).join(', ') }));
  // Numa linha é preciso dizer em que paragem; a última de cada sentido não conta
  const sitios = daLinha ? [...document.querySelectorAll('#ficha-corpo .percurso-linha')].flatMap((ol) => { const para = [...ol.querySelectorAll('a')], fim = para.at(-1)?.textContent; return para.slice(0, -1).map((a) => ({ sitio: a.dataset.ir, nome: a.textContent, rotulo: `${a.textContent} (para ${fim})` })); }) : [{ sitio: `${atual.classe}/${atual.id}`, nome: atual.nome }];
  const f = avisar.formulario({ sitios, linhas, linha: daLinha ? { id: atual.id, nome: $('#ficha-nome .placa').textContent } : null }, () => { f.remove(); b.setAttribute('aria-expanded', 'false'); b.focus(); });
  b.closest('.acoes').after(f);
  b.setAttribute('aria-expanded', 'true');
  f.querySelector('select, input').focus();
}
function acertarAvisar() {
  const b = $('[data-avisar]');
  if (!b || !atual) return;
  const n = (['linha', 'metro', 'comboio'].includes(atual.classe) ? avisar.daLinha(atual.id) : avisar.em(`${atual.classe}/${atual.id}`)).length;
  b.classList.toggle('com', n > 0);
  b.querySelector('span').textContent = n ? `Avisar (${n})` : 'Avisar';
}

/* ---------- linhas mais atrasadas ---------- */
let lerAtrasos;
async function abrirAtrasos() {
  lerAtrasos ??= (await import('./atrasos.js')).painelAtrasos($('#atrasos'), $('#atrasos-dia'), buscar);
  lerAtrasos();
}
async function atrasoDaLinha(id) {
  const s = $('#atraso-linha');
  try {
    const { horas } = await buscar(`/api/atrasos?linha=${id}`);
    if (!s?.isConnected || horas.every((v) => v === null)) return;
    s.lastElementChild.replaceChildren((await import('./atrasos.js')).barras(horas));
    s.hidden = false;
  } catch { /* a ficha vale sem o gráfico */ }
}

/* ---------- favoritos e filtro ---------- */
function aplicarFiltro() {
  if (!mapa?.getLayer('paragens')) return;
  const l = favoritos.todos(), so = soFav, linhas = new Set(l.filter((f) => f.sitio.startsWith('linha/')).map((f) => f.sitio.slice(6))), guardados = l.map((f) => f.sitio);
  const linha = atual?.classe === 'linha' ? atual.id : null;
  const doMetro = new Set(l.filter((f) => f.sitio.startsWith('metro/')).map((f) => f.sitio.slice(6))), umaLinha = atual?.classe === 'metro' ? atual.id : atual?.classe === 'veiculo' && !atual.comboio && !atual.unir ? atual.linha : null, umUnir = atual?.unir ? atual.linha : null;
  const umComboio = atual?.classe === 'comboio' ? atual.id : atual?.classe === 'veiculo' && atual.comboio ? atual.linha : null, dosComboios = new Set(l.filter((f) => f.sitio.startsWith('comboio/')).map((f) => f.sitio.slice(8)));
  comboios?.filtrar(umComboio ? new Set([umComboio]) : linha || umaLinha || umUnir || atual?.classe === 'autocarro' ? new Set() : so ? dosComboios : null);
  daUnir?.filtrar(umUnir ? new Set([umUnir]) : linha || umaLinha || umComboio || so || atual?.classe === 'autocarro' ? new Set() : null);
  vivo?.eletrico(!(so || linha || umaLinha || umComboio || umUnir || atual?.classe === 'autocarro'));
  const garesDe = redeDosComboios && (umComboio || so) ? redeDosComboios.estacoes.filter((x) => x[4]?.some((y) => (umComboio ? y === umComboio : dosComboios.has(y)))).map((x) => `gare/${x[0]}`) : null;
  for (const c of ['gares', 'gares-nomes']) mapa.setFilter(c, garesDe ? ['in', ['get', 'sitio'], ['literal', garesDe]] : null);
  metros?.filtrar(umaLinha ? new Set([umaLinha]) : linha || umComboio || umUnir || atual?.classe === 'autocarro' ? new Set() : so ? doMetro : null);
  const verLinhas = umaLinha ? [umaLinha === 'bexp' ? 'b' : umaLinha] : so ? [...doMetro].map((x) => (x === 'bexp' ? 'b' : x)) : null, daCor = verLinhas ? ['in', ['get', 'linha'], ['literal', verLinhas]] : true;
  mapa.setFilter('metro', ['all', ['!', ['get', 'tunel']], ['any', ['!', ['get', 'ponte']], ['<', ['zoom'], 13]], daCor]);
  mapa.setFilter('metro-tunel', ['all', ['get', 'tunel'], daCor]);
  const estacoesDe = verLinhas && redeDoMetro ? redeDoMetro.estacoes.filter((x) => x[4].some((y) => verLinhas.includes(y))).map((x) => `estacao/${x[0]}`) : null;
  for (const c of ['estacoes', 'estacoes-nomes']) mapa.setFilter(c, estacoesDe ? ['in', ['get', 'sitio'], ['literal', estacoesDe]] : null);
  bus?.filtrar(umaLinha || umComboio || umUnir ? new Set() : linha ? new Set([linha]) : atual?.classe === 'autocarro' ? new Set([bus.frota.get(atual.id)?.linha.id]) : so ? linhas : null);
  const daLinha = linha && rede ? rede.paragens.filter((p) => p[4].includes(linha)).map((p) => `paragem/${p[0]}`) : null;
  mapa.setFilter('paragens', ['in', ['get', 'sitio'], ['literal', daLinha ?? guardados]]);
  if (!daLinha && !so) mapa.setFilter('paragens', null);
  mapa.setLayerZoomRange('paragens', daLinha ? 12.5 : so ? 10 : 15, 24);
  mapa.setLayerZoomRange('paragens-nomes', daLinha ? 15 : 16.4, 24);
  mapa.setFilter('paragens-nomes', daLinha ? ['in', ['get', 'sitio'], ['literal', daLinha]] : so ? ['literal', false] : null);
  mapa.setFilter('historia', so ? ['literal', false] : ['get', 'existe']);
  for (const c of ['grupo', 'grupo-nomes']) mapa.setLayoutProperty(c, 'visibility', so ? 'none' : 'visible');
  mapa.getSource('favoritos').setData({ type: 'FeatureCollection', features: l.filter((f) => f.centro && !/^(linha|metro|comboio)\//.test(f.sitio)).map((f) => ({ type: 'Feature', properties: { sitio: f.sitio, nome: f.nome }, geometry: { type: 'Point', coordinates: f.centro } })) });
}
async function listarFavoritos() {
  const { listaFavoritos, listaAvisos } = await import('./fichas.js');
  const a = avisar.todos();
  $('#lista-avisos').replaceChildren(...(a.length ? [Object.assign(document.createElement('h2'), { textContent: 'Avisos de chegada' }), listaAvisos(a, descrever, (x) => { avisar.tirar(x.id); dizer('Aviso tirado.'); })] : []));
  $('#lista-favoritos').replaceChildren(listaFavoritos(favoritos.todos(), (f) => { favoritos.trocar(f); dizer(`${f.nome} saiu dos favoritos.`); }));
}
avisar.mudou(() => { acertarAvisar(); listarFavoritos(); });
favoritos.mudou(() => { acertarGuardar(); listarFavoritos(); aplicarFiltro(); guardarFavoritos(); });
$('#so-favoritos').onchange = async (e) => {
  soFav = e.target.checked;
  await pronto;
  aplicarFiltro();
  document.documentElement.classList.toggle('so-fav', soFav);
  const l = favoritos.todos();
  dizer(!soFav ? '' : !l.length ? 'Ainda não tens favoritos, por isso o mapa fica limpo.' : l.some((f) => /^(linha|metro|comboio)\//.test(f.sitio)) ? 'Só os teus sítios e as tuas linhas.' : 'Só os teus sítios. Guarda uma linha para a veres a andar.');
};

/* ---------- história ---------- */
async function ligarHistoria() { historia = await buscar(`/api/historia${BASE && '?lingua=en'}`); verAno(+$('#ano').value); }
function verAno(y, emprestado = false) {
  if (emprestado) anoAntes ??= +$('#ano').value; else anoAntes = null;
  $('#ano').value = y;
  $('#ano-valor').textContent = y >= 2026 ? 'Hoje' : y;
  const existe = (h) => y >= h.ano && !(h.ate && y >= h.ate);
  document.querySelectorAll('.eras li').forEach((li) => li.classList.toggle('falta', !existe({ ano: +li.dataset.ano, ate: +li.dataset.ate || 0 })));
  const e = $('#epoca');
  e.hidden = y >= 2026;
  $('#epoca-ano').textContent = y;
  verTransportes();
  if (!historia.length || !monumentos) return;
  monumentos.ano(y, historia);
  const h = historia.filter(existe).at(-1);
  $('#ano-nota').textContent = y >= 2026 ? 'Puxa para trás e vê o que ainda não existia.' : h ? `O mais recente nesta altura: ${h.nome}.` : 'Ainda não existia nenhum destes monumentos.';
  mapa.getSource('historia').setData({ type: 'FeatureCollection', features: historia.map((o) => ({ type: 'Feature', properties: { sitio: `historia/${o.id}`, nome: o.nome, existe: existe(o) }, geometry: { type: 'Point', coordinates: o.centro } })) });
}
$('#ano').oninput = (e) => verAno(+e.target.value);
$('#epoca button').onclick = () => { anoAntes = null; verAno(2026); };

/* ---------- separadores ---------- */
const abas = [...document.querySelectorAll('[role="tab"]')];
function abrirAba(id, foco) {
  if (aba === 'ir' && id !== 'ir') viagem.ativo(false);
  aba = id;
  for (const t of abas) { const eu = t.id === `aba-${id}`; t.setAttribute('aria-selected', eu); t.tabIndex = eu ? 0 : -1; $(`#folha-${t.id.slice(4)}`).hidden = !eu; if (eu && foco) t.focus(); }
  $('#corpo').scrollTop = 0;
  if (id === 'ir' && !atual) viagem.ativo(true);
  if (id === 'favoritos') listarFavoritos();
  if (id === 'autocarros') abrirAtrasos();
  if (folha.nivel() === 'baixo') folha.por('meio');
  dizer();
}
abas.forEach((t, i) => {
  t.onclick = () => abrirAba(t.id.slice(4));
  t.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); abrirAba(abas[(i + d + abas.length) % abas.length].id.slice(4), true); } };
});

const doEndereco = location.pathname.slice(BASE.length).match(/^\/((rua|lugar|porta|paragem|linha|historia|estacao|metro|gare|comboio)\/[a-z0-9-]+)$/)?.[1];
if (caixaMapa.dataset.ficha) buscar(`${BASE}/ficha/${caixaMapa.dataset.ficha}`).then((f) => { semRede(f); return marcar(f, false); }).catch((e) => dizer(e.message));
// Sem rede, uma página que não se tinha aberto chega como a inicial
else if (doEndereco) ir(doEndereco, { historico: false });
const pedida = new URLSearchParams(location.search).get('aba');
if (abas.some((t) => t.id === `aba-${pedida}`)) abrirAba(pedida);
$('#no-mapa').addEventListener('click', () => setTimeout(() => { if (viagem.aEscolher) folha.por('baixo'); }));
