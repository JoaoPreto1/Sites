import * as THREE from 'three';
import { V, limitar, suave, anguloCurto } from './util.js';
import { livre, vista, salaEm, Caminhos, SALAS, PORTAS, TRANCADAS, trancar, destrancar, definirMapa, obstaculos } from './mapa.js';
import { criarMateriais, materiaisDeFora } from './materiais.js';
import { teclasPausa, criarVela, criarPos, texBrilho } from './palco.js';
import { lerMonstro } from './monstros.js';
import { materiaisLoica, garras as criarGarras } from './corpo.js';
import { Som } from './som.js';
import { Controlos } from './controlos.js';
import { Painel } from './azulejos.js';
import { guardarMemorias, abrirNivel } from './gravacao.js';

const $ = (s) => document.querySelector(s);
const el = (tag, texto, classe) => { const e = document.createElement(tag); if (texto) e.textContent = texto; if (classe) e.className = classe; return e; };
// veloz: do monstro. ouvido: até onde percebe quem joga
const DIFICULDADES = { calmo: { veloz: 0.8, sentidos: 0.72, ajuda: true }, normal: { veloz: 1, sentidos: 1 }, terror: { veloz: 1.1, sentidos: 1.25 } };

export async function correr(def, { novo, opcoes, progresso, aoSair, aoAcabar }) {
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches, toque = matchMedia('(pointer: coarse)').matches, D = { ...(DIFICULDADES[opcoes.dificuldade] ?? DIFICULDADES.normal) };
  definirMapa(def.mapa); const modelo = lerMonstro(def.monstro);
  let S = { docs: [], abertas: [], mortes: 0, tempo: 0, ...def.novo() }; if (!novo) try { S = { ...S, ...JSON.parse(localStorage.getItem(def.gravacao)) }; } catch { /* gravação estragada: começa de novo */ }
  const gravar = () => { try { localStorage.setItem(def.gravacao, JSON.stringify(S)); } catch { /* sem espaço ou modo privado */ } };

  /* ---------- imagem ---------- */
  const q = opcoes.qualidade === 'auto' ? (toque ? 'baixa' : 'alta') : opcoes.qualidade, caixa = $('#mundo'), r = new THREE.WebGLRenderer({ antialias: q === 'baixa', powerPreference: 'high-performance' }); let escala = Math.min(devicePixelRatio, q === 'alta' ? 1.5 : 1);
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; caixa.replaceChildren(r.domElement);
  const cena = new THREE.Scene(); cena.background = new THREE.Color(def.fundo); cena.fog = new THREE.FogExp2(def.nevoa[0], def.nevoa[1]); const cam = new THREE.PerspectiveCamera(66, 1, 0.05, 90); cam.rotation.order = 'YXZ'; cena.add(cam);
  const M = { ...criarMateriais(), ...materiaisDeFora() }; progresso(0.15, def.aAbrir); await new Promise((f) => setTimeout(f));
  const { mao, maoEsq, chama, cera, M_pele, M_mao, chamaDe } = criarVela(cam); let alcance = 0;
  const luzVela = new THREE.PointLight('#ffa04a', 0, 16, 1.5); luzVela.castShadow = true; luzVela.shadow.mapSize.setScalar(q === 'alta' ? 768 : 384); luzVela.shadow.bias = -0.004; luzVela.shadow.normalBias = 0.02; luzVela.shadow.camera.near = 0.12; cena.add(luzVela);
  const brilho = texBrilho(), objetos = new Map(), chamas = [];
  const objeto = (id, malha, pos, visivel = true) => { const g = new THREE.Group(); malha.traverse((o) => { o.castShadow = o.receiveShadow = true; }); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: brilho, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); s.position.y = 0.05; g.add(malha, s); g.position.set(...pos); g.userData.brilho = s; g.visible = visivel; cena.add(g); objetos.set(id, g); return g; };
  const acesa = (x, y, z, h = 0.085) => { const c = chamaDe(h); c.position.set(x, y, z); c.userData.h = h; cena.add(c); chamas.push(c); return c; };

  const J = { ...def.inicio, pitch: 0, passoD: 0, bob: 0, vira: 0 }, som = new Som(); som.volume = opcoes.volume; som.ligar();
  let fase = 'jogo', t = 0, legendaFim = 0, medo = 0, bate = 0, vivo = true, alvo = null, tarefa = null, morto = 0, cena1 = null, relogio = 0, destino = null, foto = null;
  const legenda = (txt, s = 4.5) => { $('#legenda').textContent = txt; $('#legenda').classList.add('ver'); legendaFim = t + s; }, ruido = (txt, s = 2.2) => { if (opcoes.legendas && t > legendaFim - 0.2) legenda(`[${txt}]`, s); };
  const rotas = new Caminhos(0.36, def.monstroEntra ?? (() => true));
  const N = { S, J, D, M, q, cena, cam, som, toque, reduzir, obstaculosTodos: () => obstaculos, objeto, acesa, objetos, legenda, ruido, gravar, rotas, livre, vista, salaEm, sinal: 0, luzOn: true, alcancar: () => { alcance = 1; }, get t() { return t; }, get fase() { return fase; }, set medo(v) { medo = Math.max(medo, v); }, depois: (s, f) => setTimeout(() => { if (vivo) f(); }, s * 1000) };

  const portas = {}; N.portas = portas;
  for (const tr of TRANCADAS) { const z = tr.eixo === 'z', g = new THREE.Group(), m = tr.ferro ? M.ferro : M.madeira, w = z ? tr.x1 - tr.x0 : tr.z1 - tr.z0; g.add(new THREE.Mesh(new THREE.BoxGeometry(z ? w : 0.1, 2.4, z ? 0.1 : w), m)); for (const y of [-0.8, 0.8]) g.add(new THREE.Mesh(new THREE.BoxGeometry(z ? w : 0.14, 0.1, z ? 0.14 : w), M.ferro)); g.traverse((o) => { o.castShadow = o.receiveShadow = true; }); g.position.set(tr.x, 1.2, tr.z); cena.add(g); portas[tr.id] = g; trancar(tr); }
  N.abrir = (id, anima = true) => { const tr = TRANCADAS.find((k) => k.id === id); destrancar(tr); portas[id].visible = false; if (!S.abertas.includes(id)) S.abertas.push(id); if (anima) { rotas.refazer(); destino = null; sombras(); som.porta(); gravar(); } };
  N.fechar = (id) => { const tr = TRANCADAS.find((k) => k.id === id); if (!obstaculos.includes(tr.bloco)) trancar(tr); portas[id].visible = true; S.abertas = S.abertas.filter((k) => k !== id); rotas.refazer(); destino = null; sombras(); };
  const luzesFixas = []; N.luzFixa = (cor, forca, alcanceL, x, y, z) => { const l = new THREE.PointLight(cor, forca, alcanceL, 1.6); l.position.set(x, y, z); l.userData.forca = forca; cena.add(l); luzesFixas.push(l); return l; };
  const sombras = () => { if (N.lua) N.lua.shadow.needsUpdate = true; }; N.sombras = sombras;
  await def.construir(N); progresso(0.6, 'Alguém arrasta qualquer coisa lá ao fundo');
  for (const [id, d] of Object.entries(def.documentos)) objeto(id, new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.006, 0.28).rotateY(id.length * 0.7), M.papel), d.pos);

  const cab = await modelo, m = new def.Classe(cena, cab); N.m = m; const garras = criarGarras(materiaisLoica()); garras.visible = false; garras.scale.setScalar(0.55); cam.add(garras); progresso(0.8, 'A acender a vela');
  const { composer, grao, bloom } = criarPos(r, cena, cam, q), fim = new AbortController(), sinalFim = { signal: fim.signal };
  const medir = () => { const w = innerWidth, h = innerHeight; r.setPixelRatio(escala); r.setSize(w, h); cam.aspect = w / h; cam.fov = w < h ? 78 : 66; cam.updateProjectionMatrix(); if (composer) { composer.setPixelRatio(escala); composer.setSize(w, h); bloom.setSize((w * escala) / 2, (h * escala) / 2); } };
  addEventListener('resize', medir, sinalFim); medir();
  const ctl = new Controlos(r.domElement, toque); ctl.sens = opcoes.sensibilidade;

  /* ---------- ecrãs ---------- */
  const mostrar = (id) => { for (const e of ['documento', 'pausa', 'morte', 'fim', 'escolha']) $(`#${e}`).hidden = e !== id; $('#hud').classList.toggle('longe', !!id); };
  const parar = (f) => { fase = f; ctl.ativo = false; ctl.teclas.clear(); ctl.soltar(); }; N.parar = parar; N.mostrar = mostrar;
  const voltar = () => { fase = 'jogo'; ctl.ativo = true; mostrar(null); ctl.prender(); som.pausar(false); };
  const lista = () => def.missoes(S, N), interface_ = () => { const a = lista().find((k) => !k.feita); $('#objetivo').textContent = a?.titulo ?? ''; $('#pecas').textContent = a?.dica ?? ''; $('#bolso').textContent = def.bolso?.(S, N) ?? ''; };
  let antes = null; N.novidade = () => { interface_(); const x = $('#objetivo'); if (x.textContent !== antes) { antes = x.textContent; x.classList.remove('novo'); void x.offsetWidth; x.classList.add('novo'); } gravar(); };
  const abrirDocumento = (id) => { const d = def.documentos[id]; if (!S.docs.includes(id)) { S.docs.push(id); if (d.memoria) guardarMemorias([id]); N.novidade(); } parar('documento'); som.papel(); $('#documento h2').textContent = d.titulo; $('#documento-texto').replaceChildren(...d.texto.map((p) => el('p', p))); mostrar('documento'); $('#fechar-documento').focus(); };
  const planta = () => {
    const c = $('#planta'), g = c.getContext('2d'), sl = Object.values(SALAS), x0 = Math.min(...sl.map((s) => s.x0)), x1 = Math.max(...sl.map((s) => s.x1)), z0 = Math.min(...sl.map((s) => s.z0)), z1 = Math.max(...sl.map((s) => s.z1)), e = Math.min(650 / (x1 - x0), 705 / (z1 - z0)), X = (x) => 345 + (x - (x0 + x1) / 2) * e, Z = (z) => 372 + (z - (z0 + z1) / 2) * e; g.clearRect(0, 0, 690, 745); g.textAlign = 'center'; g.textBaseline = 'middle'; const ms = lista(), a = ms.find((k) => !k.feita);
    for (const k in SALAS) { const s = SALAS[k], al = a?.salas?.includes(k); g.fillStyle = al ? 'rgba(255,190,100,.2)' : 'rgba(238,241,245,.07)'; g.strokeStyle = al ? '#ffbe64' : 'rgba(238,241,245,.6)'; g.lineWidth = al ? 4 : 2; g.beginPath(); g.rect(X(s.x0), Z(s.z0), (s.x1 - s.x0) * e, (s.z1 - s.z0) * e); g.fill(); g.stroke(); }
    for (const o of def.planta?.(N, 'blocos') ?? []) { g.fillStyle = o.cor; g.fillRect(X(o.x0), Z(o.z0), (o.x1 - o.x0) * e, (o.z1 - o.z0) * e); }
    for (const p of PORTAS) { const tr = TRANCADAS.find((k) => Math.abs(k.x - (p.x0 + p.x1) / 2) < 0.6 && Math.abs(k.z - (p.z0 + p.z1) / 2) < 0.6); g.fillStyle = tr && !S.abertas.includes(tr.id) ? '#c9483a' : '#0b0e16'; g.fillRect(X(p.x0) - 2, Z(p.z0) - 2, (p.x1 - p.x0) * e + 4, (p.z1 - p.z0) * e + 4); }
    for (const k in SALAS) { const s = SALAS[k], w = (s.x1 - s.x0) * e, h = (s.z1 - s.z0) * e; if (def.semNome?.includes(k)) continue; g.fillStyle = '#dfe4ec'; g.font = '21px Newsreader, serif'; g.save(); g.translate(X((s.x0 + s.x1) / 2), Z((s.z0 + s.z1) / 2)); if (w < 85 && h > w) g.rotate(-Math.PI / 2); g.fillText(def.nomes[k], 0, 0); g.restore(); }
    for (const p of def.planta?.(N, 'pontos') ?? []) { g.fillStyle = p.cor; g.beginPath(); g.arc(X(p.x), Z(p.z), 9, 0, 7); g.fill(); if (p.texto) { g.font = '18px Newsreader, serif'; g.fillText(p.texto, X(p.x), Z(p.z) + 20); } }
    g.save(); g.translate(X(J.x), Z(J.z)); g.rotate(-J.yaw); g.fillStyle = '#fff'; g.strokeStyle = '#05070d'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -16); g.lineTo(11, 11); g.lineTo(0, 5); g.lineTo(-11, 11); g.closePath(); g.fill(); g.stroke(); g.restore();
    c.setAttribute('aria-label', `Mapa. Estás em: ${def.nomes[salaEm(J.x, J.z)] ?? 'passagem'}.${a?.salas?.length ? ` Tens de ir a: ${a.salas.map((k) => def.nomes[k]).join(', ')}.` : ''}`);
  };
  const pausar = () => {
    if (fase !== 'jogo') return; parar('pausa'); $('#legenda').classList.remove('ver'); legendaFim = 0; const l = lista(), a = l.findIndex((k) => !k.feita); $('#regra').textContent = def.regra; $('#regra').hidden = false;
    $('#missoes').replaceChildren(...l.map((k, i) => { const li = el('li', '', k.feita ? 'feita' : i === a ? 'agora' : ''); li.append(el('strong', k.titulo)); if (k.feita) li.append(el('span', ' (feita)', 'so-leitor')); else if (k.dica && (i === a || k.livre)) { li.append(el('p', k.dica)); if (k.pistas?.length) { const u = el('ul', '', 'pistas'); u.append(...k.pistas.map((p) => el('li', p))); li.append(u); } } return li; }));
    $('#caderno').replaceChildren(...S.docs.map((id) => { const li = el('li'), b = el('button', def.documentos[id].titulo); b.type = 'button'; b.addEventListener('click', () => { som.pausar(false); abrirDocumento(id); }); li.append(b); return li; }));
    const me = Object.entries(def.documentos).filter(([, d]) => d.memoria); $('#memorias').textContent = `Memórias deste nível: ${me.filter(([id]) => S.docs.includes(id)).length} de ${me.length}.`; planta(); mostrar('pausa'); som.pausar(true); gravar(); $('#continuar-jogo').focus();
  };

  /* ---------- o monstro ---------- */
  // Anda até um ponto pelo caminho mais curto. Devolve a distância que falta, a pé
  N.caminhar = (alvoP, v, dt) => {
    if (!destino || Math.hypot(destino.x - alvoP.x, destino.z - alvoP.z) > 0.6 || (relogio -= dt) <= 0) { destino = { x: alvoP.x, z: alvoP.z }; relogio = 1.2; rotas.apontar(alvoP.x, alvoP.z); }
    const falta = rotas.distancia(m.x, m.z); let ax, az; if (falta < 0.75 || Math.hypot(alvoP.x - m.x, alvoP.z - m.z) < 0.7) { ax = alvoP.x; az = alvoP.z; } else { const s = rotas.seguinte(m.x, m.z); if (!s) return falta; [ax, az] = s; const s2 = rotas.seguinte(ax, az); if (s2) { ax = (ax + s2[0]) / 2; az = (az + s2[1]) / 2; } }
    const dx = ax - m.x, dz = az - m.z, d = Math.hypot(dx, dz), a = Math.min(d, v * dt); if (d > 0.01) { const nx = m.x + (dx / d) * a, nz = m.z + (dz / d) * a; if (rotas.livreAqui(nx, nz) || !rotas.livreAqui(m.x, m.z)) { m.x = nx; m.z = nz; } else if (rotas.livreAqui(nx, m.z)) m.x = nx; else if (rotas.livreAqui(m.x, nz)) m.z = nz; N.virar(Math.atan2(dx, dz), 5.5, dt); }
    return Math.min(falta, Math.hypot(alvoP.x - m.x, alvoP.z - m.z) + (falta > 1.5 ? 99 : 0));
  };
  N.virar = (a, k, dt) => { m.corpo.rotation.y += anguloCurto(a - m.corpo.rotation.y) * (1 - Math.exp(-k * dt)); };
  N.porMonstro = (x, z) => { m.x = x; m.z = z; m.corpo.position.set(x, 0, z); m.corpo.visible = true; destino = null; };
  // O ponto da ronda mais longe de quem joga
  N.longe = () => [...def.ronda].sort((a, b) => Math.hypot(b[0] - J.x, b[1] - J.z) - Math.hypot(a[0] - J.x, a[1] - J.z))[Math.floor(Math.random() * 2)];
  N.lado = () => { const a = anguloCurto(Math.atan2(-(m.x - J.x), -(m.z - J.z)) - J.yaw); return Math.abs(a) > 2.2 ? 'atrás de ti' : Math.abs(a) < 0.8 ? 'à tua frente' : a > 0 ? 'à tua esquerda' : 'à tua direita'; };

  const uma = (nome, f) => { if (!cena1.feito.has(nome)) { cena1.feito.add(nome); f(); } };
  N.apanhar = () => {
    if (fase === 'morte') return; tarefa = null; parar('morte'); morto = 0.0001; S.mortes++; def.aoMorrer?.(N); gravar(); $('#hud').classList.add('longe'); $('#legenda').classList.remove('ver'); legendaFim = 0;
    const alvoYaw = Math.atan2(-(m.x - J.x), -(m.z - J.z)); let D0 = 1.9; while (D0 > 0.9 && !livre(J.x - Math.sin(alvoYaw) * D0, J.z - Math.cos(alvoYaw) * D0, 0.15)) D0 -= 0.1;
    cena1 = { yaw: cam.rotation.y, giro: anguloCurto(alvoYaw - cam.rotation.y), pitch: cam.rotation.x, D0, alvoYaw, x: cam.position.x, z: cam.position.z, feito: new Set() }; som.silencio(1.02); som.estala(1); m.corpo.visible = true;
  };
  // A mesma encenação do nível 1, com a cara deste monstro: volta-te, silêncio, investida, queda
  const G = 1.0, H = 1.17, Q = 2.0, F = 2.75, tmp = V(0, 0, 0), dir = V(0, 0, 0), aux = V(0, 0, 0);
  const encenar = (dt) => {
    const c = cena1, k = (morto += dt), s01 = (a, b) => { const x = limitar((k - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, cai = s01(Q, F - 0.1), forca = reduzir ? 0 : k > H && k < Q ? 1 - (k - H) * 0.55 : 0;
    for (const [i, s] of [0.42, 0.66, 0.84].entries()) if (k > s) uma(`t${i}`, () => som.estala(1 + i * 0.2)); if (k > G) uma('grito', () => { som.grito(); som.susto(); garras.visible = true; }); if (k > Q) uma('queda', () => som.arrastada());
    cam.position.set(c.x - Math.sin(c.alvoYaw) * cai * 0.35, 1.6 - cai * 1.33, c.z - Math.cos(c.alvoYaw) * cai * 0.35); cam.rotation.set(c.pitch * (1 - s01(0, 0.3)) + cai * 0.72 + Math.sin(k * 61) * 0.018 * forca, c.yaw + c.giro * s01(0, 0.3) + Math.sin(k * 53) * 0.02 * forca, (reduzir ? 0.15 : 1.1) * cai + Math.sin(k * 47) * 0.045 * forca);
    m.animar(dt, 0, 1); def.careta(m, k < G ? s01(0.3, 0.95) * 0.6 : 1, k, forca); m.corpo.rotation.y = c.alvoYaw; m.corpo.position.set(0, 0, 0); m.corpo.updateMatrixWorld(true); m.o.cabeca.getWorldPosition(tmp); const [cy, cz] = def.cara, frente = V(Math.sin(c.alvoYaw), 0, Math.cos(c.alvoYaw)); tmp.addScaledVector(frente, cz); tmp.y += cy;
    const inv = limitar((k - G) / (H - G), 0, 1), perto = def.perto, dist = k < H ? c.D0 + (perto - c.D0) * inv * inv : perto + Math.sin(k * 33) * 0.018 * forca + cai * 0.75, y0 = k < G ? Math.min(1.5, tmp.y) : tmp.y + (1.62 - tmp.y) * inv; m.corpo.position.set(c.x - Math.sin(c.alvoYaw) * dist - tmp.x, y0 - tmp.y, c.z - Math.cos(c.alvoYaw) * dist - tmp.z); cam.fov = (innerWidth < innerHeight ? 78 : 66) + (reduzir ? 0 : 15 * s01(G, H + 0.06) * (1 - cai)); if (k < G) cam.rotation.x += Math.atan2(y0 - 1.6, dist) * s01(0.05, 0.35);
    const vem = s01(G, H + 0.06), sai = s01(Q, Q + 0.35); garras.children.forEach((g) => { const l = g.userData.q; g.position.set(l * ((1 - vem + sai) * 0.42 - 0.03), -(1 - vem + sai) * 0.28 + Math.sin(k * 37 + l) * 0.006 * forca, (1 - vem) * 0.16); g.rotation.z = l * (1 - vem) * -0.5; }); if (sai >= 1) garras.visible = false;
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cam.getWorldDirection(dir); luzVela.position.copy(cam.position).addScaledVector(dir, k < G ? 0.16 : 0.05); luzVela.position.y -= k < G ? 0.3 : 0.2 * (1 - cai); luzVela.intensity = k < 0.28 ? 0.2 : k < G ? 4 : 1 + cai * 0.9; medo = k > G ? 0.8 : 0.3; mao.visible = maoEsq.visible = false;
    r.toneMappingExposure = opcoes.brilho * 1.15 * Math.max(0.02, 1 - 0.9 * Math.max(0, 1 - Math.abs(k - 0.24) / 0.1) - 0.85 * (reduzir ? 0 : Math.max(0, 1 - Math.abs(k - 1.62) / 0.09))) * (1 - s01(Q + 0.35, F));
    if (k > F) {
      uma('parede', () => { if (!foto) { const p = new Painel(0, 1024); p.figura = { objeto: 'pincel', criada: 1 }; foto = p.inteira(1024); } mostrar('morte'); $('#morte').classList.remove('escrito'); const g = $('#azulejada').getContext('2d'); g.fillStyle = '#05070d'; g.fillRect(0, 0, 1024, 512); c.ordem = Array.from({ length: 98 }, (_, i) => i).sort(() => Math.random() - 0.5); c.postos = 0; });
      const n = Math.min(98, Math.floor(((k - F) / 1.5) * 98)), g = $('#azulejada').getContext('2d'), l = 1024 / 14; while (c.postos < n) { const i = c.ordem[c.postos++], x = i % 14, y = (i / 14) | 0; g.drawImage(foto, x * l, y * l, l, l, x * l, y * l, l, l); if (c.postos % 5 === 0) som.azulejo(false); }
      if (k > F + 1.7) uma('texto', () => { $('#morte').classList.add('escrito'); som.sino(); $('#outra-vez').focus(); });
    }
  };
  const saltarCena = () => { if (fase !== 'morte' || !cena1 || cena1.feito.has('texto')) return; if ((S.mortes > 1 && morto > 0.2) || morto > Q) morto = Math.max(morto, F + 1.6); };
  const renascer = () => { Object.assign(J, def.regresso?.(N) ?? def.inicio, { pitch: 0 }); morto = 0; cena1 = null; garras.visible = false; medir(); def.renascer(N); voltar(); N.novidade(); };

  /* ---------- ações ---------- */
  // Uma tarefa demora uns segundos e para se te afastares
  N.tarefa = (o) => { tarefa = { ...o, x: J.x, z: J.z }; alcance = 1; }; N.ocupado = () => !!tarefa;
  const alvos = () => { const l = [], add = (id, p, texto, acao, raio = 1.9) => l.push({ id, p, texto, acao, raio }); if (def.preso?.(N)) { def.alvos(N, add); return l; } for (const id in def.documentos) add(id, objetos.get(id).position, `Ler: ${def.documentos[id].titulo.toLowerCase()}`, () => abrirDocumento(id)); def.alvos(N, add); return l; };
  const procurar = () => {
    alvo = null; if (fase !== 'jogo') { $('#acao').hidden = true; return; } cam.getWorldDirection(dir); let best = 0.83;
    for (const a of alvos()) { if (!a.p) { alvo = a; break; } aux.copy(a.p).sub(cam.position); const d = aux.length(); if (Math.hypot(aux.x, aux.z) > a.raio) continue; const k = aux.dot(dir) / d; if (k > best && vista(J.x, J.z, a.p.x - Math.sign(aux.x) * 0.05, a.p.z - Math.sign(aux.z) * 0.05)) { best = k; alvo = a; } }
    $('#clica').hidden = toque || ctl.preso; const b = $('#acao'); b.hidden = !alvo && !tarefa; b.classList.toggle('a-fazer', !!tarefa); b.style.setProperty('--feito', tarefa ? tarefa.feito() : 0); if (tarefa) $('#acao-texto').textContent = tarefa.texto; else if (alvo) $('#acao-texto').textContent = alvo.texto;
    for (const [, g] of objetos) { const s = g.userData.brilho, d = Math.hypot(g.position.x - J.x, g.position.z - J.z); s.scale.setScalar(0.13 + 0.03 * Math.sin(t * 3 + g.position.x)); s.material.opacity = limitar(1.1 - d / 7, 0, 0.5); }
  };
  const agir = () => { if (fase !== 'jogo') return; if (tarefa) { tarefa = null; return; } alvo?.acao(); }, especial = () => { if (fase === 'jogo') def.especial?.(N); };

  const andar = (dt) => {
    const c = ctl.ler(dt); J.vira = c.yaw / dt; J.yaw += c.yaw; J.pitch = limitar(J.pitch + c.pitch, -1.35, 1.35); if (def.preso?.(N)) return;
    const modo = c.devagar ? 'devagar' : c.correr ? 'correr' : 'andar', v = { devagar: 1.05, andar: 1.95, correr: 3.3 }[modo] * dt, sn = Math.sin(J.yaw), cs = Math.cos(J.yaw), mx = (c.x * cs + c.z * sn) * v, mz = (c.z * cs - c.x * sn) * v, ox = J.x, oz = J.z; if (livre(J.x + mx, J.z, 0.27)) J.x += mx; if (livre(J.x, J.z + mz, 0.27)) J.z += mz;
    const f = Math.hypot(J.x - ox, J.z - oz); J.modo = f > 0.0005 ? modo : 'parado'; J.alt = suave(J.alt ?? 1.6, modo === 'devagar' ? 1.4 : 1.6, 8, dt); J.passoD += f; J.bob += f * 4.6; if (tarefa && Math.hypot(J.x - tarefa.x, J.z - tarefa.z) > 0.45) { tarefa = null; legenda('Largaste antes do fim.', 2.5); }
    if (J.passoD > { devagar: 0.62, andar: 0.74, correr: 1.05 }[modo]) { J.passoD = 0; som.passo(def.chaoMole?.(J) ?? false, modo === 'correr'); def.aoPasso?.(N, modo); }
  };
  const luzes = (dt) => {
    const on = N.luzOn && !def.preso?.(N), f = reduzir ? 1 : 0.9 + 0.07 * Math.sin(t * 9.1) + 0.05 * Math.sin(t * 23.7) + (medo > 0.5 ? 0.1 * Math.sin(t * 31) * medo : 0); let frente = 0.4; while (frente < 1.8 && livre(J.x - Math.sin(J.yaw) * frente, J.z - Math.cos(J.yaw) * frente, 0.05)) frente += 0.1; const junto = limitar(((frente - 0.3) / 1.5) ** 1.5, 0.07, 1);
    mao.visible = !def.preso?.(N); luzVela.intensity = suave(luzVela.intensity, on ? def.vela * f * junto : 0, on ? 9 : 26, dt); aux.set(0.2, -0.02, -0.38).applyMatrix4(cam.matrixWorld); luzVela.position.copy(aux); chama.position.y = 0.23; cera.scale.y = 1; chama.visible = on; chama.scale.set(0.034 * (0.95 + f * 0.1), 0.075 * f, 1);
    mao.position.set((innerWidth < innerHeight ? 0.06 : 0.265) + Math.cos(J.bob / 2) * (reduzir ? 0 : 0.005), -0.305 + Math.sin(J.bob) * (reduzir ? 0 : 0.006), -0.6); mao.rotation.z = suave(mao.rotation.z, limitar(-J.vira * 0.05, -0.14, 0.14), 6, dt); if (!reduzir && medo > 0.45) { mao.position.x += Math.sin(t * 47) * 0.0016 * medo; mao.position.y += Math.sin(t * 39) * 0.0016 * medo; }
    const claro = on ? 0.86 * f : 0.07; M_pele.color.setScalar(claro); M_mao.ouro.color.setScalar(claro); M_mao.cera.color.setScalar(claro); if (tarefa) alcance = Math.max(alcance, 0.55 + 0.1 * Math.sin(t * 5)); alcance = Math.max(0, alcance - dt / 1.1); const es = Math.sin(Math.min(1, (1 - alcance) * 1.15) * Math.PI); maoEsq.visible = alcance > 0 && mao.visible; maoEsq.position.set((innerWidth < innerHeight ? -0.1 : -0.17) + es * 0.05, -0.46 + es * 0.24, -0.26 - es * 0.2); maoEsq.rotation.set(0.35 - es * 0.25, -0.3, tarefa ? Math.sin(t * 6) * 0.16 : 0);
    chamas.forEach((c, i) => { c.scale.y = c.userData.h * (0.93 + 0.08 * Math.sin(t * 8 + i * 2)); }); luzesFixas.forEach((l, i) => { l.intensity = l.userData.forca * (reduzir ? 1 : 0.93 + 0.07 * Math.sin(t * 7 + i * 1.7)); }); r.toneMappingExposure = opcoes.brilho * 1.15;
    $('#hud').classList.toggle('fresta', !!def.preso?.(N));
    const s = $('#sinal span'); s.style.transform = `scaleX(${limitar(N.sinal, 0, 1)})`; $('#sinal').classList.toggle('alto', N.sinal > 0.55);
  };
  const camara = () => { const b = reduzir ? 0 : 1, p = def.olhos?.(N); if (p) cam.position.set(...p); else cam.position.set(J.x, (J.alt ?? 1.6) + Math.sin(J.bob) * 0.022 * b, J.z); cam.rotation.set(J.pitch, J.yaw, Math.cos(J.bob / 2) * 0.004 * b); cam.updateMatrixWorld(); };

  const avancar = (dt) => {
    t += dt; if (t > legendaFim) $('#legenda').classList.remove('ver');
    if (fase === 'morte') { encenar(dt); return; } if (fase !== 'jogo') return;
    S.tempo += dt; andar(dt); camara(); if (tarefa) { const a = tarefa; a.passo(dt); if (tarefa === a && a.feito() >= 1) { tarefa = null; a.fim(); } }
    def.atualizar(N, dt); if (fase !== 'jogo') return; const d = m.corpo.visible ? Math.hypot(m.x - J.x, m.z - J.z) : 99; m.corpo.position.set(m.x, 0, m.z);
    const tens = limitar(1 - (d - 1) / (def.cacando(N) ? 15 : 8), 0, 1); medo = suave(medo, tens * 0.8, 1.6, dt); bate -= dt; if (tens > 0.25 && bate <= 0) { som.coracao(0.3 + tens * 0.5); bate = 1.15 - tens * 0.6; }
    cam.getWorldDirection(dir); som.ouvinte(cam.position, dir); som.perigo(tens, false); if (som.chuva) som.chuva.gain.value = def.chuva; procurar(); luzes(dt); def.enfeitar?.(N, dt);
  };
  let ultimo = 0, quadros = 0, soma = 0; const desenhar = () => { if (composer) { grao.uniforms.t.value = reduzir ? 0 : t; grao.uniforms.medo.value = medo; composer.render(); } else r.render(cena, cam); };
  const teste = new URLSearchParams(location.search).has('teste') ? { parado: false } : null;
  const ciclo = (agora) => {
    if (!vivo) return; const dt = Math.min(0.05, (agora - ultimo) / 1000 || 0.016); ultimo = agora; if (fase === 'pausa' || fase === 'documento') { requestAnimationFrame(ciclo); return; } if (!teste?.parado) avancar(dt); desenhar();
    soma += dt; if (++quadros === 90) { if (soma / 90 > 1 / 42 && escala > 0.6) { escala *= 0.85; medir(); } quadros = soma = 0; } requestAnimationFrame(ciclo);
  };

  /* ---------- fim e ligações ---------- */
  const acabar = () => { vivo = false; fim.abort(); ctl.desligar(); som.fechar(); r.dispose(); r.forceContextLoss(); caixa.replaceChildren(); $('#hud').hidden = true; }, sair = () => { gravar(); acabar(); aoSair(); };
  N.terminar = ({ titulo, texto, nota, seguinte }) => {
    parar('fim'); S.feito = true; gravar(); if (seguinte) abrirNivel(def.id + 1); mostrar('fim'); $('#fim-texto').replaceChildren(...texto.map((p, i) => { const e = el('p', p); e.style.animationDelay = `${0.6 + i * 1.7}s`; return e; })); $('#fim-titulo').textContent = titulo; $('#fim-nota').textContent = nota; $('#fim-resumo').textContent = `Demoraste ${Math.max(1, Math.round(S.tempo / 60))} min. Foste apanhada ${S.mortes === 1 ? 'uma vez' : `${S.mortes} vezes`}.`; const b = $('#fim-seguinte'); b.hidden = !seguinte; if (seguinte) b.textContent = seguinte; (seguinte ? b : $('#fim-sair')).focus();
  };
  const em = (s, ev, f) => $(s).addEventListener(ev, f, sinalFim); ctl.aoClique = agir; r.domElement.addEventListener('pointerdown', saltarCena); ctl.aoPrender = (p) => { if (!p && fase === 'jogo' && !toque) pausar(); };
  ctl.aoTecla = (e) => {
    if (fase === 'jogo') { if (e.code === 'KeyE' || e.code === 'Enter') { e.preventDefault(); agir(); } else if (e.code === def.teclaEspecial) especial(); else if (e.code === 'KeyP' || e.code === 'Tab' || (e.code === 'Escape' && !ctl.preso)) { e.preventDefault(); pausar(); } }
    else if (fase === 'documento' && (e.code === 'Escape' || e.code === 'KeyE')) { e.preventDefault(); voltar(); } else if (fase === 'pausa') teclasPausa(e, voltar); else if (fase === 'morte' && ['Enter', 'Space', 'KeyE', 'Escape'].includes(e.code) && !cena1?.feito.has('texto')) { e.preventDefault(); saltarCena(); }
  };
  em('#fechar-documento', 'click', voltar); em('#continuar-jogo', 'click', voltar); em('#sair-jogo', 'click', sair); em('#outra-vez', 'click', renascer); em('#morte-sair', 'click', sair); em('#fim-sair', 'click', sair); em('#fim-seguinte', 'click', () => { acabar(); aoAcabar(); }); em('#botao-agir', 'click', agir); em('#botao-pausa', 'click', pausar); em('#acao', 'click', agir); em('#botao-especial', 'click', especial);
  const comuta = (id, k, outro, ko) => em(id, 'click', () => { ctl[k] = !ctl[k]; ctl[ko] = false; $(id).setAttribute('aria-pressed', ctl[k]); $(outro).setAttribute('aria-pressed', false); }); comuta('#botao-correr', 'correrToque', '#botao-devagar', 'devagarToque'); comuta('#botao-devagar', 'devagarToque', '#botao-correr', 'correrToque'); ctl.ligarManipulo($('#manipulo'));
  $('#toque').hidden = !toque; $('#botao-devagar').hidden = false; $('#botao-especial').hidden = false; $('#botao-especial').textContent = def.botaoEspecial; $('#vela').hidden = true; $('#sinal').hidden = false; $('#sinal b').textContent = def.nomeSinal; $('#morte h2').textContent = def.morte[0]; $('#morte p').textContent = def.morte[1]; $('#lembrete').innerHTML = ''; $('#lembrete').append(el('kbd', 'Tab'), ' Missões e mapa   ', el('kbd', 'C'), ' Devagar   ', el('kbd', def.teclaEspecial.slice(3)), ` ${def.botaoEspecial}`);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pausar(); }, sinalFim);
  const aplicar = (o) => { Object.assign(opcoes, o); som.definirVolume(opcoes.volume); ctl.sens = opcoes.sensibilidade; const n = DIFICULDADES[opcoes.dificuldade]; if (n) Object.assign(D, { ajuda: false }, n); };
  if (teste) { Object.defineProperties(teste, Object.getOwnPropertyDescriptors({ N, S, J, m, ctl, avancar, desenhar, alvos, procurar, agir, especial, voltar, camara, rotas, livre, vista, renascer, r, cam, cena, som, encenar, get fase() { return fase; }, get alvo() { return alvo?.id; }, get tarefa() { return tarefa; }, get morto() { return morto; }, garras })); window.__figuras = teste; }

  for (const id of S.abertas) N.abrir(id, false); rotas.refazer(); interface_(); camara(); m.corpo.visible = garras.visible = true; m.corpo.position.set(J.x, 0, J.z - 3); await r.compileAsync(cena, cam); luzVela.intensity = 1; desenhar(); luzVela.intensity = 0; garras.visible = false; def.renascer(N, true); sombras();
  mostrar(null); ctl.ativo = true; $('#hud').hidden = false; progresso(1, ''); ctl.prender(); legenda(S.tempo > 5 ? 'Continuas onde ficaste.' : def.abertura, 7); N.novidade(); requestAnimationFrame(ciclo);
  return { aplicar };
}
