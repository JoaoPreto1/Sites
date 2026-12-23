// A vida nas ruas, só quando se está perto: gente a passar, carros estacionados, esplanadas e bancos.
// É tudo ilustrativo. Os sítios vêm do mapa: passeios, ruas de peões, praças e caminhos dos jardins.
const PESSOA = 0, CARRO = 1, MESA = 2, BANCO = 3, LARGURA = 8;
const ROUPA = ['#c8503f', '#2f6f9f', '#e9e2d2', '#3d4650', '#d9a441', '#5f8a5a', '#8d6fa8', '#f4f4f0', '#7c4a38', '#c98fa0', '#4a90a4', '#26313b'];
const PINTURA = ['#f2f2ef', '#d8dadc', '#9ea4a8', '#3f454b', '#1f2327', '#8f2f2b', '#2d4f77', '#b9b2a2', '#f2f2ef', '#6e767c'];
const PANOS = ['#f3ead6', '#b7433a', '#2f6a57', '#f3ead6', '#d8903d'], CHUVA = ['#26313b', '#8f2f2b', '#2d4f77', '#26313b', '#d9a441', '#4b6b57'];

import { gente as quantaGente } from '/js/movimento.js';
// A zona dos bares, à volta das Galerias de Paris, em metros a partir da origem do mapa
const NOITE = { lng: -8.6146, lat: 41.1476, raio: 230 };

export function ruas(camada, mapa, { movel, calmo, luz }) {
  const { T, cena, xz } = camada, rgb = (h) => [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2);
  const juntar = (partes) => {
    const p = [], n = [], c = [];
    for (const [g0, cor] of partes) { const g = g0.index ? g0.toNonIndexed() : g0; p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); for (let i = 0; i < g.attributes.position.count; i++) c.push(...cor); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); return g;
  };
  const cubo = (x, y, z, a, b, c) => new T.BoxGeometry(a, b, c).translate(x, y, z), rolo = (x, y, z, r1, r2, h, n = 7) => new T.CylinderGeometry(r1, r2, h, n).translate(x, y, z), bola = (x, y, z, r) => new T.SphereGeometry(r, 8, 6).translate(x, y, z);
  const TUDO = [1, 1, 1], escuro = rgb('#2b3036'), vidro = rgb('#46555f'), madeira = rgb('#9a6b43'), ferro = rgb('#3a4144'), claro = rgb('#efe9dc');
  // O que é branco recebe a cor de cada um
  const pessoa = juntar([[rolo(-0.1, 0.42, 0, 0.09, 0.08, 0.84, 5), escuro], [rolo(0.1, 0.42, 0, 0.09, 0.08, 0.84, 5), escuro], [rolo(0, 1.13, 0, 0.17, 0.22, 0.66), TUDO], [rolo(-0.25, 1.1, 0, 0.055, 0.05, 0.6, 5), TUDO], [rolo(0.25, 1.1, 0, 0.055, 0.05, 0.6, 5), TUDO]]);
  const cabeca = juntar([[bola(0, 1.62, 0, 0.13), rgb('#c98f6c')], [new T.SphereGeometry(0.142, 8, 5, 0, Math.PI * 2, 0, 1.45).translate(-0.02, 1.64, 0), rgb('#3a2a20')]]);
  const guarda = juntar([[new T.ConeGeometry(0.62, 0.3, 8, 1, true).translate(0, 2.16, 0), TUDO], [rolo(0, 1.75, 0, 0.012, 0.012, 0.8, 4), escuro]]);
  const perfil = (pts, meia) => { const f = new T.Shape(); pts.forEach(([x, y], i) => (i ? f.lineTo(x, y) : f.moveTo(x, y))); return new T.ExtrudeGeometry(f, { depth: meia * 2, bevelEnabled: false }).translate(0, 0, -meia); };
  const carro = juntar([
    [perfil([[-2.05, 0.3], [2.05, 0.3], [2.1, 0.66], [1.95, 0.8], [1, 0.92], [-1.95, 0.95], [-2.1, 0.7]], 0.86), TUDO], [perfil([[-1.75, 0.94], [1.05, 0.92], [0.3, 1.42], [-1.25, 1.44]], 0.72), vidro], [cubo(-0.45, 1.45, 0, 1.6, 0.06, 1.38), TUDO], [cubo(-0.32, 1.17, 0, 0.09, 0.5, 1.47), TUDO],
    ...[-1.28, 1.28].flatMap((x) => [-0.78, 0.78].map((z) => [new T.CylinderGeometry(0.31, 0.31, 0.2, 10).rotateX(Math.PI / 2).translate(x, 0.31, z), escuro])), ...[-0.6, 0.6].flatMap((z) => [[cubo(2.06, 0.66, z, 0.08, 0.13, 0.3), claro], [cubo(-2.06, 0.72, z, 0.08, 0.13, 0.3), rgb('#a8322a')]]),
  ]);
  const cadeira = (x, z) => [[cubo(x, 0.45, z, 0.4, 0.05, 0.4), madeira], [cubo(x + Math.sign(x) * 0.19, 0.7, z, 0.04, 0.48, 0.4), madeira], ...[-0.17, 0.17].flatMap((a) => [-0.17, 0.17].map((b) => [cubo(x + a, 0.22, z + b, 0.035, 0.45, 0.035), ferro]))];
  const mesa = juntar([[rolo(0, 0.73, 0, 0.42, 0.42, 0.04, 12), claro], [rolo(0, 0.36, 0, 0.03, 0.03, 0.72, 5), ferro], [rolo(0, 0.02, 0, 0.24, 0.26, 0.04, 8), ferro], ...cadeira(-0.75, 0), ...cadeira(0.75, 0), [rolo(0, 1.35, 0, 0.03, 0.03, 2.3, 5), claro], [new T.ConeGeometry(1.55, 0.55, 8, 1, true).translate(0, 2.55, 0), TUDO]]);
  const banco = juntar([...[-0.14, 0, 0.14].map((z) => [cubo(0, 0.46, z, 1.7, 0.05, 0.11), madeira]), ...[0.66, 0.84].map((y) => [cubo(0, y, -0.24, 1.7, 0.11, 0.04), madeira]), ...[-0.7, 0.7].flatMap((x) => [[cubo(x, 0.23, 0, 0.06, 0.46, 0.42), ferro], [cubo(x, 0.66, -0.26, 0.06, 0.5, 0.05), ferro]])]);

  const MAX = movel ? { g: 150, c: 110, m: 40, b: 40 } : { g: 520, c: 380, m: 130, b: 110 }, material = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
  const monte = (g, n) => { const o = new T.InstancedMesh(g, material, n); o.frustumCulled = false; o.count = 0; o.userData.reflete = true; o.instanceMatrix.setUsage(T.DynamicDrawUsage); cena.add(o); return o; };
  const gente = monte(pessoa, MAX.g), cabecas = monte(cabeca, MAX.g), chapeus = monte(guarda, MAX.g), carros = monte(carro, MAX.c), mesas = monte(mesa, MAX.m), bancos = monte(banco, MAX.b), todos = [gente, cabecas, chapeus, carros, mesas, bancos];
  const mat = new T.Matrix4(), pos = new T.Vector3(), quat = new T.Quaternion(), esc = new T.Vector3(1, 1, 1), eul = new T.Euler(0, 0, 0, 'YZX'), tinta = new T.Color();
  const por = (o, n, x, y, z, r, inclina = 0) => { mat.compose(pos.set(x, y, z), quat.setFromEuler(eul.set(0, r, inclina)), esc); o.setMatrixAt(n, mat); }, cor = (o, n, lista, h) => o.setColorAt(n, tinta.set(lista[Math.floor(h * 997) % lista.length]));
  let visivel = true, feito = null, quem = [], relogio;

  function escolher(x, z, raio, e) {
    const l = [[], [], [], []], r2 = raio * raio;
    for (const a of camada.ruas()) for (let i = 0; i < a.length; i += LARGURA) { const d = (a[i + 1] - x) ** 2 + (a[i + 3] - z) ** 2; if (d < r2) l[a[i]].push([d, a, i]); }
    const pouca = quantaGente(e), bares = quantaGente({ ...e, noitada: true }), [nx, nz] = xz([NOITE.lng, NOITE.lat]), junto = (t, n) => (l[t].length > n ? l[t].sort((a, b) => a[0] - b[0]).slice(0, n) : l[t]);
    quem = junto(PESSOA, MAX.g).filter(([, a, i]) => (a[i + 7] * 7.3) % 1 < (Math.hypot(a[i + 1] - nx, a[i + 3] - nz) < NOITE.raio ? bares : pouca)).map(([, a, i]) => a.subarray(i, i + LARGURA));
    quem.forEach((p, i) => cor(gente, i, ROUPA, p[7])); quem.forEach((p, i) => cor(chapeus, i, CHUVA, p[7]));
    for (const [t, o, n, cores] of [[CARRO, carros, MAX.c, PINTURA], [MESA, mesas, MAX.m, PANOS], [BANCO, bancos, MAX.b, null]]) {
      const s = junto(t, n); s.forEach(([, a, i], k) => { por(o, k, a[i + 1], a[i + 2], a[i + 3], a[i + 4], a[i + 5]); if (cores) cor(o, k, cores, a[i + 7]); });
      o.count = s.length;
    }
    for (const o of todos) { o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; }
  }
  camada.cada.push((mpp) => {
    const ha = visivel && mapa.getZoom() >= 16.2;
    for (const o of todos) o.visible = ha;
    clearTimeout(relogio);
    if (!ha) { feito = null; return; }
    const [cx, cz] = xz(mapa.getCenter().toArray()), rad = (mapa.getBearing() * Math.PI) / 180, raio = Math.min(movel ? 260 : 460, 90 + mpp * Math.max(innerWidth, innerHeight) * 0.8), avanca = raio * 0.35 * Math.sin((mapa.getPitch() * Math.PI) / 180), x = cx + Math.sin(rad) * avanca, z = cz - Math.cos(rad) * avanca, e = luz(), versao = camada.ruas().length, cheio = Math.round(quantaGente(e) * 12);
    if (!feito || Math.hypot(feito.x - x, feito.z - z) > raio * 0.15 || Math.abs(feito.raio / raio - 1) > 0.2 || feito.versao !== versao || feito.cheio !== cheio) { escolher(x, z, raio, e); feito = { x, z, raio, versao, cheio }; }
    // Cada pessoa anda para lá e para cá no seu bocado de passeio
    const t = calmo.matches ? 0 : performance.now() / 1000, chove = e.chuva > 0;
    quem.forEach((p, i) => {
      const dx = p[4] - p[1], dz = p[6] - p[3], c = Math.hypot(dx, dz) || 1, v = (0.9 + p[7] * 0.6) / c, f = (t * v + p[7] * 13) % 2, ida = f < 1, k = ida ? f : 2 - f, passo = c > 1.5 ? Math.abs(Math.sin(t * 6 + p[7] * 40)) * 0.05 : 0;
      por(gente, i, p[1] + dx * k, p[2] + (p[5] - p[2]) * k + passo, p[3] + dz * k, Math.atan2(-dz, dx) + (ida ? 0 : Math.PI)); cabecas.setMatrixAt(i, mat); if (chove) chapeus.setMatrixAt(i, mat);
    });
    gente.count = cabecas.count = quem.length; chapeus.count = chove ? quem.length : 0;
    gente.instanceMatrix.needsUpdate = cabecas.instanceMatrix.needsUpdate = chapeus.instanceMatrix.needsUpdate = true;
    if (quem.length && !calmo.matches && !document.hidden) relogio = setTimeout(() => mapa.triggerRepaint(), movel ? 66 : 33);
  });
  return { carro, ver(v) { visivel = v; mapa.triggerRepaint(); }, quantos: () => ({ gente: quem.length, carros: carros.count, mesas: mesas.count, bancos: bancos.count }) };
}
