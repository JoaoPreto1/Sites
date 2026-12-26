import * as THREE from 'three';
import { R, V, semear, tela, limitar } from './util.js';
import { obstaculo } from './mapa.js';
import { Obra, erguer, mesa, cilindro } from './obra.js';
import { cabeca } from './corpo.js';
import { Avesso } from './monstros.js';

// Nível 2. O Avesso não vê: ouve. Aqui a vela não te denuncia, os teus passos sim.
export const CAVES = {
  salas: {
    escada: { x0: -2, x1: 2, z0: 0, z1: 5, alto: 3.2 }, cozinha: { x0: -6, x1: 6, z0: -12, z1: -0.4, alto: 4.2 }, despensa: { x0: 6.4, x1: 13, z0: -12, z1: -0.4, alto: 3 }, lavandaria: { x0: -13, x1: -6.4, z0: -12, z1: -0.4, alto: 3.2 },
    passagem: { x0: -1.6, x1: 1.6, z0: -24, z1: -12.4, alto: 2.9 }, adega: { x0: 2, x1: 16, z0: -24, z1: -12.4, alto: 3.7 }, cisterna: { x0: -16, x1: -2, z0: -24, z1: -12.4, alto: 4.6 },
    tunel: { x0: -1.6, x1: 1.6, z0: -36, z1: -24.4, alto: 3 }, carvoaria: { x0: 2, x1: 13, z0: -35, z1: -24.4, alto: 3.2 }, fornalha: { x0: -14, x1: -2, z0: -35, z1: -24.4, alto: 4.4 },
  },
  portas: [
    { x0: -0.9, x1: 0.9, z0: -0.4, z1: 0, eixo: 'z', alto: 2.4 }, { x0: 6, x1: 6.4, z0: -7.2, z1: -5.6, eixo: 'x', alto: 2.4 }, { x0: -6.4, x1: -6, z0: -7.2, z1: -5.6, eixo: 'x', alto: 2.4 }, { x0: -0.9, x1: 0.9, z0: -12.4, z1: -12, eixo: 'z', alto: 2.4 },
    { x0: 8.8, x1: 10.4, z0: -12.4, z1: -12, eixo: 'z', alto: 2.4 }, { x0: -10.4, x1: -8.8, z0: -12.4, z1: -12, eixo: 'z', alto: 2.4 }, { x0: 1.6, x1: 2, z0: -18.9, z1: -17.3, eixo: 'x', alto: 2.4 }, { x0: -2, x1: -1.6, z0: -18.9, z1: -17.3, eixo: 'x', alto: 2.4 },
    { x0: -0.9, x1: 0.9, z0: -24.4, z1: -24, eixo: 'z', alto: 2.4 }, { x0: 2.4, x1: 4, z0: -24.4, z1: -24, eixo: 'z', alto: 2.4 }, { x0: -8.8, x1: -7.2, z0: -24.4, z1: -24, eixo: 'z', alto: 2.4 }, { x0: 1.6, x1: 2, z0: -30.6, z1: -29, eixo: 'x', alto: 2.4 }, { x0: -2, x1: -1.6, z0: -30.6, z1: -29, eixo: 'x', alto: 2.4 },
  ],
  trancadas: [
    { id: 'carvoariaN', x: 3.2, z: -24.2, x0: 2.4, x1: 4, z0: -24.35, z1: -24.05, eixo: 'z' }, { id: 'carvoariaO', x: 1.8, z: -29.8, x0: 1.65, x1: 1.95, z0: -30.6, z1: -29, eixo: 'x' },
  ],
  limites: [-16.4, -36.4, 94, 120],
};
const NOMES = { escada: 'escadas', cozinha: 'cozinha', despensa: 'despensa', lavandaria: 'lavandaria', passagem: 'passagem', adega: 'adega', cisterna: 'cisterna', tunel: 'túnel', carvoaria: 'carvoaria', fornalha: 'fornalha' };

export const PIPAS = [[5.6, 1748], [7.45, 1752], [9.3, 1755], [11.15, 1757], [13, 1761], [14.85, 1770]].map(([x, ano]) => ({ id: `pipa${ano}`, ano, pos: [x, 1.0, -22.05] }));
export const ANO_CERTO = 1757;
export const RODAS = { adega: [15.75, 1.2, -14.4], fornalha: [-13.75, 1.2, -33], carvoaria: [12.75, 1.2, -33.2] };
export const TEMPO_RODA = 7;
// Um destes sítios tem o cabo de ferro. Os outros têm loiça, ou nada
export const SITIOS = {
  tina: { pos: [-11.9, 0.8, -9.2], acao: 'Meter a mão na tina', charada: 'Onde se lavava o sangue das toalhas.' }, forno: { pos: [-4.6, 0.95, -10.75], acao: 'Procurar nas cinzas do forno', charada: 'Onde o pão se fazia preto.' }, sal: { pos: [12.5, 0.6, -2], acao: 'Remexer a arca do sal', charada: 'No meio do que não apodrece.' },
  carrinho: { pos: [-3.6, 0.55, -25.6], acao: 'Procurar no carrinho', charada: 'Tem uma roda e só levava uma pessoa de cada vez.' }, balde: { pos: [-14.9, 0.35, -13.5], acao: 'Procurar no balde', charada: 'Desceu à água muitas vezes. Da última, veio pesado.' },
};
export const ARMARIOS = { a1: [5.62, -10.4, -1, 0], a2: [12.62, -10.2, -1, 0], a3: [-12.62, -3, 1, 0], a4: [2.42, -13.6, 1, 0], a5: [-2.42, -22.6, -1, 0], a6: [-2.42, -33.8, -1, 0], a7: [2.42, -33.8, 1, 0] };
export const LOICA = [[-1.6, 0.96, -5.2], [1.4, 0.96, -6.6], [8, 1.02, -0.75], [11, 1.02, -0.75], [-7.2, 0.02, -10.8], [6.4, 0.02, -13.2], [-5.2, 0.02, -13.1], [-0.9, 0.02, -23.2], [-9, 0.02, -26], [1, 0.02, -34.6]];
export const CACOS = [[0, -9.6, 1.1], [7.3, -6.4, 0.8], [-7.4, -6.3, 0.8], [0.2, -15.6, 1], [4.6, -18, 1.1], [-3.4, -17, 1], [9.6, -13.6, 0.9], [-8, -26, 1], [0, -27.4, 0.9], [-9.4, -13.4, 0.8]];
export const DOCS = {
  aviso: { titulo: 'Recado na parede das escadas', pos: [1.6, 0.5, 2], texto: ['A quem descer:', 'Ele não tem olhos que sirvam. A cabeça está ao contrário e ouve por três.', 'Anda devagar. Não pises a loiça partida. Se ele vier, atira um prato para longe e não respires.', 'O portão do fundo tem três contrapesos. Cada um tem a sua roda, e as rodas chiam.'] },
  cozinheira: { titulo: 'Caderno da cozinheira', pos: [0.4, 0.955, -5.4], texto: ['A menina Rosa fez hoje quatro anos. Nasceu dois anos depois do grande tremor de terra, que foi em 1755. Aqui em baixo ainda se vê a racha.', 'O mestre pediu-me outra vez cinza de osso para o vidrado. Eu disse que não havia. Ele disse que se arranjava.'] },
  tanoeiro: { titulo: 'Conta do tanoeiro', pos: [3, 0.02, -20.6], texto: ['A chave da carvoaria fica dentro de uma pipa, como o mestre mandou. É a do ano em que a menina nasceu.', 'Bate-se com os nós dos dedos e a certa soa a oca. Nas outras não batas: ele ouve-as todas.'] },
  fornadas: { titulo: 'Registo das fornadas', pos: [-6.2, 0.02, -26.1], memoria: true, texto: ['Fornada 9: a gaiola. Boa cor. Fornada 10: a rosa. Fornada 11: o leque.', 'Fornada 12: o ajudante. Entrou pelo próprio pé, mas a porta emperrou e ele quis sair. Partiu-se todo por dentro e ficou virado do avesso.', 'Não o meti na parede. Deixei-o cá em baixo.'] },
  baltasar: { titulo: 'Papel dobrado muitas vezes', pos: [10.6, 0.02, -26.2], memoria: true, texto: ['Chamo-me Baltasar. Escrevo para não me esquecer.', 'Chamo-me Baltasar. Fui eu que moí as tintas. Chamo-me Baltasar.', 'O resto da folha tem só riscos.'] },
};
const JUNTAS = { adega: 'da adega', fornalha: 'da fornalha', carvoaria: 'da carvoaria' };
const feitas = (S) => Object.keys(RODAS).filter((k) => S.rodas[k] >= TEMPO_RODA).length;

const missoes = (S, N) => {
  const roda = (k, antes) => ({ titulo: `Roda a manivela ${JUNTAS[k]}`, livre: true, salas: [k], feita: S.rodas[k] >= TEMPO_RODA, dica: antes ?? (S.rodas[k] ? `Vai a ${Math.round((S.rodas[k] / TEMPO_RODA) * 100)}%. Podes parar, esconder-te e voltar.` : 'Faz muito barulho. Vê primeiro onde fica o armário mais perto.') });
  const e = SITIOS[S.cabo], porta = S.abertas.length > 0;
  return [
    { titulo: 'Encontra o cabo de ferro', feita: S.temCabo, dica: `As rodas não giram sem ele. «${e.charada}»${N?.D.ajuda ? ` (${{ tina: 'lavandaria', forno: 'cozinha', sal: 'despensa', carrinho: 'fornalha', balde: 'cisterna' }[S.cabo]})` : ''}`, salas: [] },
    roda('adega'), roda('fornalha'),
    { titulo: 'Abre a carvoaria', livre: true, feita: porta, salas: S.chave ? ['carvoaria'] : ['adega'], dica: S.chave ? 'Tens a chave. Há uma porta na adega e outra no túnel.' : S.docs.includes('tanoeiro') ? (S.docs.includes('cozinheira') ? 'Bate na pipa do ano em que a menina nasceu. As contas estão no caderno da cozinheira.' : 'Está na pipa do ano em que a menina nasceu. Alguém na cozinha deve saber que ano foi.') : 'A chave ficou escondida na adega. O tanoeiro deixou lá uma conta.' },
    roda('carvoaria', porta ? null : 'Está atrás da porta trancada.'),
    { titulo: 'Foge pelo portão', feita: !!S.feito, salas: ['tunel'], dica: 'O portão está aberto, ao fundo do túnel. Já não vale a pena andar devagar: corre.' },
  ];
};

const construir = async (N) => {
  const { cena, M } = N; semear(303); const o = new Obra(), C = o.caixa.bind(o), P = (x, z, w, d, alto) => obstaculo(x - w / 2, x + w / 2, z - d / 2, z + d / 2, alto);
  erguer(o, M, (k) => ({ parede: { cozinha: M.gesso, lavandaria: M.gesso, escada: M.gesso, fornalha: M.tijolo, carvoaria: M.tijolo, adega: M.tijolo, despensa: M.gesso }[k] ?? M.pedra, chao: M.laje, teto: M.pedra, arcos: ['adega', 'cisterna', 'passagem', 'tunel', 'fornalha'].includes(k) ? M.pedra : null }));
  // Escadas por onde desceste, com a porta fechada lá em cima
  for (let i = 0; i < 9; i++) C('casa', M.pedra, 3.6, 0.2 * (i + 1), 0.24, 0, 0.1 * (i + 1), 3.1 + i * 0.22); obstaculo(-2, 2, 3, 5, false); C('casa', M.madeira, 1.6, 1.5, 0.1, 0, 2.5, 4.93); C('casa', M.movel, 0.5, 0.48, 0.5, 1.6, 0.24, 2); P(1.6, 2, 0.5, 0.5, false);
  // Cozinha: mesa comprida, lareira com o caldeirão, tachos de cobre e ganchos
  mesa(o, M.movel, 0, -5.9, 5, 1.5, 0.95); for (let i = 0; i < 9; i++) cilindro(o, i % 3 ? M.loica : M.cobre, 0.07, 0.1, 0.05, -2 + i * 0.5 + R(-0.1, 0.1), 0.95, -6 + R(-0.45, 0.45));
  C('casa', M.pedra, 4, 0.8, 1.2, -4, 0.4, -11.4); C('casa', M.pedra, 0.4, 2.4, 1.2, -5.8, 1.2, -11.4); C('casa', M.pedra, 0.4, 2.4, 1.2, -2.2, 1.2, -11.4); C('casa', M.pedra, 4.2, 1.8, 1.3, -4, 3.3, -11.35); C('casa', M.preto, 3.2, 1.6, 0.06, -4, 1.6, -11.95); obstaculo(-6, -2, -12, -10.8); o.forma('casa', M.preto, new THREE.SphereGeometry(0.34, 22, 14, 0, 7, 0.9, 2.3), -3.3, 1.35, -11.4); C('casa', M.ferro, 0.02, 1.4, 0.02, -3.3, 2, -11.4); for (let i = 0; i < 26; i++) C('casa', i % 3 ? M.carvao : M.brasa, 0.12, 0.07, 0.1, -3.3 + R(-0.45, 0.45), 0.84 + R(0.05), -11.4 + R(-0.25, 0.25), { ry: R(3) });
  C('casa', M.ferro, 3.6, 0.05, 0.05, 0, 3, -5.9); for (const x of [-1.7, 1.7]) C('casa', M.ferro, 0.03, 1.2, 0.03, x, 3.6, -5.9); for (let i = 0; i < 9; i++) { const x = -1.6 + i * 0.4, l = R(0.2, 0.5); C('casa', M.ferro, 0.014, l, 0.014, x, 3 - l / 2, -5.9); if (i % 2) cilindro(o, M.cobre, R(0.1, 0.17), 0.18, 0.16, x, 2.86 - l, -5.9); else o.forma('casa', M.ferro, new THREE.TorusGeometry(0.06, 0.01, 6, 14, 4.4), x, 2.95 - l, -5.9); }
  for (const [x, z] of [[4.2, -0.75], [-4.2, -0.75], [8, -0.75], [11, -0.75]]) { C('casa', M.movel, 2.4, 1, 0.6, x, 0.5, z); C('casa', M.movel, 2.4, 0.05, 0.4, x, 1.6, z + 0.1); C('casa', M.movel, 2.4, 0.05, 0.4, x, 2.1, z + 0.1); obstaculo(x - 1.2, x + 1.2, -1.05, -0.4, false); for (let i = 0; i < 12; i++) { const y = i % 2 ? 1.625 : 2.125; cilindro(o, [M.barro, M.loica, M.cobre, M.garrafa][R(4) | 0], R(0.05, 0.09), R(0.04, 0.1), R(0.12, 0.26), x - 1 + i * 0.18, y, z + 0.1); } }
  // Despensa: arcas, sacos, prateleiras altas e quartos de carne
  C('casa', M.movel, 0.9, 0.55, 1.8, 12.5, 0.28, -2.2); obstaculo(12.05, 13, -3.1, -1.3, false); for (const z of [-5, -8.2]) { for (const y of [0.4, 1.1, 1.8, 2.5]) C('casa', M.movel, 0.55, 0.05, 2.6, 12.7, y, z); for (const k of [-1.3, 1.3]) C('casa', M.movel, 0.55, 2.7, 0.07, 12.7, 1.35, z + k); obstaculo(12.4, 13, z - 1.35, z + 1.35); for (let i = 0; i < 30; i++) cilindro(o, [M.barro, M.garrafa, M.loica][R(3) | 0], R(0.05, 0.1), R(0.04, 0.08), R(0.15, 0.32), 12.7, [0.425, 1.125, 1.825][i % 3], z - 1.15 + ((i / 3) | 0) * 0.25); }
  for (const [x, z] of [[7, -10.9], [7.6, -11.3], [6.9, -11.5]]) o.forma('casa', M.pano, new THREE.SphereGeometry(0.42, 18, 12).scale(1, 1.1, 0.9), x, 0.36, z); obstaculo(6.4, 8.1, -12, -10.5, false); for (const [x, z] of [[8.6, -4.4], [10.4, -4.4], [9.5, -8.6]]) { C('casa', M.ferro, 0.02, 0.9, 0.02, x, 2.55, z); o.forma('casa', M.vermelho, new THREE.SphereGeometry(0.26, 16, 20).scale(0.8, 2.1, 0.55), x, 1.62, z, R(3)); }
  // Lavandaria: tinas de pedra e lençóis a secar
  for (const z of [-9.2, -10.9]) { C('casa', M.pedra, 1.7, 0.75, 1.1, -12.1, 0.375, z); C('casa', M.agua, 1.4, 0.02, 0.8, -12.1, 0.755, z); } obstaculo(-13, -11.2, -11.5, -8.6, false); for (const [x, z, w] of [[-9.6, -3.2, 2.2], [-10.6, -5.4, 1.8]]) { const g = new THREE.PlaneGeometry(w, 1.9, 40, 8), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.05 * Math.sin(p.getX(i) * 9) + 0.02 * Math.sin(p.getY(i) * 5)); g.computeVertexNormals(); o.forma('casa', M.pano, g, x, 1.45, z); C('casa', M.ferro, w + 1, 0.012, 0.012, x, 2.4, z); obstaculo(x - w / 2, x + w / 2, z - 0.06, z + 0.06); }
  // Adega: pipas com o ano e filas de barris
  for (const p of PIPAS) { const [x, , z] = p.pos; o.forma('casa', M.madeira, new THREE.CylinderGeometry(0.86, 0.86, 1.5, 30).rotateX(1.5708), x, 1.05, -23.1); for (const k of [-0.5, 0.45]) o.forma('casa', M.ferro, new THREE.TorusGeometry(0.87, 0.025, 6, 30), x, 1.05, -23.1 + k); C('casa', M.movel, 1.5, 0.3, 1.3, x, 0.15, -23.1); const t = new THREE.CanvasTexture(tela(256, 256, (g) => { g.fillStyle = '#2c1c10'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); g.strokeStyle = 'rgba(0,0,0,.6)'; for (let i = 0; i < 7; i++) { g.lineWidth = 3; g.beginPath(); g.moveTo(18 + i * 36, 0); g.lineTo(18 + i * 36, 256); g.stroke(); } g.fillStyle = '#cbb68c'; g.font = '74px Bodoni, serif'; g.textAlign = 'center'; g.fillText(p.ano, 128, 118); g.fillStyle = '#120a05'; g.beginPath(); g.arc(128, 190, 15, 0, 7); g.fill(); })); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.CircleGeometry(0.8, 36), new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 })); m.position.set(x, 1.05, z - 0.28); m.receiveShadow = true; cena.add(m); } obstaculo(4.7, 15.95, -24, -22.32);
  for (const [x, z] of [[6.4, -15.6], [6.4, -17], [11, -18.6], [12.3, -18.6], [11.6, -15.2], [6.6, -20]]) { cilindro(o, M.madeira, 0.4, 0.4, 1.1, x, 0, z, 24); for (const y of [0.2, 0.9]) o.forma('casa', M.ferro, new THREE.TorusGeometry(0.41, 0.018, 6, 26).rotateX(1.5708), x, y, z); P(x, z, 0.86, 0.86, true); }
  // Cisterna: um tanque negro, com colunas
  C('casa', M.agua, 7, 0.02, 5.2, -9, -0.02 + 0.03, -18.2); for (const [x, z, w, d] of [[-9, -15.5, 7.4, 0.3], [-9, -20.9, 7.4, 0.3], [-12.6, -18.2, 0.3, 5.6], [-5.4, -18.2, 0.3, 5.6]]) C('casa', M.pedra, w, 0.45, d, x, 0.225, z); obstaculo(-12.75, -5.25, -21.05, -15.35, false); for (const x of [-11, -7]) for (const z of [-16.8, -19.6]) { cilindro(o, M.pedra, 0.28, 0.24, 4.3, x, 0, z, 20); C('casa', M.pedra, 0.8, 0.3, 0.8, x, 4.35, z); P(x, z, 0.5, 0.5, true); } cilindro(o, M.madeira, 0.2, 0.26, 0.36, -14.9, 0, -13.5); P(-14.9, -13.5, 0.5, 0.5, false);
  // Fornalha: o forno onde se cozeram os doze, e as caras que saíram mal
  o.forma('casa', M.tijolo, new THREE.SphereGeometry(2.3, 34, 20, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 1.35, 1), -9.6, 0, -30.4); obstaculo(-11.7, -7.5, -32.5, -28.3); C('casa', M.preto, 0.5, 1.5, 1.2, -7.35, 0.95, -30.4); for (const k of [-0.72, 0.72]) C('casa', M.pedra, 0.5, 1.9, 0.26, -7.3, 0.95, -30.4 + k); C('casa', M.pedra, 0.5, 0.26, 1.8, -7.3, 1.95, -30.4); for (let i = 0; i < 40; i++) C('casa', i % 2 ? M.brasa : M.carvao, 0.13, 0.08, 0.11, -7.16 + R(-0.1, 0.12), 0.24 + R(0.09), -30.4 + R(-0.5, 0.5), { ry: R(3), rz: R(1) }); cilindro(o, M.tijolo, 0.5, 0.4, 1.8, -9.6, 2.7, -30.4);
  for (const y of [0.9, 1.5, 2.1]) C('casa', M.movel, 3.8, 0.05, 0.4, -11.6, y, -24.65); obstaculo(-13.5, -9.7, -24.9, -24.4, false); const caras = [cabeca({ malha: 40, boca: 0.5 }), cabeca({ malha: 40, buraco: 0.6 }), cabeca({ malha: 40, lagrimas: 1, boca: 0.2 })], loica = M.loica.clone(); loica.vertexColors = true; loica.userData.metros = 1; for (let i = 0; i < 24; i++) { const g = caras[i % 3].clone().scale(0.15, 0.15, 0.15).rotateY(Math.PI + R(-0.4, 0.4)).rotateZ(R(-0.3, 0.3)); g.translate(-13.2 + (i % 8) * 0.46, [1.08, 1.68, 2.28][(i / 8) | 0], -24.72); o.por('caras', loica, g); }
  C('casa', M.movel, 0.8, 0.4, 1.1, -3.6, 0.42, -25.6); cilindro(o, M.ferro, 0.02, 0.02, 0.5, -3.6, 0, -24.9); P(-3.6, -25.6, 0.9, 1.2, false);
  // Carvoaria: montes de carvão, com qualquer coisa lá dentro
  for (const [x, z, s] of [[9.8, -30.4, 1.9], [5.2, -27.2, 1.3], [5.4, -33, 1.5]]) { const g = new THREE.SphereGeometry(s, 30, 16, 0, 7, 0, 1.5708), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + 0.1 * Math.sin(p.getX(i) * 9 + p.getZ(i) * 7) + 0.07 * Math.sin(p.getZ(i) * 17); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k * 0.72, p.getZ(i) * k); } const f = g.toNonIndexed(); f.computeVertexNormals(); o.forma('casa', M.carvao, f, x, 0, z); P(x, z, s * 1.7, s * 1.7, s > 1.6); } for (let i = 0; i < 5; i++) o.forma('casa', M.osso, new THREE.CapsuleGeometry(0.013, 0.09, 4, 8).rotateX(0.5).rotateZ((i - 2) * 0.2), 8.35 + i * 0.03, 0.92, -29.55 + R(0.03));
  // Armários para te esconderes
  for (const [x, z, fx] of Object.values(ARMARIOS)) { C('casa', M.movel, 0.76, 2.1, 1.1, x, 1.05, z); for (const k of [-0.27, 0.27]) { C('casa', M.madeira, 0.04, 1.9, 0.5, x + fx * 0.4, 1.05, z + k); for (let i = 0; i < 5; i++) C('casa', M.preto, 0.05, 0.02, 0.36, x + fx * 0.405, 1.42 + i * 0.075, z + k); } o.forma('casa', M.ouro, new THREE.SphereGeometry(0.028, 10, 8), x + fx * 0.45, 1.05, z + 0.05); P(x, z, 0.8, 1.14, true); }
  // As três rodas e o portão
  N.rodas = {}; for (const [k, [x, y, z]] of Object.entries(RODAS)) { const s = x < 0 ? 1 : -1; C('casa', M.ferro, 0.14, 1.1, 0.8, x - s * 0.1, y, z); const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.035, 10, 34), M.ferro)); for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.04, 0.04), M.ferro); b.rotation.z = (i * Math.PI) / 3; g.add(b); } const cabo = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.26, 10).rotateX(1.5708), M.ouro); cabo.position.set(0.4, 0, 0.12); g.add(cabo); g.traverse((q) => { q.castShadow = true; }); g.position.set(x + s * 0.1, y, z); g.rotation.y = (s * Math.PI) / 2; cena.add(g); N.rodas[k] = { g, cabo }; for (let i = 0; i < 9; i++) o.forma('casa', M.ferro, new THREE.TorusGeometry(0.05, 0.014, 6, 10).rotateY((i % 2) * 1.57), x, y + 0.6 + i * 0.09 * (k === 'fornalha' ? 1.6 : 1), z); }
  const portao = new THREE.Group(); for (let i = 0; i < 12; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.9, 10), M.ferro); b.position.set(-1.5 + i * 0.272, 1.45, 0); portao.add(b); } for (const y of [0.3, 1.5, 2.7]) { const b = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 0.06), M.ferro); b.position.y = y; portao.add(b); } portao.traverse((q) => { q.castShadow = true; }); portao.position.z = -34.9; cena.add(portao); N.portao = portao; N.blocoPortao = { x0: -1.6, x1: 1.6, z0: -35, z1: -34.8, alto: false };
  // Loiça partida no chão: vê-se à luz da vela
  for (const [x, z, r] of CACOS) for (let i = 0; i < 60; i++) { const a = R(6.28), d = Math.sqrt(R()) * r, g = new THREE.CircleGeometry(R(0.025, 0.075), 3 + (R(3) | 0)).rotateX(-1.5708 + R(-0.35, 0.35)); o.forma('chao', i % 4 ? M.loica : M.padrao, g, x + Math.cos(a) * d, 0.02 + R(0.015), z + Math.sin(a) * d, R(6)); }
  o.fechar(cena);
  N.luzFixa('#ff6a20', 7, 9, -3.4, 1.4, -10.5); N.luzFixa('#ff5a18', 10, 10, -6.3, 1.2, -30.4); N.luzFixa('#ff9a48', 3.4, 7, 1.2, 1.9, 1.4); if (N.q !== 'baixa') { N.luzFixa('#5f7fb8', 5, 11, -9, 3.6, -18.2); N.luzFixa('#ff8a38', 6, 10, 9.2, 2.2, -14); N.acesa(9.2, 2.05, -12.75); }
  N.luzFixa('#ff8a38', 4, 9, 12.3, 2.1, -30.6); N.acesa(1.75, 1.75, 1.4); N.cena.add(new THREE.HemisphereLight('#5a6d94', '#1a100a', 0.55));
  for (const [i, p] of LOICA.entries()) { const g = new THREE.Group(); for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.055, 0.018, 24), M.loica); m.position.y = 0.012 + k * 0.016; g.add(m); } N.objeto(`l${i}`, g, p, !N.S.loicas.includes(i)); }
  N.prato = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.055, 0.018, 24), M.loica); N.prato.visible = false; cena.add(N.prato);
};

/* ---------- o ouvido do Avesso ---------- */
// raio: até onde se ouve, em metros. Muito perto, ataca; mais longe, vem ver
export const ouvir = (d, raio) => (d > raio ? null : d < raio * 0.42 || d < 2.4 ? 'caca' : 'procura');
const barulho = (N, x, z, raio, meu = true) => {
  const { m, S, D } = N; if (meu) N.sinal = Math.max(N.sinal, limitar(raio / 14, 0.05, 1)); if (S.passo === 'fuga') return; const r = ouvir(Math.hypot(m.x - x, m.z - z), raio * D.sentidos); if (!r) return; const e = N.estado;
  if (e.modo === 'caca' && !meu && Math.hypot(m.x - N.J.x, m.z - N.J.z) < 2.2) return;
  if (r === 'caca' && meu) { if (e.modo !== 'caca') { N.som.avistada(0.9); N.som.estala(1); N.legenda('Ouviu-te. Esconde-te ou atira loiça para longe.', 3); } e.modo = 'caca'; e.sem = 0; } else if (e.modo !== 'caca' || !meu) { if (e.modo === 'ronda' || e.modo === 'escuta') N.ruido('ossos a estalar: a cabeça virou-se para o barulho', 2.6); e.modo = 'procura'; } e.alvo = { x, z };
};
const VEL = { ronda: 1.15, procura: 2.25, caca: 3.05, fuga: 2.75 };
const atualizar = (N, dt) => {
  const { m, S, J, D, som } = N, e = N.estado, d = Math.hypot(m.x - J.x, m.z - J.z); N.sinal = Math.max(0, N.sinal - dt * 0.7); let v = 0;
  if (N.voo) { const p = N.voo; p.vy -= 9.8 * dt; const nx = p.x + p.vx * dt, nz = p.z + p.vz * dt; if (!N.livre(nx, nz, 0.05)) p.vx = p.vz = 0; else { p.x = nx; p.z = nz; } p.y += p.vy * dt; N.prato.position.set(p.x, p.y, p.z); N.prato.rotation.x += dt * 14; if (p.y < 0.05) { N.voo = null; N.prato.visible = false; som.partir(); som.em(p.x, p.z, 0, { f: 2600, vol: 2.4, dur: 0.4, tipo: 'bandpass' }); barulho(N, p.x, p.z, 24, false); } }
  if (e.espera > 0) e.espera -= dt; else if (S.passo === 'fuga') { v = VEL.fuga; N.caminhar(S.escondido ? { x: S.saida[0], z: S.saida[1] } : J, v * D.veloz, dt); }
  else if (e.modo === 'escuta') { e.sem += dt; if (e.sem > 3.2) { e.modo = 'ronda'; e.alvo = null; } }
  else { if (!e.alvo) { const l = RONDA.filter(([x, z]) => Math.hypot(x - m.x, z - m.z) > 5), p = l[Math.floor(Math.random() * l.length)]; e.alvo = { x: p[0], z: p[1] }; } v = VEL[e.modo]; e.tempo = (e.tempo ?? 0) + dt; if (N.caminhar(e.alvo, v * D.veloz, dt) < 0.8 || (e.modo === 'ronda' && e.tempo > 25)) { e.tempo = 0; e.sem = 0; if (e.modo === 'ronda') { e.alvo = null; if (Math.random() < 0.45) e.modo = 'escuta'; } else { e.modo = 'escuta'; if (d < 9) N.ruido('fareja, muito quieto', 2.4); } } }
  const alerta = { ronda: 0.1, escuta: 0.5, procura: 0.6, caca: 1 }[e.modo]; e.alerta = (e.alerta ?? 0) + (alerta - (e.alerta ?? 0)) * Math.min(1, dt * 4); m.animar(dt, v * D.veloz, S.passo === 'fuga' ? 1 : e.alerta);
  // Quatro patas a bater na pedra, no sítio certo
  if (v > 0) { e.pata = (e.pata ?? 0) + v * dt; if (e.pata > 0.42) { e.pata = 0; som.em(m.x, m.z, 0, { f: 260, q: 2.4, vol: 1.3 + v * 0.35, dur: 0.12 }); som.em(m.x, m.z, 0.015, { f: 2500, q: 4, vol: 0.8 + v * 0.2, dur: 0.04, tipo: 'bandpass' }); if (d < 8 && e.modo !== 'ronda') N.ruido(`patas a correr, ${N.lado()}`, 1.3); else if (d < 6) N.ruido(`ossos a estalar, ${N.lado()}`, 1.6); } }
  if ((e.bafo = (e.bafo ?? 3) - dt) <= 0) { e.bafo = 2.5 + Math.random() * 3; if (d < 12) som.bafo(m.x, m.z); }
  // Só te apanha se te tocar. Escondida e calada, passa ao lado
  if (!S.escondido && d < 1.0 && e.espera <= 0 && N.vista(J.x, J.z, m.x, m.z)) { N.apanhar(); return; }
  if (S.escondido && e.arromba) { e.arromba -= dt; if (e.arromba <= 0) { e.arromba = 0; sairDoArmario(N); N.apanhar(); return; } }
  if (S.passo === 'fuga' && J.z < -35.1) N.terminar({ titulo: 'Fim do segundo nível', texto: ['O portão cai atrás de ti com o peso todo.', 'Do outro lado, ele encosta a cabeça às grades. A boca, ao contrário, diz um nome: Baltasar.', 'À tua frente há degraus, erva molhada e a lua.'], nota: 'Saíste no cemitério da família. Há uma mulher muito alta a andar entre as campas.', seguinte: 'Sair para o cemitério' });
};
const RONDA = [[-4, -9.4], [3.6, -9], [9.4, -6.6], [-9.4, -7.6], [0, -13.6], [0, -22.6], [4.4, -15], [13.8, -16.6], [9, -20.6], [-3.6, -14], [-14.4, -18], [-4, -22.6], [-3.4, -29], [-12.8, -27], [-6, -33.6], [0, -33], [0, -26.4]];
const sairDoArmario = (N) => { const { S, J } = N; if (!S.escondido) return; [J.x, J.z] = S.saida; S.escondido = null; };
const abrirPortao = (N, som = true) => { N.portaoAlvo = 2.7; const i = N.obst.indexOf(N.blocoPortao); if (i >= 0) N.obst.splice(i, 1); N.rotas.refazer(); if (som) N.som.porta(); };

const alvos = (N, add) => {
  const { S, J, som } = N;
  if (S.escondido) { add('sair', null, 'Sair do armário', () => { sairDoArmario(N); som.range(); barulho(N, J.x, J.z, 2.5); }); return; }
  for (const [k, [x, z, fx]] of Object.entries(ARMARIOS)) add(k, V(x + fx * 0.4, 1.25, z), 'Esconder-te no armário', () => { S.escondido = k; S.saida = [x + fx * 0.95, z]; J.yaw = (-fx * Math.PI) / 2; J.pitch = 0; som.range(); barulho(N, J.x, J.z, 2); const e = N.estado, d = Math.hypot(N.m.x - J.x, N.m.z - J.z); if (d < 3.6 && (e.modo === 'caca' || S.passo === 'fuga') && N.vista(J.x, J.z, N.m.x, N.m.z)) { e.arromba = 1.6; N.legenda('Ele ouviu a porta a fechar.', 2); } else { if (e.modo === 'caca') { e.modo = 'procura'; } N.legenda('Não te mexas. Espera que ele se afaste.', 3); } }, 1.9);
  for (const [i, p] of LOICA.entries()) if (!S.loicas.includes(i)) add(`l${i}`, V(...p), 'Apanhar pratos', () => { if (S.loica >= 3) { N.legenda('Não consegues levar mais.', 2.5); return; } N.alcancar(); S.loica = Math.min(3, S.loica + 2); S.loicas.push(i); N.objetos.get(`l${i}`).visible = false; som.azulejo(true); N.novidade(); N.legenda(N.toque ? 'Pratos. Atira-os para longe com o botão Atirar.' : 'Pratos. Carrega em Q para atirares um para longe.', 4); });
  for (const [k, s] of Object.entries(SITIOS)) if (!S.vistos.includes(k)) add(k, V(...s.pos), s.acao, () => { let f = 0; som.revirar(); barulho(N, J.x, J.z, 4); N.tarefa({ texto: 'A procurar', feito: () => f / 1.3, passo: (dt) => { f += dt; }, fim: () => { S.vistos.push(k); if (S.cabo === k) { S.temCabo = true; som.chave(); N.legenda('Um cabo de ferro, frio e pesado. Serve nas rodas.', 5); } else N.legenda(['Nada. Os teus dedos vêm pretos.', 'Nada, e está morno.', 'Só ossos pequenos.'][S.vistos.length % 3], 3); N.novidade(); } }); }, 1.9);
  for (const [k, p] of Object.entries(RODAS)) if (S.rodas[k] < TEMPO_RODA) add(`roda-${k}`, V(...p), S.temCabo ? (S.rodas[k] ? 'Continuar a rodar' : 'Rodar a manivela') : 'Ver a roda', () => {
    if (!S.temCabo) { som.trancada(); N.legenda('Falta-lhe o cabo. Assim não gira.', 3.5); return; } let chia = 0;
    N.tarefa({ texto: 'A rodar. Para parares, afasta-te', feito: () => S.rodas[k] / TEMPO_RODA, passo: (dt) => { S.rodas[k] = Math.min(TEMPO_RODA, S.rodas[k] + dt); N.rodas[k].g.rotation.z -= dt * 2.4; if ((chia -= dt) <= 0) { chia = 1; som.range(); som.tique(); barulho(N, J.x, J.z, 26); N.ruido('a roda chia pela cave toda', 1.2); } }, fim: () => {
      som.sino(); if (feitas(S) === 3) { S.passo = 'fuga'; const l = N.longe(); if (Math.hypot(N.m.x - J.x, N.m.z - J.z) < 9) N.porMonstro(...l); N.estado.espera = 3; abrirPortao(N); som.grito(); N.legenda('O portão subiu. Ele já sabe onde estás. Corre!', 6); } else N.legenda(`Caiu um contrapeso. Falta${feitas(S) === 2 ? '' : 'm'} ${3 - feitas(S)}. Agora sai daqui.`, 5); N.novidade(); } });
  }, 1.9);
  if (!S.chave) for (const p of PIPAS) if (!S.batidas.includes(p.id)) add(p.id, V(...p.pos), `Bater na pipa de ${p.ano}`, () => { S.batidas.push(p.id); if (p.ano === ANO_CERTO) { S.chave = true; som.pancada(); N.depois(0.7, () => som.chave()); N.legenda('Soa a oca. O tampo solta-se e lá dentro está a chave da carvoaria.', 5); barulho(N, J.x, J.z, 5); } else { som.pancada(); N.legenda('Está cheia. A pancada corre pela cave toda.', 4); barulho(N, J.x, J.z, 28); } N.novidade(); }, 2);
  for (const id of ['carvoariaN', 'carvoariaO']) if (!S.abertas.includes(id)) { const z = id === 'carvoariaN'; add(id, z ? V(3.2, 1.25, -24.2 + Math.sign(J.z + 24.2) * 0.25) : V(1.8 + Math.sign(J.x - 1.8) * 0.25, 1.25, -29.8), S.chave ? 'Abrir a carvoaria' : 'Abrir a porta', () => { if (!S.chave) { som.trancada(); barulho(N, J.x, J.z, 6); N.legenda('Trancada. Cheira a carvão.', 3); return; } N.abrir(id); barulho(N, J.x, J.z, 8); N.novidade(); N.legenda('Está tudo preto lá dentro. O carvão mexeu-se.', 4); }, 1.8); }
  if (S.passo !== 'fuga') add('portao', V(0, 1.3, -34.8), 'Ver o portão', () => { som.trancada(); N.legenda(`Três correntes seguram-no. ${feitas(S) ? `Já soltaste ${feitas(S)}.` : 'Cada uma vai dar a uma roda.'}`, 4); }, 2); add('subir', V(0, 1.6, 3.4), 'Subir', () => { som.trancada(); N.legenda('A porta fechou-se por cima. Alguém corre o trinco, devagar.', 4); }, 2.2);
};

export const caves = {
  id: 2, gravacao: 'figuras.n2.v1', mapa: CAVES, monstro: 'avesso', Classe: Avesso, nomes: NOMES, documentos: DOCS, ronda: RONDA, missoes, construir, alvos, atualizar, vela: 15, fundo: '#020203', nevoa: ['#040405', 0.045], chuva: 0.004,
  inicio: { x: 0, z: 1.6, yaw: 0 }, aAbrir: 'A descer às caves', abertura: 'As caves. Lá ao fundo, alguma coisa parou de andar para te ouvir.', nomeSinal: 'Barulho', botaoEspecial: 'Atirar', teclaEspecial: 'KeyQ',
  regra: 'O Avesso é cego e caça pelo som. Anda devagar (tecla C), foge da loiça partida e atira pratos para o enganares. A luz não te denuncia.',
  morte: ['Ouviu-te.', 'As rodas ficam onde as deixaste, e o que apanhaste continua contigo.'], cara: [-0.1, 0.13], perto: 0.5, careta: (m, k, t, f) => { m.o.cabeca.rotation.z = Math.sin(t * 37) * 0.3 * f; m.o.pescoco.rotation.x = -0.35 * k; },
  novo: () => { const l = Object.keys(SITIOS); return { passo: 'cave', cabo: l[Math.floor(Math.random() * l.length)], temCabo: false, rodas: { adega: 0, fornalha: 0, carvoaria: 0 }, chave: false, batidas: [], vistos: [], loica: 0, loicas: [], escondido: null, saida: null }; },
  bolso: (S) => (S.loica ? `Pratos: ${S.loica}` : ''), preso: (N) => !!N.S.escondido, olhos: (N) => { if (!N.S.escondido) return null; const [x, z, fx] = ARMARIOS[N.S.escondido]; return [x + fx * 0.47, 1.5, z]; }, cacando: (N) => N.estado.modo === 'caca' || N.S.passo === 'fuga',
  aoPasso: (N, modo) => { const { J, som } = N, caco = CACOS.some(([x, z, r]) => Math.hypot(J.x - x, J.z - z) < r); if (caco) { som.azulejo(false); som.sopro('highpass', 2600, 1, 0.35, 0.09); if (modo !== 'devagar') N.ruido('loiça a estalar debaixo dos teus pés', 1.4); } barulho(N, J.x, J.z, { devagar: caco ? 4 : 1.1, andar: caco ? 11 : 5, correr: caco ? 17 : 14 }[modo]); },
  especial: (N) => { const { S, J, cam } = N; if (!S.loica || N.voo || S.escondido) { if (!S.loica) N.legenda('Não tens nada para atirar. Procura pratos.', 2.5); return; } S.loica--; N.alcancar(); const f = 8.4, c = Math.cos(J.pitch); N.voo = { x: J.x, y: cam.position.y - 0.1, z: J.z, vx: -Math.sin(J.yaw) * f * c, vz: -Math.cos(J.yaw) * f * c, vy: 3 + Math.sin(J.pitch) * f }; N.prato.visible = true; N.som.apaga(); N.novidade(); },
  aoMorrer: (N) => { sairDoArmario(N); }, regresso: (N) => (N.S.passo === 'fuga' ? { x: 0, z: -13.6, yaw: 0 } : { x: 0, z: 1.6, yaw: 0 }),
  renascer: (N, inicio) => { const { S } = N; N.obst ??= N.obstaculosTodos(); if (inicio) { S.escondido = null; N.portaoY = 0; if (S.passo !== 'fuga' && !N.obst.includes(N.blocoPortao)) { N.obst.push(N.blocoPortao); N.rotas.refazer(); } else if (S.passo === 'fuga') abrirPortao(N, false); } N.estado = { modo: 'ronda', alvo: null, espera: S.passo === 'fuga' ? 6 : 3, sem: 0 }; N.porMonstro(...(S.passo === 'fuga' ? [-9.4, -7.6] : inicio ? [0, -26.4] : [-14.4, -18])); if (!inicio) N.legenda('Voltas a abrir os olhos. Ele anda longe, à escuta.', 4); },
  enfeitar: (N, dt) => { N.portaoY = (N.portaoY ?? 0) + ((N.portaoAlvo ?? 0) - (N.portaoY ?? 0)) * Math.min(1, dt * 1.4); N.portao.position.y = N.portaoY; for (const k in N.rodas) N.rodas[k].cabo.visible = N.S.temCabo; },
  planta: (N, q) => (q === 'blocos' ? [{ x0: -12.75, x1: -5.25, z0: -21.05, z1: -15.35, cor: 'rgba(90,130,200,.25)' }] : Object.entries(RODAS).map(([k, [x, , z]]) => ({ x: x - Math.sign(x) * 0.8, z, cor: N.S.rodas[k] >= TEMPO_RODA ? 'rgba(238,241,245,.35)' : '#ffbe64' })).concat(Object.values(ARMARIOS).map(([x, z, fx]) => ({ x: x + fx * 0.3, z, cor: '#7fa3e0' })))),
};
