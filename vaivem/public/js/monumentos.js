import { agua } from './agua.js';
import { casas } from './casas.js';
import { entradas } from './entrar.js';
import { sombras, molde } from './sombras.js';
import { tabuleiros } from './pontes.js';
import { abrirObra } from './obra.js';
import { pintar } from './pinturas.js';
import { ORIGEM, RAD, xz, lnglat } from './metrico.js';

// O mapa em 3D: os monumentos, as pontes, as casas, a água e as sombras, tudo na mesma cena e em metros reais.
export function camadaMonumentos(T, ml, { luz: inicial, paleta, movel, plano: aPlano = false }) {
  let plano = aPlano;
  const cena = new T.Scene(), camara = new T.Camera(), base = new T.Matrix4();
  const mat = (cor, extra = {}) => new T.MeshLambertMaterial({ color: cor, ...extra });
  const sol = new T.DirectionalLight('#fff6e6', 2.3), ceu = new T.HemisphereLight('#eaf3fa', '#9aa3a8', 1.7);
  sol.position.set(-0.6, 1, 0.75);
  cena.add(sol, ceu);

  // Cada monumento é uma obra com nome, para poder aparecer e desaparecer com o ano
  const obras = new Map();
  // Chegam já construídas (scripts/monumentos.mjs), uma a uma, e só as que estão perto
  const feitos = [], pedidas = new Set();
  let receitas;
  const material = (i) => { const { cor, dois, pintura, ...mais } = receitas[i]; return (feitos[i] ??= mat(cor, { ...mais, ...(dois && { side: T.DoubleSide }), ...(pintura && { map: pintar(T, pintura) }) })); };
  const montar = (o, b) => {
    for (const { cor, pos, nor, ind, uv } of abrirObra(o, b)) {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3, true)); g.setIndex(new T.BufferAttribute(ind, 1));
      if (uv) g.setAttribute('uv', new T.BufferAttribute(uv, 2));
      o.grupo.add(new T.Mesh(g, material(cor)));
    }
    o.feita = true; sombra?.velho(); mapa.triggerRepaint();
  };
  fetch('/mapa/monumentos').then((r) => r.json()).then((d) => {
    receitas = d.receitas;
    for (const [id, o] of Object.entries(d.obras)) {
      const grupo = new T.Group(); grupo.userData.sombra = true; cena.add(grupo);
      const caixa = new T.Box3(); if (o.c) caixa.setFromCenterAndSize(new T.Vector3(...o.c), new T.Vector3(...o.t));
      obras.set(id, { ...o, id, ponte: id.startsWith('ponte'), grupo, caixa, feita: !o.malhas.length });
    }
    if (anoAtual) camada.ano(...anoAtual);
    juntarPontes(); mapa?.triggerRepaint();
  }).catch((e) => console.error(e));
  // Vai buscar as que já se notam no ecrã, a começar pela mais perto do meio, duas de cada vez
  let anoAtual, ultimaProcura = 0, leve = false;
  const procurar = () => {
    const agora = performance.now();
    if (!receitas || pedidas.size > 1 || agora - ultimaProcura < 120) return;
    ultimaProcura = agora;
    const [x, z] = xz(mapa.getCenter().toArray()), e = mpp();
    const falta = [...obras.values()].filter((o) => !o.feita && !o.fora && !pedidas.has(o) && !(o.tentar > agora) && (o.ponte || o.grupo.visible) && Math.max(...o.t) > e * 6).map((o) => [Math.hypot(o.c[0] - x, o.c[2] - z), o]).sort((a, b) => a[0] - b[0]);
    for (const [, o] of falta.slice(0, 2 - pedidas.size)) {
      pedidas.add(o);
      fetch(`/mapa/monumentos/${o.id}?v=${o.v}`).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((b) => montar(o, b)).catch(() => { o.tentar = performance.now() + 10_000; }).finally(() => { pedidas.delete(o); ultimaProcura = 0; mapa.triggerRepaint(); });
    }
  };
  let r3, mapa, bairro, pontes, linhas = [];
  const terreno = (x, z) => mapa.queryTerrainElevation(lnglat(x, z));
  /** Altura do chão, ou do tabuleiro para quem vai em cima de uma ponte: precisa da direção (veículos) ou da altura que se espera (a pé). */
  const chao = (x, z, y = null, dir = null, trilho = false) => {
    if (plano) return 0;
    const p = pontes && (dir || y !== null) ? pontes.altura(x, z, { y, dir, trilho }) : null;
    if (p !== null) return p + 0.15;
    const h = terreno(x, z) ?? y ?? 0;
    return y !== null && y - h > 7 ? y : h;
  };
  fetch('/mapa/pontes?v=4').then((r) => r.json()).then((d) => {
    pontes = tabuleiros(T, d, xz);
    pontes.pintar(estado.p);
    juntarPontes();
    perto = pontes.malhas.get('todas');
    if (mapa) { tracar(); mapa.triggerRepaint(); }
    esperam.forEach((f) => f());
  }).catch(() => {});
  let perto;
  // Os tabuleiros seguem o monumento a que pertencem, para desaparecerem com o ano
  const juntarPontes = () => { if (pontes) for (const [id, g] of pontes.malhas) (obras.get(id)?.grupo ?? cena).add(g); };
  const esperam = [];
  // Metros por píxel no meio do mapa, para o que tem de se ver de longe
  const mpp = () => (40075016.7 * Math.cos(ORIGEM[1] * RAD)) / (512 * 2 ** mapa.getZoom());

  // Ruas, linhas e percursos desenham-se por cima das casas, para nunca ficarem escondidos
  const fita = new T.Mesh(new T.BufferGeometry(), new T.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, side: T.DoubleSide, uniforms: { meia: { value: 3.6 }, passo: { value: 10 } },
    vertexShader: 'attribute vec3 lado; attribute vec3 cor; attribute vec2 fio; uniform float meia; varying vec3 vCor; varying vec2 vFio; varying float vL; void main() { vCor = cor; vFio = fio; vL = lado.y; gl_Position = projectionMatrix * vec4(position + vec3(lado.x, 0., lado.z) * meia, 1.); }',
    fragmentShader: 'uniform float passo; varying vec3 vCor; varying vec2 vFio; varying float vL; void main() { if (vFio.y > .5 && fract(vFio.x / passo) > .56) discard; float b = abs(vL); gl_FragColor = vec4(b > .74 ? vec3(1.) : vCor, b > .74 ? .85 : .95); }',
  }));
  fita.renderOrder = 10; fita.frustumCulled = false; cena.add(fita);
  const hex = (c) => { const n = parseInt(c.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
  const tracar = () => {
    const pos = [], lado = [], cor = [], fio = [];
    for (const { pontos, cor: c, tracejado } of linhas) {
      const rgb = hex(c), p = [];
      let s = 0;
      for (const q of pontos) { const [x, z] = xz(q), u = p.at(-1); if (u) { const d = Math.hypot(x - u[0], z - u[2]); if (d < 0.05) continue; s += d; } const w = pontos[pontos.indexOf(q) + 1] ?? pontos[pontos.indexOf(q) - 1], [wx, wz] = w ? xz(w) : [x + 1, z], dl = Math.hypot(wx - x, wz - z) || 1; p.push([x, chao(x, z, q[2] ?? null, q[2] == null ? [(wx - x) / dl, (wz - z) / dl] : null) + 1.4, z, s]); }
      const n = p.map((_, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1; return [-(b[2] - a[2]) / d, (b[0] - a[0]) / d]; });
      for (let i = 1; i < p.length; i++) for (const [k, e] of [[i - 1, 1], [i - 1, -1], [i, 1], [i - 1, -1], [i, -1], [i, 1]]) { pos.push(p[k][0], p[k][1], p[k][2]); lado.push(n[k][0] * e, e, n[k][1] * e); cor.push(...rgb); fio.push(p[k][3], tracejado ? 1 : 0); }
    }
    fita.geometry.dispose();
    const g = (fita.geometry = new T.BufferGeometry());
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('lado', new T.Float32BufferAttribute(lado, 3)); g.setAttribute('cor', new T.Float32BufferAttribute(cor, 3)); g.setAttribute('fio', new T.Float32BufferAttribute(fio, 2));
    fita.visible = pos.length > 0;
    mapa.triggerRepaint();
  };
  // Quem faz o percurso, para a barra do tempo
  const viajante = new T.Mesh(new T.SphereGeometry(1, 20, 14), new T.MeshBasicMaterial({ color: '#ffffff', depthTest: false, transparent: true })), nucleo = new T.Mesh(viajante.geometry, new T.MeshBasicMaterial({ color: '#d6336c', depthTest: false, transparent: true }));
  viajante.renderOrder = 11; nucleo.renderOrder = 12; viajante.visible = nucleo.visible = false; cena.add(viajante, nucleo);
  const cada = [];
  let volta = 0;

  // Os números dos autocarros vão numa camada à parte, por cima dos nomes do mapa
  const cima = new T.Scene(), chegada = entradas([cena, cima], () => mapa?.triggerRepaint());
  const o = ml.MercatorCoordinate.fromLngLat(ORIGEM, 0), s = o.meterInMercatorCoordinateUnits();
  base.makeTranslation(o.x, o.y, 0).scale(new T.Vector3(s, -s, s)).multiply(new T.Matrix4().makeRotationX(Math.PI / 2));
  let compilado = false, sombra, rio, estado = { e: inicial, p: paleta };
  // Direção para o sol, com o norte para trás (z negativo)
  const dirDe = ({ alt, az }) => { const a = az * RAD, h = alt * RAD; return new T.Vector3(Math.sin(a) * Math.cos(h), Math.sin(h), -Math.cos(a) * Math.cos(h)); };
  const luz = (e, p) => {
    estado = { e, p, dir: dirDe(e) };
    pontes?.pintar(p);
    sol.position.copy(estado.dir); sol.intensity = 0.4 + 2 * e.sol * (1 - e.k); ceu.intensity = 0.75 + 1.05 * (1 - e.k);
    sol.color.set('#fff6e6').lerp(new T.Color('#ff9a4d'), e.quente * 0.8);
    bairro?.pintar(e, p.nevoa, estado.dir);
    rio?.pintar(e, p, estado.dir);
    sombra?.sol(estado.dir, e.sol * (1 - e.k * 0.8));
  };
  // Há água por perto? O meio do Douro, ponto a ponto, e o mar para lá da Foz
  const DOURO = [[-8.672, 41.1482], [-8.655, 41.1482], [-8.64, 41.1475], [-8.632, 41.1451], [-8.624, 41.1429], [-8.616, 41.1391], [-8.608, 41.1404], [-8.6, 41.1411], [-8.592, 41.1388], [-8.584, 41.1417], [-8.574, 41.1445]].map(xz);
  const aVista = () => { const [x, z] = xz(mapa.getCenter().toArray()), r = Math.min(2600, mpp() * Math.max(innerWidth, innerHeight) * 1.3) + 250; return x < -5600 || DOURO.some((p, i) => { const q = DOURO[i + 1]; if (!q) return false; const a = q[0] - p[0], b = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * a + (z - p[1]) * b) / (a * a + b * b))); return Math.hypot(p[0] + a * t - x, p[1] + b * t - z) < r; }); };
  luz(inicial, paleta);
  const camada = {
    id: 'monumentos', type: 'custom', renderingMode: '3d', luz,
    T, cena, cima, camara,
    placas: { id: 'placas', type: 'custom', renderingMode: '2d', render() { if (mapa.getZoom() < 10 || !cima.children.length) return; r3.resetState(); r3.render(cima, camara); } },
    xz, chao, mpp, cada, lnglat,
    pontesProntas(f) { if (pontes) f(); else esperam.push(f); },
    // A altura do terreno só se sabe depois de o mapa chegar lá, por isso repete no fim do voo
    fio(l) { linhas = l ?? []; if (!mapa) return; tracar(); if (linhas.length) mapa.once('idle', tracar); },
    viajar(p, cor) { viajante.visible = nucleo.visible = !!p; if (p) { const [x, z] = xz(p); viajante.position.set(x, chao(x, z, p[2] ?? null) + 2, z); nucleo.position.copy(viajante.position); if (cor) nucleo.material.color.set(cor); } mapa.triggerRepaint(); },
    // Mostra só o que existia nesse ano
    ano(y, lista) { anoAtual = [y, lista]; for (const h of lista) { const o = obras.get(h.id); if (o) o.grupo.visible = !(o.fora = y < h.ano || (h.ate && y >= h.ate)); } mapa?.triggerRepaint(); },
    // Que edifício está debaixo do dedo
    tocar(p) {
      const { clientWidth: w, clientHeight: h } = mapa.getCanvas(), inv = camara.projectionMatrix.clone().invert(), nx = (p.x / w) * 2 - 1, ny = 1 - (p.y / h) * 2;
      const a = new T.Vector3(nx, ny, -1).applyMatrix4(inv), d = new T.Vector3(nx, ny, 0.9).applyMatrix4(inv).sub(a).normalize(), raio = new T.Ray(a, d), v = new T.Vector3();
      let melhor = null, m = Infinity;
      for (const [id, o] of obras) if (o.feita && o.grupo.visible && !id.startsWith('ponte') && raio.intersectBox(o.caixa, v)) { const q = v.distanceTo(a); if (q < m) { m = q; melhor = id; } }
      return melhor;
    },
    // Visto de dentro de um autocarro: sem placas no ar e com a névoa mais longe
    dentro(sim) { cima.visible = !sim; fita.material.visible = !sim; bairro.longe(sim ? 9 : 1); mapa.triggerRepaint(); },
    limpo(sim) { cima.visible = !sim; fita.material.visible = !sim; mapa.triggerRepaint(); },
    plano(v) { plano = v; bairro.plano(v); sombra.leve(v || leve); rio.leve(v || leve); sombra.velho(); tracar(); mapa.triggerRepaint(); },
    pronta: () => compilado,
    leve(v) { leve = v; v ||= plano; sombra.leve(v); rio.leve(v); mapa.triggerRepaint(); },
    candeeiros(v) { bairro?.candeeiros(v); mapa?.triggerRepaint(); },
    estacao(v) { bairro?.estacao(v); mapa?.triggerRepaint(); },
    ruas: () => bairro?.ruas() ?? [], vias: () => bairro?.vias() ?? [],
    casas: () => bairro?.quantos() ?? 0,
    onAdd(m, gl) { mapa = m; r3 = new T.WebGLRenderer({ canvas: m.getCanvas(), context: gl, antialias: true }); r3.autoClear = false; r3.debug.checkShaderErrors = location.search === '?erros'; sombra = sombras(T, m, camada, cena, { movel }); bairro = casas(T, m, cena, { ox: o.x, oy: o.y, s }, { luz: estado, nevoa: estado.p.nevoa, movel, sombra, plano }); rio = agua(T, m, cena, { movel, calmo: matchMedia('(prefers-reduced-motion: reduce)'), sombra }); luz(estado.e, estado.p);
      // Os programas da placa gráfica preparam-se à parte, sem prender a página
      const forma = molde(T);
      const amostras = [mat('#fff'), mat('#fff', { side: T.DoubleSide }), mat('#fff', { side: T.DoubleSide, flatShading: true }), mat('#fff', { vertexColors: true })].map((x) => { const a = new T.Mesh(forma, x); a.visible = false; cena.add(a); return a; });
      amostras.push(...[amostras[0], amostras[3]].map((a) => { const i = new T.InstancedMesh(forma, a.material, 1); i.setColorAt(0, new T.Color()); i.visible = false; cena.add(i); return i; }));
      chegada.ligar();
      const pronto = () => { if (compilado) return; compilado = true; m.triggerRepaint(); };
      r3.resetState(); Promise.all([r3.compileAsync(cena, camara), sombra.preparar(r3)]).then(pronto, pronto); r3.resetState(); setTimeout(pronto, 4000);
    },
    render(gl, a) {
      if (!compilado || mapa.getZoom() < 10) return;
      bairro.antes(a.defaultProjectionData.mainMatrix);
      // O que já está dentro da névoa não se desenha: ficava a flutuar e gastava bateria
      const M = a.defaultProjectionData.mainMatrix, fundo = Math.max(1700, bairro.alcance() * 6);
      for (const [id, q] of obras) if (q.c && !id.startsWith('ponte')) { const p = (q.meio ??= q.caixa.getCenter(new T.Vector3()).applyMatrix4(base)); q.grupo.visible = !plano && !q.fora && M[3] * p.x + M[7] * p.y + M[11] * p.z + M[15] < fundo; }
      if (!plano && mapa.getZoom() >= 12.5) procurar();
      camara.projectionMatrix.fromArray(a.defaultProjectionData.mainMatrix).multiply(base);
      const e = mpp();
      fita.material.uniforms.meia.value = Math.max(1.3, e * 2.6); fita.material.uniforms.passo.value = Math.max(9, e * 13);
      viajante.scale.setScalar(Math.max(4, e * 10)); nucleo.scale.setScalar(Math.max(2.8, e * 7));
      // Enquanto o mapa se mexe no telemóvel, a vida da cidade reparte-se pelas imagens para não o travar
      volta++;
      if (movel && mapa.isMoving() && !mapa.isZooming()) cada.forEach((f, i) => { if ((volta + i) % 3 === 0) f(e); }); else for (const f of cada) f(e);
      rio.antes(camara, !plano && aVista());
      // De longe só se veem as placas dos números
      if (mapa.getZoom() < 12.5) return;
      if (perto) perto.visible = !plano && mapa.getZoom() >= 14;
      r3.resetState();
      if (!plano) { sombra.desenhar(r3); r3.render(cena, camara); return; }
      // Mapa plano: água, luzes e estátuas ficam de fora, só andam os transportes
      const fora = cena.children.filter((o) => o.visible && (o.userData.enfeite || o.userData.sombra));
      for (const o of fora) o.visible = false;
      r3.render(cena, camara);
      for (const o of fora) o.visible = true;
    },
    // O retrato para as sombras faz-se antes de o mapa começar a desenhar
    prerender(gl, a) {
      if (compilado) { r3.resetState(); chegada.preparar(r3, camara); r3.resetState(); }
      if (!compilado || plano || mapa.getZoom() < 14) return;
      r3.resetState(); sombra.retratar(r3);
      rio.refletir(r3, camara, new T.Matrix4().fromArray(a.defaultProjectionData.mainMatrix).multiply(base), aVista());
      r3.resetState();
    },
  };
  return camada;
}
