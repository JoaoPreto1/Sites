// Os autocarros da STCP no mapa: deslizam pelo traçado da linha entre uma leitura e a seguinte.
import { acordar } from './acordar.js';
import { continuar } from './continuar.js';
import { solido as juntar, placas as fazerPlacas, em, tocado } from '/js/pecas.js';

export function autocarros(camada, mapa, rede, { movel, calmo }) {
  const { T, cena, camara, xz, chao } = camada;
  const linhas = new Map(rede.linhas.map(([id, nome, cor, percurso]) => [id, { id, nome, cor, percurso }]));
  const tracos = rede.tracos.map((t, n) => {
    const p = [], s = [], ll = [];
    let x = 0, y = 0, d = 0;
    for (let i = 0; i < t.length; i += 3) { x += t[i]; y += t[i + 1]; d += t[i + 2]; ll.push([x / 1e6, y / 1e6]); p.push(xz(ll.at(-1))); s.push(d / 10); }
    // Nas curvas apertadas abranda
    const curvas = [];
    for (let i = 1; i < p.length - 1; i++) { const a = Math.atan2(p[i][1] - p[i - 1][1], p[i][0] - p[i - 1][0]), b = Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0]), v = Math.abs(((b - a + 3 * Math.PI) % (2 * Math.PI)) - Math.PI); if (v > 0.35) curvas.push([s[i], v > 0.9 ? 4 : 7]); }
    const paradas = []; for (let i = 0; i < rede.paradas[n].length; i += 2) paradas.push([rede.paradas[n][i], rede.paradas[n][i + 1]]);
    return { p, s, ll, curvas, paradas, unico: rede.unicos[n] };
  });
  const MAX = 320, frota = new Map();
  let visivel = true, filtro = null, escolhido = null, dentroDe = null, antes = performance.now();

  /* ---------- modelo ---------- */
  const solido = (partes) => juntar(T, partes);
  const cinza = [0.09, 0.11, 0.14], preto = [0.03, 0.03, 0.035], branco = [0.93, 0.94, 0.95];
  const corpo = solido([[0, 0.95, 0, 12, 1.1, 2.55], [0, 3.02, 0, 11.7, 0.34, 2.5]]);
  const resto = solido([
    [0, 2.15, 0, 11.75, 1.42, 2.42, cinza], [-0.6, 3.3, 0, 7.5, 0.28, 1.9, branco], [5.92, 2.95, 0, 0.12, 0.4, 1.9, preto],
    ...[-4.6, -1.6, 1.4, 4.4].flatMap((x) => [-1, 1].map((s) => [x, 2.15, s * 1.22, 0.14, 1.42, 0.06, branco])),
    ...[-3.6, 3.7].flatMap((x) => [-1, 1].map((s) => [x, 0.5, s * 1.16, 1, 1, 0.32, preto])),
  ]);
  const farois = solido([[6.02, 0.95, 0.85, 0.08, 0.3, 0.45, [1, 0.97, 0.8]], [6.02, 0.95, -0.85, 0.08, 0.3, 0.45, [1, 0.97, 0.8]], [-6.02, 1.05, 0.95, 0.08, 0.45, 0.3, [0.9, 0.08, 0.08]], [-6.02, 1.05, -0.95, 0.08, 0.45, 0.3, [0.9, 0.08, 0.08]]]);
  // Desenham-se depois da linha colorida, senão ela tapava-os
  const malhas = [[corpo, new T.MeshLambertMaterial()], [resto, new T.MeshLambertMaterial({ vertexColors: true })], [farois, new T.MeshBasicMaterial({ vertexColors: true })]].map(([g, m]) => { const o = new T.InstancedMesh(g, m, MAX); o.count = 0; o.frustumCulled = false; m.transparent = true; o.renderOrder = 13; o.instanceMatrix.setUsage(T.DynamicDrawUsage); cena.add(o); return o; });

  const placas = fazerPlacas(T, camada, mapa, [...linhas.values()], MAX);

  /* ---------- movimento ---------- */
  // Conduz: arranca e trava como um autocarro, para nas paragens e acerta com a posição estimada aos poucos
  function conduzir(b, dt, agora) {
    const { paradas, curvas } = b.t, alvo = Math.min(b.fim, b.s0 + b.v * Math.min(90, (agora - b.em) / 1000)), falta = alvo - b.s;
    if (Math.abs(falta) > 450) { b.s = alvo; b.vel = 0; b.espera = 0; b.para = paradas.findIndex((x) => x[0] > alvo + 1); b.nasce = 0; return; }
    if (b.para < 0) b.para = paradas.findIndex((x) => x[0] > b.s + 1);
    if (b.espera > 0) {
      // Adiantado face à leitura: fica mais um pouco na paragem, em vez de ficar parado no meio da rua
      b.espera -= falta > 120 ? dt * 2 : dt; b.segura += dt;
      if (b.espera > 0 || (falta < -25 && b.segura < 45)) { b.espera = Math.max(b.espera, 0.01); return; }
      b.espera = 0; b.para = b.para + 1 < paradas.length ? b.para + 1 : -2;
    }
    let quer = b.v > 0 ? Math.max(5, Math.min(13, b.v * 1.45)) * Math.max(0.35, Math.min(1.4, 1 + falta / 180)) : falta > 8 ? Math.min(7, falta / 5) : 0;
    quer = Math.min(quer, 14);
    const prox = paradas[b.para];
    if (prox && b.v > 0) {
      const d = prox[0] - b.s;
      // Muito atrasado face à leitura, ou já sem espaço para travar: segue
      const embalado = (b.vel * b.vel) / 4 > d + 2;
      if (embalado || (falta > 160 && d > 25)) { if (embalado || d < 30) b.para = b.para + 1 < paradas.length ? b.para + 1 : -2; }
      else if (d < 0.7) { b.s = Math.max(b.s, prox[0]); b.vel = 0; b.segura = 0; b.espera = 8 + (b.n % 6); return; }
      else quer = Math.min(quer, Math.max(0.5, Math.sqrt(1.3 * Math.max(0, d - 0.6))));
    }
    for (const [s, v] of curvas) { if (s < b.s - 6) continue; if (s > b.s + 70) break; quer = Math.min(quer, Math.sqrt(v * v + 1.8 * Math.max(0, s - b.s))); }
    b.vel += Math.max(-2.6 * dt, Math.min(1.1 * dt, quer - b.vel));
    b.s = Math.min(b.fim, b.s + Math.max(0, b.vel) * dt);
  }
  // Um anel no chão enquanto está parado numa paragem
  const aneis = new T.InstancedMesh(new T.RingGeometry(8, 9.6, 40).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.95, side: T.DoubleSide, depthWrite: false }), MAX);
  aneis.count = 0; aneis.frustumCulled = false; aneis.renderOrder = 12; cena.add(aneis);
  const mostra = (b) => visivel && (b.id === escolhido || !filtro || filtro.has(b.linha.id));
  const mat = new T.Matrix4(), pos = new T.Vector3(), quat = new T.Quaternion(), esc = new T.Vector3(), eul = new T.Euler(0, 0, 0, 'YZX'), cor = new T.Color();
  let aVista = 0;
  camada.cada.push((mpp) => {
    const agora = performance.now(), dt = Math.min(1.5, (agora - antes) / 1000);
    antes = agora;
    // De longe crescem, para se verem; de perto têm o tamanho verdadeiro
    const e = Math.max(1, Math.min(5, (mpp * 25) / 14)), alcance = mpp * Math.max(innerWidth, innerHeight) * 1.7, [cx, cz] = xz(mapa.getCenter().toArray());
    let n = 0, na = 0;
    aVista = 0;
    for (const b of frota.values()) {
      b.k = -1;
      if (b.t) {
        for (let t = dt; t > 0; t -= 0.1) conduzir(b, Math.min(t, 0.1), agora);
        b.nasce = Math.min(1, b.nasce + dt * 2.5);
        const f = em(b.t, b.s + 5), r = em(b.t, b.s - 5), a = Math.atan2(-(f[1] - r[1]), f[0] - r[0]);
        const meio = b.t.unico[f[2]] === '1' ? 0 : 1.6; b.lado = b.lado === undefined ? meio : b.lado + (meio - b.lado) * Math.min(1, dt * 1.5);
        b.x = (f[0] + r[0]) / 2; b.z = (f[1] + r[1]) / 2;
        if (f[0] !== r[0] || f[1] !== r[1]) b.r = b.r === undefined ? a : b.r + ((((a - b.r) % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) * Math.min(1, dt * 6);
      } else { b.x += (b.ax - b.x) * Math.min(1, dt); b.z += (b.az - b.z) * Math.min(1, dt); }
      if (b.id === dentroDe || n >= MAX || !mostra(b) || Math.hypot(b.x - cx, b.z - cz) > alcance) continue;
      const c = Math.cos(b.r ?? 0), s = -Math.sin(b.r ?? 0), dir = b.lado ?? 0, x = b.x - s * dir, z = b.z + c * dir, m = Math.min(e, 4) * 5;
      const y1 = chao(x + c * m, z + s * m, null, [c, s]), y2 = chao(x - c * m, z - s * m, null, [c, s]);
      b.y = (y1 + y2) / 2; b.k = n; b.px = x; b.pz = z; b.topo = b.y + 3.6 * e;
      eul.set(0, b.r ?? 0, Math.max(-0.2, Math.min(0.2, Math.atan2(y1 - y2, 2 * m))));
      mat.compose(pos.set(x, b.y + 0.15, z), quat.setFromEuler(eul), esc.setScalar((b.id === escolhido ? e * 1.2 : e) * (0.05 + 0.95 * (b.nasce ?? 1))));
      for (const o of malhas) o.setMatrixAt(n, mat);
      malhas[0].setColorAt(n, cor.set(b.linha.cor));
      if (b.espera > 0) { mat.compose(pos.set(x, b.y + 0.5, z), quat.identity(), esc.setScalar(e * (1 + 0.12 * Math.sin(agora / 260)))); aneis.setMatrixAt(na++, mat); }
      placas.por(n, x, b.topo, z, b.linha.i, b.id === escolhido ? 1.45 : 1);
      n++; aVista++;
    }
    aneis.count = na; aneis.instanceMatrix.needsUpdate = true;
    for (const o of malhas) { o.count = n; o.instanceMatrix.needsUpdate = true; }
    if (malhas[0].instanceColor) malhas[0].instanceColor.needsUpdate = true;
    placas.fim(n, mpp);
    if (aVista && !document.hidden) acordar(mapa, calmo.matches ? 1000 : movel ? 45 : 30);
  });
  document.addEventListener('visibilitychange', () => { antes = performance.now(); mapa.triggerRepaint(); });

  return {
    linhas, tracos, frota,
    get quantos() { return frota.size; },
    atualizar(lista) {
      const agora = performance.now(), ha = new Set();
      for (const [id, linha, destino, traco, s, v, lng, lat, rumo] of lista) {
        const l = linhas.get(linha);
        if (!l) continue;
        ha.add(id);
        const u = frota.get(id), b = u ?? { id }, t = traco >= 0 ? tracos[traco] : null, [ax, az] = xz([lng, lat]);
        const novo = !u || u.traco !== traco;
        Object.assign(b, { linha: l, destino, traco, t, s0: s, v, em: agora, ax, az, fim: t?.s.at(-1) });
        // Mudou de percurso: segue de onde está, ou então reaparece aos poucos no sítio certo
        const segue = novo && t && b.x !== undefined ? continuar(t, [b.x, b.z], s) : null;
        if (segue !== null) { b.s = segue; b.espera = 0; b.segura = 0; b.para = t.paradas.findIndex((q) => q[0] > segue + 1); }
        else if (novo) { b.n = +id || id.length; b.vel = v; b.espera = 0; b.segura = 0; b.nasce = u ? 0 : 1; b.lado = undefined; b.para = t ? t.paradas.findIndex((q) => q[0] > s + 1) : -2; b.s = Math.max(0, s); b.x = ax; b.z = az; b.r = t ? undefined : ((90 - rumo) * Math.PI) / 180; }
        frota.set(id, b);
      }
      for (const id of frota.keys()) if (!ha.has(id)) frota.delete(id);
      mapa.triggerRepaint();
    },
    ver(v) { visivel = v; mapa.triggerRepaint(); },
    filtrar(f) { filtro = f; mapa.triggerRepaint(); },
    escolher(id) { escolhido = id; mapa.triggerRepaint(); },
    tocar: (p) => tocado(T, mapa, camara, p, frota.values()),
    // O que está a fazer neste momento, por estimativa
    agora(id) {
      const b = frota.get(id); if (!b?.t) return null;
      const q = b.t.paradas[b.para]; if (!q || b.v === 0) return null;
      return { parado: b.espera > 0, paragem: rede.paragens[q[1]]?.[1], a: Math.max(0, q[0] - b.s) };
    },
    dentro(id) { dentroDe = id; mapa.triggerRepaint(); },
    // Onde fica a cabeça de quem vai lá dentro
    olho(id) {
      const b = frota.get(id); if (b?.x === undefined) return null;
      const r = b.r ?? 0, c = Math.cos(r), s = -Math.sin(r), x = b.x - s * (b.lado ?? 0), z = b.z + c * (b.lado ?? 0);
      return { x, z, y: chao(x, z, null, [c, s]), r };
    },
    // Para onde vai virado, em graus a partir do norte
    rumo(id) { const b = frota.get(id); return b?.r === undefined ? null : 90 - (b.r * 180) / Math.PI; },
    // Onde vai o meio de cada um, para os carros não lhes passarem por cima
    posicoes: () => (visivel ? [...frota.values()].filter((b) => b.x !== undefined).map((b) => { const r = b.r ?? 0, l = b.lado ?? 0; return [b.x + Math.sin(r) * l, b.z + Math.cos(r) * l]; }) : []),
    onde(id) { const b = frota.get(id); return b ? camada.lnglat(b.x, b.z) : null; },
  };
}
