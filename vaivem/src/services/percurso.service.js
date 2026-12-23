// Como ir de A a B, a pé e de autocarro.
// A pé: Dijkstra numa rede de ruas, caminhos e escadas, com as subidas a contar.
// De autocarro: por rondas (RAPTOR), uma por cada autocarro que se apanha, até três.
import fs from 'node:fs';
import { paragens, padroes, tracos, partidasDoDia, relogio, servicoDe } from '../data/stcp.js';
import { KX, KY, metros, pedaco } from '../utils/geo.js';
import { ruaMaisPerto } from './mapa.service.js';
import { hora, proximos } from './paragens.service.js';

const rede = JSON.parse(fs.readFileSync(new URL('../../dados/passeios.json', import.meta.url), 'utf8'));
const N = rede.pontos.length / 3, X = new Float64Array(N), Y = new Float64Array(N), H = new Float32Array(N);
for (let i = 0, x = 0, y = 0; i < N; i++) { x += rede.pontos[i * 3]; y += rede.pontos[i * 3 + 1]; X[i] = x / 1e5; Y[i] = y / 1e5; H[i] = rede.pontos[i * 3 + 2]; }
const E = rede.lig.length / 3, inicio = new Uint32Array(N + 1), destino = new Uint32Array(E * 2), tipoDe = new Uint8Array(E * 2);
for (let e = 0; e < E; e++) { inicio[rede.lig[e * 3] + 1]++; inicio[rede.lig[e * 3] + rede.lig[e * 3 + 1] + 1]++; }
for (let i = 0; i < N; i++) inicio[i + 1] += inicio[i];
{ const p = inicio.slice(); for (let e = 0; e < E; e++) { const a = rede.lig[e * 3], b = a + rede.lig[e * 3 + 1], t = rede.lig[e * 3 + 2]; destino[p[a]] = b; tipoDe[p[a]++] = t; destino[p[b]] = a; tipoDe[p[b]++] = t; } }
delete rede.pontos; delete rede.lig;

const CELA = 0.0012, celas = new Map();
for (let i = 0; i < N; i++) { const k = `${Math.floor(X[i] / CELA)},${Math.floor(Y[i] / CELA)}`; const c = celas.get(k); c ? c.push(i) : celas.set(k, [i]); }
function noPerto([lng, lat], max = 250) {
  const a = Math.floor(lng / CELA), b = Math.floor(lat / CELA);
  let melhor = -1, m = max;
  for (let i = a - 3; i <= a + 3; i++) for (let j = b - 3; j <= b + 3; j++) for (const n of celas.get(`${i},${j}`) ?? []) { const d = Math.hypot((X[n] - lng) * KX, (Y[n] - lat) * KY); if (d < m) { m = d; melhor = n; } }
  return melhor;
}
const altura = (p) => { const n = noPerto(p, 150); return n < 0 ? null : H[n]; };

// Passo de quem anda, mais lento a subir e a descer a pique (função de Tobler, com teto de 4,7 km/h)
function custo(a, b, tipo, evitar) {
  const d = Math.hypot((X[a] - X[b]) * KX, (Y[a] - Y[b]) * KY);
  if (d < 0.05) return 0.05;
  if (tipo === 1) return d * (evitar ? 40 : 1.9);
  const i = Math.max(-0.4, Math.min(0.4, (H[b] - H[a]) / Math.max(d, 12)));
  return d / Math.min(1.31, 1.667 * Math.exp(-3.5 * Math.abs(i + 0.05)));
}

/** Tempo a pé de um ponto da rede a todos os outros, até um limite. Ao contrário, conta o tempo até lá chegar. */
function andar(origem, limite, { aoContrario = false, evitar = false, alvo = -1 } = {}) {
  const t = new Float64Array(N).fill(Infinity), antes = new Int32Array(N).fill(-1);
  const fila = [origem], chave = [0];
  t[origem] = 0;
  const por = (n, k) => { let i = fila.length; fila.push(n); chave.push(k); while (i) { const p = (i - 1) >> 1; if (chave[p] <= k) break; fila[i] = fila[p]; chave[i] = chave[p]; i = p; } fila[i] = n; chave[i] = k; };
  while (fila.length) {
    const n = fila[0], k = chave[0], u = fila.pop(), ku = chave.pop();
    if (fila.length) { let i = 0; for (;;) { let f = 2 * i + 1; if (f >= fila.length) break; if (f + 1 < fila.length && chave[f + 1] < chave[f]) f++; if (chave[f] >= ku) break; fila[i] = fila[f]; chave[i] = chave[f]; i = f; } fila[i] = u; chave[i] = ku; }
    if (k > t[n]) continue;
    if (k > limite || n === alvo) break;
    for (let e = inicio[n]; e < inicio[n + 1]; e++) {
      const m = destino[e], c = k + (aoContrario ? custo(m, n, tipoDe[e], evitar) : custo(n, m, tipoDe[e], evitar));
      if (c < t[m]) { t[m] = c; antes[m] = n; por(m, c); }
    }
  }
  return { t, antes };
}
function caminho(r, ate, aoContrario) {
  const l = [];
  for (let n = ate; n >= 0; n = r.antes[n]) l.push(n);
  return aoContrario ? l : l.reverse();
}

const noDe = paragens.map((p) => (p.passam.length ? noPerto(p.centro, 80) : -1));
// Mudar de paragem a pé, até 350 m
const vizinhas = paragens.map((p) => (p.passam.length ? paragens.filter((o) => o !== p && o.passam.length && Math.abs(o.centro[1] - p.centro[1]) < 0.0033 && metros(o.centro, p.centro) < 350).map((o) => [o.i, (metros(o.centro, p.centro) * 1.35) / 1.15 + 20]) : []));

const FOLGA = 45;
function rondas(partida, acesso, tabela, max = 3) {
  const melhor = new Float64Array(paragens.length).fill(Infinity), fases = [];
  let t = new Float64Array(paragens.length).fill(Infinity), marcadas = new Set();
  for (const [i, s] of acesso) { t[i] = partida + s; melhor[i] = t[i]; marcadas.add(i); }
  fases.push({ t, de: [] });
  for (let r = 1; r <= max && marcadas.size; r++) {
    const antes = t, de = new Array(paragens.length), novas = new Set();
    t = new Float64Array(paragens.length).fill(Infinity);
    const abrir = new Map();
    for (const i of marcadas) for (const [p, k] of paragens[i].passam) if (!abrir.has(p) || abrir.get(p) > k) abrir.set(p, k);
    for (const [p, k0] of abrir) {
      const viagens = tabela[p.i];
      let v = null, sobe = -1;
      for (let k = k0; k < p.paragens.length; k++) {
        const i = p.paragens[k];
        if (v) { const c = v[0] + p.tempos[v[1]][k]; if (c < melhor[i]) { melhor[i] = t[i] = c; de[i] = { p, v, a: sobe, b: k }; novas.add(i); } }
        const pronto = antes[i] + (r > 1 ? FOLGA : 0);
        if (pronto < Infinity && k < p.paragens.length - 1 && (!v || pronto <= v[0] + p.tempos[v[1]][k])) {
          let q = null;
          for (const x of viagens) { const h = x[0] + p.tempos[x[1]][k]; if (h >= pronto) { q = x; break; } }
          if (q && (!v || q[0] + p.tempos[q[1]][k] < v[0] + p.tempos[v[1]][k])) { v = q; sobe = k; }
        }
      }
    }
    for (const i of [...novas]) { const c = t[i]; if (de[i].pe !== undefined) continue; for (const [j, s] of vizinhas[i]) if (c + s < melhor[j]) { melhor[j] = t[j] = c + s; de[j] = { pe: i }; novas.add(j); } }
    fases.push({ t, de });
    marcadas = novas;
  }
  return fases;
}

function trocoAPe(nos, ini, seg, extra = {}) {
  let m = 0, sobe = 0, desce = 0, escadas = 0, ref = H[nos[0]];
  const pontos = nos.map((n, i) => {
    if (i) {
      const a = nos[i - 1], d = Math.hypot((X[a] - X[n]) * KX, (Y[a] - Y[n]) * KY);
      m += d;
      for (let e = inicio[a]; e < inicio[a + 1]; e++) if (destino[e] === n) { if (tipoDe[e] === 1) escadas += d; break; }
      // Só conta desníveis de 2 m para cima, para não somar o ruído do relevo
      if (H[n] - ref >= 2) { sobe += H[n] - ref; ref = H[n]; } else if (ref - H[n] >= 2) { desce += ref - H[n]; ref = H[n]; }
    }
    return [X[n], Y[n], Math.round(H[n])];
  });
  const conta = new Map();
  for (let i = 0, resto = 0; i < pontos.length; i++) { resto += i ? metros(pontos[i - 1], pontos[i]) : 30; if (resto < 30) continue; resto = 0; const r = ruaMaisPerto(pontos[i], 18); if (r) conta.set(r.nome, (conta.get(r.nome) ?? 0) + 1); }
  const ruas = [...conta].filter(([, n]) => n > 1).map(([n]) => n).slice(0, 4);
  return { tipo: 'pe', ini, fim: ini + seg, metros: Math.round(m), sobe: Math.round(sobe), desce: Math.round(desce), escadas: Math.round(escadas), ruas, pontos, ...extra };
}
function trocoDeAutocarro({ p, v, a, b }) {
  const pts = pedaco(tracos[p.traco], p.dist[a], p.dist[b]).map((c) => [+c[0].toFixed(6), +c[1].toFixed(6), altura(c)]);
  let ultima = pts.find((q) => q[2] !== null)?.[2] ?? 50;
  for (const q of pts) { q[2] = Math.round(q[2] ?? ultima); ultima = q[2]; }
  const h = (k) => v[0] + p.tempos[v[1]][k], par = (k) => ({ id: paragens[p.paragens[k]].id, nome: paragens[p.paragens[k]].nome, hora: hora(h(k)) });
  return { tipo: 'bus', ini: h(a), fim: h(b), linha: p.linha.id, nome: p.linha.nome, cor: p.linha.cor, destino: p.destino, metros: p.dist[b] - p.dist[a], de: par(a), para: par(b), paragens: Array.from({ length: b - a + 1 }, (_, i) => par(a + i)), pontos: pts };
}

export async function percurso(de, para, { partida = null, evitar = false } = {}) {
  const A = noPerto(de), B = noPerto(para);
  if (A < 0 || B < 0) return { erro: 'Um dos sítios está longe de qualquer rua do mapa. Escolhe outro ponto.' };
  if (A === B) return { erro: 'A partida e a chegada são no mesmo sítio.' };
  const { dia, seg } = relogio(), t0 = partida ?? seg, tabela = partidasDoDia(dia);
  const ida = andar(A, 5400, { evitar }), volta = andar(B, 1500, { evitar, aoContrario: true });
  const aPe = ida.t[B];
  const perto = (r) => paragens.filter((p) => noDe[p.i] >= 0 && r.t[noDe[p.i]] < 1300).map((p) => [p.i, r.t[noDe[p.i]] + 10]);
  const acesso = perto(ida), saida = perto(volta);
  const opcoes = [];
  if (aPe < 5400) opcoes.push({ ini: t0, fim: t0 + aPe, trocos: [trocoAPe(caminho(ida, B), t0, aPe)] });

  let agora = t0;
  for (let volta_ = 0; volta_ < 4 && acesso.length && saida.length; volta_++) {
    const fases = rondas(agora, acesso, tabela);
    let primeira = Infinity, melhorAte = Infinity;
    fases.forEach((f, r) => {
      if (!r) return;
      let fim = Infinity, em = -1;
      for (const [i, s] of saida) if (f.t[i] + s < fim) { fim = f.t[i] + s; em = i; }
      if (fim >= melhorAte - 120 || fim > t0 + 4 * 3600) return;
      melhorAte = fim;
      const viagens = []; let i = em, k = r, mudou = null;
      while (k > 0) { const d = fases[k].de[i]; if (!d) return; if (d.pe !== undefined) { viagens.unshift({ pe: [d.pe, i] }); i = d.pe; mudou = i; continue; } viagens.unshift(d); i = d.p.paragens[d.a]; k--; }
      opcoes.push({ entra: i, sai: em, viagens, fim });
      const s0 = viagens.find((x) => x.p), sai = s0.v[0] + s0.p.tempos[s0.v[1]][s0.a];
      primeira = Math.min(primeira, sai - ida.t[noDe[i]]);
    });
    if (primeira === Infinity) break;
    agora = primeira + 60;
  }

  const prontas = opcoes.map((o) => {
    if (o.trocos) return o;
    const bus = o.viagens.filter((x) => x.p).map(trocoDeAutocarro), trocos = [], s1 = ida.t[noDe[o.entra]];
    // Sai de casa a tempo do primeiro autocarro, com um minuto de folga
    const sai = Math.max(t0, bus[0].ini - s1 - 60);
    const n1 = caminho(ida, noDe[o.entra]);
    if (n1.length > 1) trocos.push(trocoAPe(n1, sai, s1, { ate: bus[0].de.nome }));
    bus.forEach((b, i) => {
      const u = bus[i - 1];
      if (u && u.para.id !== b.de.id) { const x = noDe[paragens.find((p) => p.id === u.para.id).i], y = noDe[paragens.find((p) => p.id === b.de.id).i], r = x >= 0 && y >= 0 && x !== y ? andar(x, 1500, { alvo: y, evitar }) : null; if (r && r.t[y] < Infinity) trocos.push(trocoAPe(caminho(r, y), u.fim, Math.min(r.t[y], b.ini - u.fim), { ate: b.de.nome })); }
      trocos.push(b);
    });
    const n2 = caminho(volta, noDe[o.sai], true), s2 = volta.t[noDe[o.sai]];
    if (n2.length > 1) trocos.push(trocoAPe(n2, bus.at(-1).fim, s2));
    return { ini: sai, fim: trocos.at(-1).fim, trocos };
  });
  const nAuto = (o) => o.trocos.filter((x) => x.tipo === 'bus').length, dura = (o) => o.fim - o.ini;
  const vistas = new Set();
  const boas = prontas.filter((o, i) => {
    const k = o.trocos.filter((x) => x.tipo === 'bus').map((x) => `${x.linha}@${x.ini}`).join('+');
    if (vistas.has(k)) return false;
    vistas.add(k);
    if (!nAuto(o)) return true;
    if (aPe < 5400 && dura(o) > aPe * 1.05 && aPe < 2700) return false;
    return !prontas.some((q, j) => j !== i && nAuto(q) && q.ini >= o.ini && q.fim <= o.fim && nAuto(q) <= nAuto(o) && (q.ini > o.ini || q.fim < o.fim || nAuto(q) < nAuto(o)));
  }).sort((a, b) => (nAuto(a) ? a.fim : a.ini + dura(a)) - (nAuto(b) ? b.fim : b.ini + dura(b))).slice(0, 5);

  // Se o autocarro já anda na rua, diz a que horas passa de verdade
  if (partida === null) await Promise.all(boas.map(async (o) => {
    const b = o.trocos.find((x) => x.tipo === 'bus');
    if (!b || b.ini - seg > 3600) return;
    const p = (await proximos(b.de.id))?.passagens.filter((x) => x.direto && x.linha === b.linha && x.destino === b.destino).sort((x, y) => Math.abs(seg + x.em - b.ini) - Math.abs(seg + y.em - b.ini))[0];
    if (p && Math.abs(seg + p.em - b.ini) < 900) {
      const atraso = seg + p.em - b.ini, i = o.trocos.indexOf(b), depois = o.trocos.slice(i + 1), k = depois.findIndex((x) => x.tipo === 'bus');
      b.direto = { hora: p.hora, min: p.min, autocarro: p.autocarro };
      // Chega com este atraso à ligação seguinte?
      if (k >= 0) b.direto.risco = b.fim + atraso + depois.slice(0, k).reduce((s, x) => s + x.fim - x.ini, 0) > depois[k].ini;
      if (atraso < -60) b.direto.cedo = true;
    }
  }));
  return { agora: partida === null, certo: servicoDe(dia).certo, opcoes: boas.map((o) => ({ ...o, partida: hora(o.ini), chegada: hora(o.fim), min: Math.max(1, Math.round(dura(o) / 60)), sobe: o.trocos.reduce((s, x) => s + (x.sobe ?? 0), 0), trocos: o.trocos.map((x) => ({ ...x, ini: Math.round(x.ini), fim: Math.round(x.fim), hIni: hora(x.ini), hFim: hora(x.fim) })), ini: Math.round(o.ini), fim: Math.round(o.fim) })) };
}
