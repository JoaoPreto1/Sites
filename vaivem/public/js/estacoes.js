// A estação do ano: que folhas têm as árvores e, em dezembro, as luzes de Natal nos Aliados.
export const PRIMAVERA = 0, VERAO = 1, OUTONO = 2, INVERNO = 3;
import { acordar } from './acordar.js';
export function estacaoDe(data) { const n = (data.getMonth() + 1) * 100 + data.getDate(); return n >= 1221 || n < 320 ? INVERNO : n < 621 ? PRIMAVERA : n < 922 ? VERAO : OUTONO; }
/** As luzes acendem de 1 de dezembro ao Dia de Reis. */
export const eNatal = (data) => data.getMonth() === 11 || (data.getMonth() === 0 && data.getDate() <= 6);

// O eixo da avenida, da Praça da Liberdade até à frente da Câmara. As luzes são ilustrativas.
const BAIXO = [-8.61133, 41.14650], CIMA = [-8.61088, 41.14905], PINHEIRO = [-8.61083, 41.14930];
export function natal(camada, mapa, { luz, calmo }) {
  const { T, cena, xz, chao } = camada, pontos = [], grupo = new T.Group();
  const [ax, az] = xz(BAIXO), [bx, bz] = xz(CIMA), comp = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / comp, dz = (bz - az) / comp, nx = -dz, nz = dx;
  const OURO = [1, 0.8, 0.42], BRANCO = [1, 0.95, 0.86], VERMELHO = [1, 0.22, 0.18], AZUL = [0.5, 0.78, 1], VERDE = [0.35, 0.95, 0.5];
  // Grinaldas de um lado ao outro, com uma estrela a meio
  for (let s = 18; s < comp - 10; s += 32) {
    const x = ax + dx * s, z = az + dz * s, y = chao(x, z), meia = 21;
    for (let i = -24; i <= 24; i++) { const t = i / 24, q = Math.abs(t) * 2 % 1; pontos.push([x + nx * t * meia, y + 11.5 - 3 * (4 * q * (1 - q)), z + nz * t * meia, i % 6 ? OURO : BRANCO, i % 6 ? 0.42 : 0.6]); }
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, r = i % 2 ? 0.8 : 2; pontos.push([x + nx * Math.sin(a) * r, y + 13.4 + Math.cos(a) * r, z + nz * Math.sin(a) * r, BRANCO, 0.5]); }
  }
  // A árvore grande em frente à Câmara
  const [px, pz] = xz(PINHEIRO), py = chao(px, pz), ALTO = 26, RAIO = 6.2;
  const cone = new T.Mesh(new T.ConeGeometry(RAIO * 0.94, ALTO, 20, 1), new T.MeshLambertMaterial({ color: '#1f5a3a' })); cone.position.set(px, py + ALTO / 2 + 1, pz); grupo.add(cone);
  for (let i = 0; i < 420; i++) { const h = 1 - Math.sqrt(1 - i / 420), a = i * 2.39996, r = RAIO * (1 - h); pontos.push([px + Math.cos(a) * r, py + 1 + h * ALTO, pz + Math.sin(a) * r, [OURO, OURO, BRANCO, VERMELHO, OURO, AZUL, VERDE][i % 7], 0.42]); }
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, r = i % 2 ? 0.6 : 1.6; pontos.push([px + nx * Math.sin(a) * r, py + ALTO + 2 + Math.cos(a) * r, pz + nz * Math.sin(a) * r, BRANCO, 0.9]); }

  const g = new T.InstancedBufferGeometry(), n = pontos.length;
  g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  g.setAttribute('sitio', new T.InstancedBufferAttribute(new Float32Array(pontos.flatMap((p) => p.slice(0, 3))), 3));
  g.setAttribute('tinta', new T.InstancedBufferAttribute(new Float32Array(pontos.flatMap((p) => [...p[3], p[4]])), 4));
  g.instanceCount = n;
  const u = { hora: { value: 0 }, noite: { value: 0 }, lado: { value: 1 } };
  const luzes = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: u,
    vertexShader: 'attribute vec3 sitio; attribute vec4 tinta; uniform float lado, hora, noite; varying vec2 vC; varying vec3 vT; void main() { vC = position.xy; float f = sitio.x * 1.7 + sitio.z * 2.3; vT = tinta.rgb * (.72 + .28 * sin(hora * 2.2 + f)); vec4 p = projectionMatrix * vec4(sitio, 1.); vec4 r = projectionMatrix * vec4(sitio + vec3(0., 1., 0.), 1.); float m = max(length(r.xy / r.w - p.xy / p.w), .0024); p.xy += position.xy * vec2(lado, 1.) * m * tinta.a * mix(.6, 3., noite) * p.w; gl_Position = p; }',
    fragmentShader: 'uniform float noite; varying vec2 vC; varying vec3 vT; void main() { float d = 1. - min(1., length(vC)); gl_FragColor = vec4(vT * mix(d * .7, d * d * 1.1 + smoothstep(.62, .85, d), noite), 1.); }' }));
  luzes.frustumCulled = false; luzes.renderOrder = 6; grupo.add(luzes); grupo.visible = false; grupo.userData.enfeite = true; cena.add(grupo);
  let ligado = false;
  camada.cada.push(() => {
    const [cx, cz] = xz(mapa.getCenter().toArray());
    grupo.visible = ligado && mapa.getZoom() > 14.2 && Math.hypot(cx - px, cz - pz) < 2200;
    if (!grupo.visible) return;
    const c = mapa.getCanvas(); u.lado.value = c.clientHeight / c.clientWidth; u.noite.value = luz().k; u.hora.value = calmo.matches ? 0 : (performance.now() / 1000) % 1000;
    if (!calmo.matches && !document.hidden) acordar(mapa, 80);
  });
  return { ver(v) { ligado = v; mapa.triggerRepaint(); } };
}
