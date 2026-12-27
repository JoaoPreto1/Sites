// A luz do mapa: segue o sol verdadeiro do Porto e o tempo que faz, ou a hora que se escolher.
import { sol, nascerEPor, PORTO } from './sol.js';
import { PALETAS, estilo, misturar } from './estilo.js';

const $ = (s) => document.querySelector(s), CHAVE = 'vaivem:luz';
const suave = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const relogio = (t) => new Date(t).toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Lisbon' });
// Meia-noite de hoje no Porto
// Perguntar as horas de outro fuso é lento, e o mapa precisa delas em cada imagem: guarda-se durante uns segundos
const guardar = (f, ms) => { let v, ate = 0; return () => { const t = Date.now(); if (t >= ate || t < ate - ms) { v = f(); ate = t + ms; } return v; }; };
const meiaNoite = guardar(() => { const a = Date.now(), [h, m, s] = new Date(a).toLocaleTimeString('en-GB', { timeZone: 'Europe/Lisbon' }).split(':').map(Number); return a - (h * 3600 + m * 60 + s) * 1000 - (a % 1000); }, 20_000);

// Mês (1 a 12) e dia da semana (0 é domingo) no Porto
const hojeNoPorto = guardar(() => { const [a, m, d] = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Lisbon' }).split('-').map(Number); return { mes: m, dia: new Date(Date.UTC(a, m - 1, d)).getUTCDay() }; }, 20_000);
/** Tudo o que o mapa precisa de saber sobre a luz, a partir da altura do sol e do tempo. */
export function calcular({ alt, az, minuto, tempo }) {
  const k = 1 - suave(-9, 3, alt), quente = suave(-7, 0, alt) * (1 - suave(4, 14, alt)), nuvens = tempo ? Math.max(tempo.nuvens, tempo.chuva ? 0.9 : 0, tempo.nevoeiro === 2 ? 1 : 0) : 0;
  const claro = 1 - 0.88 * nuvens ** 1.4, h = minuto / 60;
  // Ao serão há mais janelas acesas do que de madrugada
  const janelas = suave(3, -5, alt) * (h >= 17 || h < 0.5 ? 0.46 : h < 2 ? 0.24 : h < 6 ? 0.08 : 0.32);
  return { k, quente: quente * (0.35 + 0.65 * claro), nuvens, sol: suave(-1, 7, alt) * claro, janelas, alt: Math.max(alt, 7), az, escuro: alt < -4, nevoeiro: tempo?.nevoeiro ?? 0, chuva: tempo?.chuva ?? 0, trovoada: !!tempo?.trovoada, vento: tempo?.vento ?? 0, minuto, ...hojeNoPorto() };
}

export function luzes({ mapa, aoMudar, dizer }) {
  let modo = 'agora', minuto = null, camada = null, cair = null, tempo = null, verTempo = true, simulado = null, ultima = null, espera = 0;
  try { const g = localStorage.getItem(CHAVE); if (g === 'dia' || g === 'noite') modo = g; } catch { /* sem memória */ }
  const nevoa = Object.assign(document.createElement('div'), { className: 'nevoeiro' });
  mapa.getCanvasContainer().after(nevoa);

  let lida = null, lidaEm = 0;
  /** A luz de agora, guardada meio segundo: várias camadas perguntam por ela em cada imagem. */
  const agora = () => { const t = performance.now(); if (!lida || t - lidaEm > 500) { lida = estado(); lidaEm = t; } return lida; };
  function estado() {
    const m0 = meiaNoite(), m = minuto ?? (Date.now() - m0) / 60000, real = verTempo ? simulado ?? tempo : null;
    // As nuvens de agora não valem para outra hora
    const t = !real || simulado ? real : minuto !== null ? null : modo === 'agora' ? real : { ...real, nuvens: 0 };
    if (modo === 'dia') return calcular({ alt: 45, az: 215, minuto: 780, tempo: t });
    if (modo === 'noite') return calcular({ alt: -25, az: 300, minuto: 1290, tempo: t });
    return calcular({ ...sol(m0 + m * 60000, ...PORTO), minuto: m, tempo: t });
  }
  let plano = false;
  function pintar(obrigar = false) {
    const e = estado(), u = ultima;
    const mudou = obrigar || !u || Math.abs(e.k - u.k) > 0.03 || Math.abs(e.quente - u.quente) > 0.05 || Math.abs(e.nuvens - u.nuvens) > 0.05 || e.escuro !== u.escuro || e.nevoeiro !== u.nevoeiro || e.chuva !== u.chuva || Math.abs(e.az - u.az) > 1.5 || Math.abs(e.alt - u.alt) > 0.7 || Math.abs(e.janelas - u.janelas) > 0.02;
    if (!mudou) return;
    ultima = lida = e; lidaEm = performance.now();
    const p = misturar(e), novo = estilo(p);
    document.documentElement.classList.toggle('noite', e.escuro);
    document.querySelector('meta[name="theme-color"]').content = e.escuro ? '#1e262e' : '#e4e8ea';
    // Sem relevo por um instante: obriga o terreno já pintado a refazer-se com as cores novas
    mapa.setTerrain(null);
    for (const l of novo.layers) for (const [c, v] of Object.entries(l.paint)) if (JSON.stringify(mapa.getPaintProperty(l.id, c)) !== JSON.stringify(v)) mapa.setPaintProperty(l.id, c, v);
    mapa.setSky(novo.sky);
    if (!plano) mapa.setTerrain(novo.terrain);
    mapa.setLight(novo.light);
    camada?.luz(e, p);
    cair?.(e.chuva, e.escuro, (simulado ?? tempo)?.vento ?? 0, (simulado ?? tempo)?.de);
    nevoa.style.opacity = [0, 0.35, 0.8][e.nevoeiro];
    aoMudar(p, e);
    mapa.triggerRepaint();
  }
  const logo = () => { if (!espera) espera = setTimeout(() => { espera = 0; pintar(); }, 130); };

  /* ---------- painel ---------- */
  const caixa = $('#painel-luz'), botao = $('#luz'), regua = $('#hora-sol');
  const fechar = () => { caixa.hidden = true; botao.setAttribute('aria-expanded', 'false'); };
  function mostrar() {
    document.querySelectorAll('[data-luz]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.luz === modo && (modo !== 'agora' || minuto === null)));
    const m = minuto ?? Math.floor((Date.now() - meiaNoite()) / 60000), texto = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`;
    if (minuto === null) regua.value = m;
    $('#hora-sol-valor').textContent = texto; regua.setAttribute('aria-valuetext', texto);
    const s = nascerEPor(meiaNoite(), ...PORTO);
    $('#sol-hoje').textContent = `Hoje no Porto o sol nasce às ${relogio(s.nasce)} e põe-se às ${relogio(s.poe)}.`;
    $('#tempo-agora').textContent = tempo ? `${tempo.graus !== null ? `${tempo.graus} °C, ` : ''}${tempo.texto}. Medido no aeroporto às ${relogio(tempo.quando)}.` : 'Sem observações do tempo neste momento.';
  }
  botao.onclick = () => { const abre = caixa.hidden; if (!abre) return fechar(); mostrar(); caixa.hidden = false; botao.setAttribute('aria-expanded', 'true'); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !caixa.hidden) { fechar(); botao.focus(); } });
  mapa.on('mousedown', fechar);
  document.querySelectorAll('[data-luz]').forEach((b) => { b.onclick = () => { modo = b.dataset.luz; minuto = null; try { localStorage.setItem(CHAVE, modo); } catch { /* sem memória */ } mostrar(); pintar(); }; });
  regua.oninput = () => { modo = 'agora'; minuto = +regua.value; mostrar(); logo(); };
  $('#ver-tempo').onchange = (e) => { verTempo = e.target.checked; pintar(); };

  async function lerTempo() {
    try { tempo = (await (await fetch('/api/tempo')).json()).tempo; } catch { /* fica o último */ }
    if (!caixa.hidden) mostrar();
    pintar();
  }
  setInterval(() => { if (document.hidden) return; if (minuto === null) pintar(); if (!caixa.hidden) mostrar(); }, 30_000);
  setInterval(() => { if (!document.hidden) lerTempo(); }, 10 * 60_000);
  pintar(true);
  lerTempo();
  return { pintar, ligar(c, chuva) { camada = c; cair = chuva; pintar(true); }, simular(t) { simulado = t; pintar(true); }, hora(m) { modo = 'agora'; minuto = m; mostrar(); pintar(true); }, estado: agora, plano(v) { plano = v; pintar(true); } };
}
export { PALETAS };
