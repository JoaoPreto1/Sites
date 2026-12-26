import * as THREE from 'three';
import { R, V, semear, tela, fbm } from './util.js';
import { obstaculo } from './mapa.js';
import { Obra, erguer, mesa, cilindro } from './obra.js';
import { Painel } from './azulejos.js';
import { Viuva } from './monstros.js';
import { memorias, MEMORIAS_PRECISAS } from './gravacao.js';

// Nível 3, o último. A Viúva vê a luz. Precisas dela para ler as campas, e ela segue-a até ti.
export const CEMITERIO = {
  salas: { casa: { x0: -3, x1: 3, z0: 0.4, z1: 6, alto: 2.8 }, cemiterio: { x0: -20, x1: 20, z0: -40, z1: 0, alto: 9 }, capela: { x0: -5, x1: 5, z0: -54, z1: -40.4, alto: 7 } },
  portas: [{ x0: -0.9, x1: 0.9, z0: 0, z1: 0.4, eixo: 'z', alto: 2.4 }, { x0: -1, x1: 1, z0: -40.4, z1: -40, eixo: 'z', alto: 2.6 }],
  trancadas: [{ id: 'capela', x: 0, z: -40.2, x0: -1, x1: 1, z0: -40.35, z1: -40.05, eixo: 'z' }], limites: [-20.4, -54.4, 117, 174],
};
const simetrico = (l) => l.flatMap(([x0, x1, z0, z1]) => [[x0, x1, z0, z1], [-x1, -x0, z0, z1]]);
export const SEBES = [...simetrico([[7.6, 8.4, -37.5, -31.6], [7.6, 8.4, -29, -22.6], [7.6, 8.4, -17.4, -11], [7.6, 8.4, -8.6, -2.6]]), [8.4, 12.4, -13.7, -12.9], [15.2, 20, -13.7, -12.9], [8.4, 14, -27.1, -26.3], [16.8, 20, -27.1, -26.3], [-11.4, -8.4, -13.7, -12.9], [-20, -14.2, -13.7, -12.9], [-16, -8.4, -27.1, -26.3], [-20, -18.8, -27.1, -26.3], [12.6, 13.4, -21.6, -17.2], [-13.4, -12.6, -23.4, -19]];
export const JAZIGOS = [[5, -5.4], [-5, -5.4], [5, -14.4], [-5, -14.4], [5, -26], [-5, -26], [5, -34.6], [-5, -34.6]];
export const LUGARES = [[12, -4.6], [17, -4.4], [17, -10.2], [-12, -4.4], [-17.4, -6.8], [-11.6, -10.4], [17.6, -20], [-17.4, -20.4], [12, -31.4], [17.4, -36], [-12, -36], [-17.4, -31]];
export const DEFUNTOS = {
  duarte: { nome: 'Duarte Avelar', anos: '1733 – 1751', frase: 'O navio voltou. Ele não.', filho: true }, simao: { nome: 'Simão Avelar', anos: '1740 – 1747', frase: 'Ardeu sete noites, e lá fora nevava.', filho: true }, rita: { nome: 'Rita Avelar', anos: '1744 – 1749', frase: 'Só queria ver o fundo.', filho: true }, menino: { nome: 'Avelar', anos: '3 de março de 1752', frase: 'Um dia inteiro.', filho: true },
  alvaro: { nome: 'Álvaro Avelar', anos: '1701 – 1760', frase: 'O rio trouxe-o até à ponte.' }, sebastiao: { nome: 'Sebastião Avelar', anos: '1669 – 1747', frase: 'Morreu de velho, no inverno grande.' }, josefa: { nome: 'Josefa Avelar', anos: '1722 – 1749', frase: 'Contou mal os degraus.' }, gil: { nome: 'Gil Avelar', anos: '1690 – 1751', frase: 'Cansou-se do mar e morreu na cama.' },
  bento: { nome: 'Bento, filho da cozinheira', anos: '1750 – 1755', frase: 'Levou-o o tremor.' }, leonardo: { nome: 'Leonardo Avelar', anos: '1736 – 1757', frase: 'Febre, disseram. Foi o irmão.' }, teresa: { nome: 'Teresa Avelar', anos: '1741 – 1752', frase: 'Adormeceu no baile.' }, gaspar: { nome: 'Gaspar Teles, mestre', anos: '1709 –', frase: 'Campa por usar.' },
};
export const DOCS = {
  diario: { titulo: 'Diário de D. Violante', pos: [-2.2, 0.86, 2.4], texto: ['Tive quatro filhos e enterrei os quatro.', 'O primeiro deu-mo o mar e o mar mo tirou. O segundo ardeu em febre no ano da neve. A menina foi espreitar o poço. O último não chegou a ter nome.', 'Mudaram-me as campas de sítio para eu não as encontrar. Ando por aqui com a luz, e as lamparinas deles estão todas apagadas.', 'Quem as acender, deixo passar. Quem acender as dos outros, não.'] },
  coveiro: { titulo: 'Aviso do coveiro', pos: [2.35, 0.86, 3.2], texto: ['Ela vai atrás de qualquer luz. No escuro quase não vê: apaga a vela, dá a volta por trás de uma sebe e espera.', 'Só não apagues ao pé dela. De perto não precisa de ver.'] },
  carta: { titulo: 'Carta nunca enviada', pos: [14.6, 0.02, -24], memoria: true, texto: ['Senhor meu marido: paguei ao mestre para que ninguém contasse de onde vem o nosso dinheiro. Doze pessoas.', 'Agora ele quer a décima terceira. Diz que pode ser uma neta. Diz que tem tempo.', 'Violante.'] },
  avo2: { titulo: 'Fotografia de 1931', pos: [-14.6, 0.02, -16.4], memoria: true, texto: ['Uma rapariga salta o muro do cemitério, desfocada, com uma mala na mão. No verso: «Fugi. Nunca digas o nome desta casa.»', 'É a letra da tua avó.'] },
};
export const FINAIS = {
  treze: { titulo: 'Final: Treze', texto: ['Corres sem dizer nada. A porta da rua estava aberta.', 'De manhã, a leiloeira conta as figuras da galeria.', 'Treze. A última é a pessoa que comprou o palácio.'] },
  nenhuma: { titulo: 'Final: Nenhuma', texto: ['Dizes os doze nomes, um por um, sem te enganares. Por fim dizes Violante.', 'O azul escorre dos azulejos até ao chão. A mulher alta ajoelha-se e já não se levanta.', 'De manhã, a parede está branca. A tua avó atende o telefone e, pela primeira vez, ri-se.'] },
  restauradora: { titulo: 'Final: A restauradora', texto: ['«Inês Valadas.» O teu nome fica a ecoar na capela.', 'O espaço vazio já não está vazio. O vidrado está frio e cheira a tinta fresca.', 'Um homem velho limpa um pincel, sai pela porta e conta em voz baixa: treze.'] },
};
const NOMES = { casa: 'casa do coveiro', cemiterio: 'cemitério', capela: 'capela' }, FILHOS = Object.keys(DEFUNTOS).filter((k) => DEFUNTOS[k].filho), CHARADA = { duarte: 'o que o mar levou', simao: 'o que ardeu em febre no ano da neve', rita: 'a menina que foi espreitar o poço', menino: 'o que não chegou a ter nome' };
export const baralhar = (sorte = Math.random) => { const l = Object.keys(DEFUNTOS); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(sorte() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };

const missoes = (S, N) => {
  const falta = FILHOS.filter((k) => !S.acesas.includes(k)), sei = falta.filter((k) => S.lidas.includes(k)), passou = S.passo !== 'campas';
  return [
    { titulo: 'Lê o diário de D. Violante', feita: S.docs.includes('diario') || passou, salas: ['casa'], dica: 'Está em cima da mesa, na casa do coveiro.' },
    { titulo: 'Acende as lamparinas dos quatro filhos', feita: passou, salas: [], dica: falta.length ? `Falta${falta.length > 1 ? 'm' : ''} ${falta.length}. Lê as campas para saberes quais são.` : '', pistas: falta.map((k) => `Procura ${CHARADA[k]}.${N?.D.ajuda && sei.includes(k) ? ' Já leste esta campa.' : ''}`) },
    { titulo: 'Corre para a capela', feita: S.passo === 'escolha' || !!S.feito, salas: ['capela'], dica: 'A porta abriu-se, ao fundo da avenida. Já não adianta apagar a vela.' },
    { titulo: 'Enfrenta o último painel', feita: !!S.feito, salas: ['capela'], dica: 'Está por trás do altar.' },
  ];
};

const construir = async (N) => {
  const { cena, M, S } = N; semear(505); const o = new Obra(), C = o.caixa.bind(o), P = (x, z, w, d, alto) => obstaculo(x - w / 2, x + w / 2, z - d / 2, z + d / 2, alto);
  erguer(o, M, (k) => (k === 'cemiterio' ? null : { parede: k === 'casa' ? M.gesso : M.pedra, chao: k === 'casa' ? M.soalho : M.laje, teto: M.madeira, arcos: k === 'capela' ? M.pedra : null }));
  // Casa do coveiro
  mesa(o, M.movel, -2.2, 2.6, 1.3, 1.6, 0.85); mesa(o, M.movel, 2.35, 3.2, 1, 1.8, 0.85); C('casa', M.pano, 1, 0.3, 2, 2.4, 0.3, 5); obstaculo(1.9, 3, 4, 6, false); for (const x of [-2.7, -2.45, -2.2]) { C('casa', M.movel, 0.04, 1.6, 0.04, x, 0.85, 5.6, { rx: -0.16 }); C('casa', M.ferro, 0.2, 0.28, 0.02, x, 0.16, 5.4, { rx: -0.16 }); } obstaculo(-3, -1.9, 5.2, 6);
  cilindro(o, M.cera, 0.022, 0.02, 0.14, -2.5, 0.85, 2.1); N.acesa(-2.5, 1.04, 2.1); N.luzFixa('#ff9a48', 5, 9, -2.4, 1.35, 2.2);
  // Chão, avenida de saibro e muro à volta
  C('chao', M.terra, 40, 0.1, 40, 0, -0.05, -20); C('chao', M.saibro, 4, 0.02, 40, 0, 0.002, -20); for (const z of [-9.8, -20, -30.3]) C('chao', M.saibro, 34, 0.018, 1.8, 0, 0.001, z);
  const muro = (w, d, x, z) => { C('casa', M.gesso, w, 2.7, d, x, 1.35, z); C('casa', M.lapide, w + 0.12, 0.14, d + 0.12, x, 2.77, z); }; muro(0.4, 40.6, -20.2, -20); muro(0.4, 40.6, 20.2, -20); for (const q of [-1, 1]) { muro(16.9, 0.4, q * 11.6, 0.2); muro(14.9, 0.4, q * 12.6, -40.2); }
  // A capela vista de fora
  const fr = new THREE.Shape(); fr.moveTo(-5.4, 0); fr.lineTo(-1, 0); fr.lineTo(-1, 2.6); fr.lineTo(1, 2.6); fr.lineTo(1, 0); fr.lineTo(5.4, 0); fr.lineTo(5.4, 7.4); fr.lineTo(3.4, 7.9); fr.quadraticCurveTo(2.6, 10.2, 0, 10.8); fr.quadraticCurveTo(-2.6, 10.2, -3.4, 7.9); fr.lineTo(-5.4, 7.4); fr.closePath(); const oculo = new THREE.Path(); oculo.absellipse(0, 5.5, 0.75, 0.95, 0, Math.PI * 2, true); fr.holes.push(oculo); const ff = new THREE.ExtrudeGeometry(fr, { depth: 0.36, bevelEnabled: false, curveSegments: 20 }), fu = ff.attributes.uv; for (let i = 0; i < fu.count; i++) fu.setXY(i, fu.getX(i) / 3.4, fu.getY(i) / 3.4); o.forma('casa', M.gesso, ff, 0, 0, -40.36);
  for (const q of [-1, 1]) { C('casa', M.pedra, 0.5, 7.4, 0.5, q * 5.2, 3.7, -40.14); C('casa', M.pedra, 0.34, 2.8, 0.5, q * 1.15, 1.4, -40.14); C('casa', M.lapide, 0.3, 1.3, 0.3, q * 5.2, 8.4, -40.14); C('casa', M.madeira, 6.6, 0.24, 14, q * 2.75, 8.4, -47.4, { rz: -q * 0.5 }); } C('casa', M.pedra, 11, 0.3, 0.6, 0, 7.45, -40.14); C('casa', M.pedra, 2.9, 0.36, 0.56, 0, 2.86, -40.14); o.forma('casa', M.pedra, new THREE.TorusGeometry(0.86, 0.11, 8, 34).scale(1, 1.25, 1), 0, 5.5, -39.98); C('casa', M.preto, 1.7, 2.1, 0.05, 0, 5.5, -40.3); C('casa', M.lapide, 0.16, 1.5, 0.16, 0, 11.5, -40.14); C('casa', M.lapide, 0.9, 0.16, 0.16, 0, 11.7, -40.14);
  // Sebes altas, com folhas soltas para quebrar as arestas
  for (const [x0, x1, z0, z1] of SEBES) { const w = x1 - x0, d = z1 - z0, g = new THREE.BoxGeometry(w, 2.5, d, Math.max(4, Math.round(w * 8)), 18, Math.max(4, Math.round(d * 8))), p = g.attributes.position, uv = g.attributes.uv, nn = g.attributes.normal; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + (x0 + x1) / 2, y = p.getY(i), z = p.getZ(i) + (z0 + z1) / 2, k = 0.17 * (fbm(x * 3.1 + z * 2.3, y * 3.3 + z * 1.7, 4) - 0.42) + 0.05 * Math.sin(x * 1.9 + z * 2.4 + y); uv.setXY(i, (Math.abs(nn.getX(i)) > 0.5 ? z : x) / 1.3, (Math.abs(nn.getY(i)) > 0.5 ? z : y) / 1.3); p.setXYZ(i, p.getX(i) + Math.sign(p.getX(i)) * k * (Math.abs(p.getX(i)) > w / 2 - 0.01), y + (y > 1.2 ? k * 1.6 : 0), p.getZ(i) + Math.sign(p.getZ(i)) * k * (Math.abs(p.getZ(i)) > d / 2 - 0.01)); } g.computeVertexNormals(); o.forma('casa', M.buxo, g, (x0 + x1) / 2, 1.25, (z0 + z1) / 2); obstaculo(x0 - 0.05, x1 + 0.05, z0 - 0.05, z1 + 0.05); }
  // Jazigos: casinhas de pedra com porta de ferro
  for (const [x, z] of JAZIGOS) { const s = -Math.sign(x); C('casa', M.lapide, 2.6, 3, 2.6, x, 1.5, z); C('casa', M.pedra, 3, 0.24, 3, x, 0.12, z); C('casa', M.pedra, 3, 0.22, 3, x, 3.1, z); o.forma('casa', M.lapide, new THREE.CylinderGeometry(0.02, 1.95, 1, 4).rotateY(0.785), x, 3.7, z); C('casa', M.preto, 0.05, 2, 1, x + s * 1.3, 1.2, z); for (let i = -2; i < 3; i++) C('casa', M.ferro, 0.04, 2, 0.03, x + s * 1.34, 1.2, z + i * 0.2); C('casa', M.lapide, 0.1, 0.8, 0.1, x, 4.5, z); C('casa', M.lapide, 0.1, 0.1, 0.5, x, 4.6, z); P(x, z, 3, 3, true); }
  // O anjo sem cara, no cruzamento
  cilindro(o, M.lapide, 1.3, 1.2, 0.4, 0, 0, -20, 28); C('casa', M.lapide, 1, 1.1, 1, 0, 0.95, -20); const anjo = M.lapide; o.forma('casa', anjo, new THREE.LatheGeometry([[0.44, 0], [0.4, 0.3], [0.27, 0.95], [0.24, 1.2], [0.27, 1.45], [0.1, 1.62], [0.08, 1.7]].map((a) => new THREE.Vector2(...a)), 26), 0, 1.5, -20); o.forma('casa', anjo, new THREE.SphereGeometry(0.15, 20, 16).scale(0.85, 1.15, 1), 0, 3.32, -19.96); for (const q of [-1, 1]) { for (let i = 0; i < 8; i++) C('casa', anjo, 0.13, 1.5 - i * 0.13, 0.035, q * (0.2 + i * 0.13), 2.75 + i * 0.05 - (1.5 - i * 0.13) / 5, -20.24 - i * 0.02, { rz: q * (0.12 + i * 0.05) }); o.forma('casa', anjo, new THREE.CapsuleGeometry(0.055, 0.5, 6, 12).rotateZ(q * 0.5).rotateX(-0.9), q * 0.2, 2.75, -19.75); } P(0, -20, 2.2, 2.2, true);
  // Árvores sem folhas
  const ramo = (a, b, r0, r1) => { const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r1, r0, d.length(), 7).translate(0, d.length() / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize())); o.forma('casa', M.ramo, g, a.x, a.y, a.z); }, crescer = (a, dirr, l, r, n) => { const b = a.clone().addScaledVector(dirr, l); ramo(a, b, r, r * 0.68); if (n) for (let i = 0; i < 3; i++) crescer(b, dirr.clone().add(V(R(-0.75, 0.75), R(-0.15, 0.5), R(-0.75, 0.75))).normalize(), l * R(0.6, 0.82), r * 0.62, n - 1); };
  for (const [x, z] of [[14.6, -7.4], [-15, -11.6], [10.4, -23.6], [-10.2, -17], [14.6, -33.4], [-14.8, -34.4], [-18.6, -2.4], [18.8, -30.4]]) { crescer(V(x, 0, z), V(R(-0.15, 0.15), 1, R(-0.15, 0.15)).normalize(), 1.8, 0.2, 4); P(x, z, 0.5, 0.5, false); }
  // Campas baixas, sem nome, onde sobra espaço
  let n = 0; for (let i = 0; i < 400 && n < 46; i++) { const x = R(-19, 19), z = R(-39, -1.6); if (Math.abs(x) < 9.4 || !N.livre(x, z, 0.95) || LUGARES.some(([a, b]) => Math.hypot(a - x, b - z) < 2.5) || Object.values(DOCS).some((d) => Math.hypot(d.pos[0] - x, d.pos[2] - z) < 1.5) || [-9.8, -20, -30.3].some((k) => Math.abs(k - z) < 1.6)) continue; n++; const t = R(3) | 0, rz = R(-0.13, 0.13); if (t === 0) { C('casa', M.lapide, 0.13, 1.1, 0.1, x, 0.5, z, { rz }); C('casa', M.lapide, 0.62, 0.12, 0.1, x, 0.78, z, { rz }); } else { C('casa', M.lapide, 0.6, t === 1 ? 0.7 : 0.95, 0.12, x, 0.36, z, { rz, rx: R(-0.12, 0.12), redondo: 0.05 }); } P(x, z, 0.5, 0.2, false); }
  // As doze campas com nome: pedra alta, epitáfio e lamparina
  N.campas = {}; for (const [i, id] of S.ordem.entries()) {
    const [x, z] = LUGARES[i], f = DEFUNTOS[id]; C('casa', M.lapide, 1.3, 1.55, 0.2, x, 0.77, z, { redondo: 0.07 }); C('casa', M.pedra, 1.5, 0.2, 0.5, x, 0.1, z); C('casa', M.lapide, 1.1, 0.16, 1.9, x, 0.08, z + 1.1); C('casa', M.terra, 0.86, 0.06, 1.6, x, 0.17, z + 1.1); P(x, z, 1.4, 0.4, false);
    const t = new THREE.CanvasTexture(tela(512, 560, (g) => { g.fillStyle = '#7d7d77'; g.fillRect(0, 0, 512, 560); for (let k = 0; k < 900; k++) { g.fillStyle = R() < 0.6 ? 'rgba(48,58,38,.16)' : 'rgba(190,190,180,.16)'; g.beginPath(); g.arc(R(512), R(560), R(1, 6), 0, 7); g.fill(); } g.fillStyle = '#16140f'; g.textAlign = 'center'; const l = f.nome.split(', '); g.font = '52px Bodoni, serif'; l.forEach((q, k) => g.fillText(q, 256, 120 + k * 56, 470)); g.font = '38px Bodoni, serif'; g.fillText(f.anos, 256, 190 + (l.length - 1) * 56, 470); g.font = 'italic 36px Newsreader, serif'; const ps = f.frase.split(' '), li = ['']; for (const w of ps) (li.at(-1) + w).length > 18 ? li.push(`${w} `) : (li[li.length - 1] += `${w} `); li.forEach((q, k) => g.fillText(q.trim(), 256, 330 + k * 46)); })); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 1.22), new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 2, roughness: 0.85 })); m.position.set(x, 0.84, z + 0.104); m.receiveShadow = true; cena.add(m);
    cilindro(o, M.ferro, 0.08, 0.06, 0.05, x + 0.42, 0.2, z + 0.5); for (const k of [0, 1, 2, 3]) C('casa', M.ferro, 0.012, 0.24, 0.012, x + 0.42 + (k % 2 ? 0.06 : -0.06), 0.36, z + 0.5 + (k > 1 ? 0.06 : -0.06)); o.forma('casa', M.ferro, new THREE.ConeGeometry(0.11, 0.1, 4).rotateY(0.785), x + 0.42, 0.53, z + 0.5); const c = N.acesa(x + 0.42, 0.33, z + 0.5, 0.12); c.visible = false; N.campas[id] = { x, z, chama: c };
  }
  // Capela: bancos, altar e o último painel
  for (let i = 0; i < 5; i++) for (const q of [-1, 1]) { const z = -42.8 - i * 1.4; C('casa', M.movel, 2.6, 0.06, 0.42, q * 2.9, 0.46, z); C('casa', M.movel, 2.6, 0.5, 0.06, q * 2.9, 0.75, z + 0.2); for (const k of [-1.2, 1.2]) C('casa', M.movel, 0.07, 0.46, 0.4, q * 2.9 + k, 0.23, z); P(q * 2.9, z, 2.6, 0.5, false); }
  C('casa', M.pedra, 9.6, 0.16, 3.4, 0, 0.04, -52.2); C('casa', M.lapide, 2.6, 0.95, 0.8, 0, 0.5, -52); P(0, -52, 2.7, 0.9, false); const pn = new Painel(0, 1280); pn.figura = { objeto: 'pincel', criada: 1 }; pn.vazio = true; pn.desenhar(); pn.textura = new THREE.CanvasTexture(pn.canvas); pn.textura.colorSpace = THREE.SRGBColorSpace; const pm = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.8), new THREE.MeshStandardMaterial({ map: pn.textura, roughness: 0.27, bumpMap: pn.textura, bumpScale: 0.5 })); pm.position.set(0, 2.75, -53.93); cena.add(pm); for (const [w, h, x, y] of [[5.9, 0.16, 0, 1.28], [5.9, 0.16, 0, 4.22], [0.16, 3.1, -2.88, 2.75], [0.16, 3.1, 2.88, 2.75]]) C('casa', M.ouro, w, h, 0.12, x, y, -53.9);
  for (let i = 0; i < 9; i++) { const x = -1.1 + i * 0.275, h = R(0.1, 0.28); cilindro(o, M.cera, 0.022, 0.019, h, x, 0.975, -52.1); N.acesa(x, 1.02 + h, -52.1); } N.luzFixa('#ffa050', 12, 13, 0, 1.9, -51.5);
  o.fechar(cena);
  // Lua cheia, com sombras das sebes e das árvores
  const lua = new THREE.DirectionalLight('#93b0ff', 1.5); lua.position.set(-22, 30, 4); lua.target.position.set(0, 0, -20); Object.assign(lua.shadow.camera, { left: -31, right: 31, top: 27, bottom: -27, near: 1, far: 80 }); lua.castShadow = true; lua.shadow.mapSize.setScalar(N.q === 'baixa' ? 1536 : 4096); lua.shadow.bias = -0.001; lua.shadow.normalBias = 0.05; lua.shadow.autoUpdate = false; cena.add(lua, lua.target); N.lua = lua; cena.add(new THREE.HemisphereLight('#5f78b4', '#12100c', 0.42));
  const disco = new THREE.Mesh(new THREE.CircleGeometry(2.4, 40), new THREE.MeshBasicMaterial({ map: (() => { const t = new THREE.CanvasTexture(tela(256, 256, (g) => { g.fillStyle = '#dfe6f5'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(120,134,168,${R(0.1, 0.34)})`; g.beginPath(); g.arc(R(256), R(256), R(8, 46), 0, 7); g.fill(); } })); t.colorSpace = THREE.SRGBColorSpace; return t; })(), fog: false })); disco.position.set(-18, 27, -72); disco.lookAt(0, 1.6, -10); cena.add(disco);
  const nuvem = new THREE.Mesh(new THREE.SphereGeometry(78, 32, 20), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, uniforms: { t: { value: 0 } }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;uniform float t;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){vec3 d=normalize(p);vec2 q=d.xz/(d.y+.32)*2.6+vec2(t*.03,t*.012);mat2 m=mat2(.8,.6,-.6,.8);float k=0.,a=.5;for(int i=0;i<5;i++){k+=a*n(q);q=m*q*2.04+3.1;a*=.5;}float lua=pow(max(0.,dot(d,normalize(vec3(-.24,.36,-.72)))),14.);k=smoothstep(.36,.76,k)*smoothstep(-.02,.2,d.y);gl_FragColor=vec4(mix(vec3(.03,.042,.08),vec3(.2,.24,.36),lua),k*.88);}' })); nuvem.position.set(0, 0, -20); nuvem.renderOrder = 1; cena.add(nuvem); N.nuvem = nuvem.material.uniforms.t;
  // Nevoeiro rasteiro que a vela atravessa
  N.nev = { t: { value: 0 }, vela: { value: V(0, 0, 0) }, luz: { value: 0 } }; if (N.q !== 'baixa') { const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: N.nev, vertexShader: 'varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: 'varying vec3 p;uniform float t,luz;uniform vec3 vela;float h(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}float n(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}void main(){vec2 q=p.xz*.35+vec2(t*.06,t*.03)+p.y*3.;float k=n(q)*.55+n(q*2.3)*.3+n(q*5.)*.15;k=smoothstep(.34,.8,k);gl_FragColor=vec4(vec3(.05,.066,.11)+vec3(.5,.22,.07)*luz*exp(-distance(p,vela)*.7),k*.4*smoothstep(.4,2.4,distance(p,cameraPosition)));}' }); for (const y of [0.12, 0.3, 0.52]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(40, 40).rotateX(-1.5708), mat); m.position.set(0, y, -20); m.renderOrder = 2; cena.add(m); } }
  // A luz de uma lamparina acesa vai para a campa mais próxima
  N.luzCampa = N.luzFixa('#ffb060', 0, 7, 0, 0.7, -10); N.luzCampa.userData.forca = 0;
};

/* ---------- os olhos da Viúva ---------- */
// Até onde ela te vê, em metros
export const alcanceVista = ({ luz, modo, claro }) => (luz ? 19 : claro ? 6 : modo === 'correr' ? 5.5 : modo === 'devagar' ? 2.2 : 3.4);
const VEL = { ronda: 1.05, luto: 1.3, chama: 2.9, procura: 1.7, caca: 2.72, fuga: 2.75 }, RONDA = [[0, -5], [0, -16.8], [0, -30.3], [0, -37], [13, -9.8], [-13, -9.8], [18.4, -15.4], [-15.4, -16], [11, -20], [-10.6, -22.6], [15.4, -30], [-13.6, -30.3], [10.4, -37.6], [-10.2, -38], [18.6, -7.6], [-14.6, -2.6]];
const atualizar = (N, dt) => {
  const { m, S, J, D, som } = N, e = N.estado, dx = J.x - m.x, dz = J.z - m.z, d = Math.hypot(dx, dz), fora = J.z < 0.2 && J.z > -40.2; let v = 0; N.nuvem.value += dt;
  const perto = Object.values(N.campas).some((c) => c.chama.visible && Math.hypot(c.x - J.x, c.z - J.z) < 2.6), alc = alcanceVista({ luz: N.luzOn, modo: J.modo, claro: perto }) * (N.luzOn ? Math.max(0.6, D.sentidos) : 1); N.sinal += (alc / 19 - N.sinal) * Math.min(1, dt * 6);
  // De costas, só dá pela luz a metade da distância
  const frente = (Math.sin(m.corpo.rotation.y) * dx + Math.cos(m.corpo.rotation.y) * dz) / (d || 1) > -0.2, ve = fora && e.espera <= 0 && d < alc * (frente ? 1 : 0.5) && N.vista(m.x, m.z, J.x, J.z); e.ve = ve;
  if (e.espera > 0) e.espera -= dt; else if (S.passo === 'escolha') { v = 0; } else if (S.passo === 'fuga') { v = VEL.fuga; if (J.z < 0.2) N.caminhar(J, v * D.veloz, dt); }
  else {
    if (ve) { if (e.modo !== 'caca') { som.avistada(1); som.gemido(); N.medo = 0.9; N.legenda(N.luzOn ? 'Ela viu a tua luz. Apaga-a e sai do caminho!' : 'Ela sentiu-te. Foge!', 3.4); } e.modo = 'caca'; e.sem = 0; e.alvo = { x: J.x, z: J.z }; }
    else if (e.modo === 'caca') { e.sem += dt; if (e.sem < 0.8 && fora) e.alvo = { x: J.x, z: J.z }; }
    if (!e.alvo) { const acesas = S.acesas.map((k) => N.campas[k]); if (acesas.length && Math.random() < 0.3) { const c = acesas[Math.floor(Math.random() * acesas.length)]; e.alvo = { x: c.x, z: c.z + 1.4 }; } else { const l = RONDA.filter(([x, z]) => Math.hypot(x - m.x, z - m.z) > 6), p = l[Math.floor(Math.random() * l.length)]; e.alvo = { x: p[0], z: p[1] }; } e.tempo = 0; }
    if (e.parada > 0) { e.parada -= dt; N.virar(m.corpo.rotation.y + Math.sin(N.t * 0.9) * 1.2, 1.4, dt); if (e.parada <= 0) { e.modo = 'ronda'; e.alvo = null; } }
    else { v = VEL[e.modo]; e.tempo = (e.tempo ?? 0) + dt; if (N.caminhar(e.alvo, v * D.veloz, dt) < 0.9 || (e.modo === 'ronda' && e.tempo > 45)) { if (e.modo === 'ronda') { e.alvo = null; if (Math.random() < 0.4) e.parada = 2.5; } else if (e.modo !== 'caca' || e.sem > 0.8) { if (d < 14) N.ruido('ela parou. Está a procurar-te', 2.4); e.modo = 'procura'; e.parada = 4.5; } } }
    if (ve && e.parada > 0) e.parada = 0;
  }
  m.animar(dt, v, S.passo === 'fuga' || e.modo === 'caca' ? 1 : e.modo === 'ronda' ? 0.05 : 0.45);
  if ((e.voz = (e.voz ?? 5) - dt) <= 0) { e.voz = 5 + Math.random() * 6; if (d < 18) { som.gemido(); if (d < 12) N.ruido(`uma mulher a chorar, ${N.lado()}`, 2.4); } } if (v > 0 && (e.pano = (e.pano ?? 0) + v * dt) > 0.9) { e.pano = 0; som.em(m.x, m.z, 0, { f: 700, q: 0.8, vol: 1.1 + v * 0.3, dur: 0.5, tipo: 'bandpass' }); }
  if (fora && e.espera <= 0 && S.passo !== 'escolha' && d < 1.15 && N.vista(J.x, J.z, m.x, m.z)) { N.apanhar(); return; }
  if (S.passo === 'fuga' && J.z < -41.4) { S.passo = 'escolha'; N.fechar('capela'); som.pancada(); N.porMonstro(0, -38.4); m.corpo.rotation.y = Math.PI; N.luzOn = true; N.legenda('A porta fecha-se atrás de ti. Do outro lado, unhas na madeira.', 6); som.unhas(); N.novidade(); }
};
const acender = (N, k) => { const c = N.campas[k]; c.chama.visible = true; N.luzCampa.position.set(c.x + 0.42, 0.75, c.z + 0.7); N.luzCampa.userData.forca = 4.5; };
const abrirCapela = (N) => { const { S, J, som } = N; S.passo = 'fuga'; som.sino(); N.abrir('capela'); const l = N.longe(); if (Math.hypot(N.m.x - J.x, N.m.z - J.z) < 13) N.porMonstro(...l); N.estado.espera = 4; N.depois(2, () => { som.grito(); N.legenda('Os quatro estão acesos. Ela já sabe onde estás, com luz ou sem ela. Corre para a capela!', 6); }); };

const escolher = (N) => {
  const m = memorias().length, caixa = document.querySelector('#escolha-botoes'); N.parar('escolha'); N.mostrar('escolha'); N.som.vozes();
  const fazer = (k) => { const f = FINAIS[k]; if (k === 'nenhuma') N.som.sino(); else if (k === 'treze') N.som.porta(); else N.som.azulejo(true); N.terminar({ titulo: f.titulo, texto: f.texto, nota: k === 'nenhuma' ? 'Encontraste o final que a casa escondia. Obrigado por jogares.' : 'Há mais dois finais. A capela fica gravada: podes voltar e escolher outra coisa.' }); };
  const b = (t, k, falta) => { const e = document.createElement('button'); e.type = 'button'; e.className = 'botao'; e.textContent = t; e.disabled = !!falta; e.dataset.final = k; e.addEventListener('click', () => fazer(k)); return e; };
  document.querySelector('#escolha-nota').textContent = m >= MEMORIAS_PRECISAS ? 'Leste o suficiente para saberes os doze nomes.' : `Para dizeres os doze nomes precisas de ${MEMORIAS_PRECISAS} memórias. Tens ${m}, dos três níveis.`; caixa.replaceChildren(b('Fugir sem dizer nada', 'treze'), b('Dizer os doze nomes', 'nenhuma', m < MEMORIAS_PRECISAS), b('Dizer o teu nome', 'restauradora')); caixa.firstChild.focus();
};

const alvos = (N, add) => {
  const { S, som, luzOn } = N;
  if (S.passo === 'campas') for (const [k, c] of Object.entries(N.campas)) {
    const f = DEFUNTOS[k]; if (S.acesas.includes(k)) { add(`c-${k}`, V(c.x, 0.8, c.z + 0.12), `${f.nome}: acesa`, () => N.legenda(`${f.nome}. ${f.frase}`, 4), 2.3); continue; }
    if (!luzOn) { add(`c-${k}`, V(c.x, 0.8, c.z + 0.12), 'Está escuro demais para ler', () => N.legenda('Precisas de luz para ler a pedra.', 2.5), 2.3); continue; }
    if (!S.lidas.includes(k)) add(`c-${k}`, V(c.x, 0.8, c.z + 0.12), 'Ler a campa', () => { S.lidas.push(k); N.novidade(); N.legenda(`${f.nome}, ${f.anos}. «${f.frase}»`, 6); }, 2.3);
    else add(`c-${k}`, V(c.x, 0.8, c.z + 0.12), `Acender a lamparina de ${f.nome === 'Avelar' ? 'Avelar, sem nome' : f.nome.split(',')[0]}`, () => { let t = 0; N.tarefa({ texto: 'A acender', feito: () => t / 2.6, passo: (dt) => { t += dt; }, fim: () => {
      som.acende(); acender(N, k); const e = N.estado; if (f.filho) { S.acesas.push(k); som.caixinha(['mi', 'sol', 'fá'], 0.4); const falta = FILHOS.length - S.acesas.length; if (!falta) { N.legenda('Um sino toca sozinho na capela.', 3); abrirCapela(N); } else { N.legenda(`É um dos filhos dela. Falta${falta > 1 ? 'm' : ''} ${falta}. Ela vem ver: sai daqui.`, 5); if (e.modo !== 'caca') { e.modo = 'luto'; e.alvo = { x: c.x, z: c.z + 1.4 }; e.parada = 0; } } }
      else { N.legenda('Não era filho dela. A chama apaga-se, e ela grita. Foge!', 5); som.grito(); N.depois(1.2, () => { N.campas[k].chama.visible = false; N.luzCampa.userData.forca = 0; }); e.modo = 'chama'; e.alvo = { x: c.x, z: c.z + 1.4 }; e.parada = 0; } N.novidade(); } }); }, 2.3);
  }
  if (!S.abertas.includes('capela') && S.passo === 'campas') add('capela', V(0, 1.3, -39.95), 'Abrir a capela', () => { som.trancada(); N.legenda('Trancada. Na madeira estão gravadas quatro chamas.', 4); }, 2);
  if (S.passo === 'escolha') { add('painel', V(0, 1.7, -52), 'Enfrentar o painel', () => escolher(N), 3.4); add('porta', V(0, 1.3, -40.5), 'Ouvir à porta', () => { som.unhas(); N.legenda('«Diz os nomes», pede ela. «Ou diz o teu.»', 4); }, 2); }
  add('descer', V(0, 1.2, 5.9), 'Voltar às caves', () => N.legenda('As grades caíram. Por aqui já não se volta.', 3), 1.6);
};

export const cemiterio = {
  id: 3, gravacao: 'figuras.n3.v1', mapa: CEMITERIO, monstro: 'viuva', Classe: Viuva, monstroEntra: (x, z) => z < -0.3, nomes: NOMES, semNome: ['cemiterio'], documentos: DOCS, ronda: RONDA, missoes, construir, alvos, atualizar, vela: 17, fundo: '#070b18', nevoa: ['#0a1020', 0.026], chuva: 0,
  inicio: { x: 0, z: 4.4, yaw: 0 }, aAbrir: 'A sair para a noite', abertura: 'O cemitério dos Avelar. Lá fora, alguém muito alto passa entre as campas.', nomeSinal: 'Quanto te vê', botaoEspecial: 'Vela', teclaEspecial: 'KeyF',
  regra: 'A Viúva segue a luz. Acende a vela só para ler e para acender as lamparinas. Se ela te vir, apaga-a (tecla F) e esconde-te atrás de uma sebe ou de um jazigo. Na casa do coveiro estás a salvo.',
  morte: ['Levou-te ao colo.', 'As lamparinas que acendeste continuam acesas, e o que leste também.'], cara: [0.07, 0.12], perto: 0.6, careta: (m, k, t, f) => { m.o.cabeca.rotation.z = -0.2 - k * 0.5 + Math.sin(t * 41) * 0.2 * f; },
  novo: () => ({ passo: 'campas', ordem: baralhar(), lidas: [], acesas: [] }), cacando: (N) => N.estado.modo === 'caca' || N.S.passo === 'fuga', chaoMole: (J) => J.z > 0.3,
  especial: (N) => { N.luzOn = !N.luzOn; if (N.luzOn) N.som.acende(); else N.som.sopro('bandpass', 700, 0.8, 0.5, 0.35, 0.4, 160); },
  regresso: (N) => (N.S.passo === 'escolha' ? { x: 0, z: -42, yaw: 0 } : { x: 0, z: 4.4, yaw: 0 }),
  renascer: (N, inicio) => { const { S, J } = N; N.luzOn = true; if (inicio) { for (const k of S.acesas) acender(N, k); if (S.passo === 'escolha') { S.feito = false; J.x = 0; J.z = -42; if (S.abertas.includes('capela')) N.fechar('capela'); } } N.estado = { modo: 'ronda', alvo: null, espera: S.passo === 'fuga' ? 7 : 3, sem: 0, parada: 0 }; if (S.passo === 'escolha') N.porMonstro(0, -38.4); else N.porMonstro(...(S.passo === 'fuga' ? [18.4, -15.4] : [0, -30.3])); if (!inicio) N.legenda('Acordas na casa do coveiro. Ela não entra aqui.', 4); },
  enfeitar: (N, dt) => { N.nev.t.value += dt; N.nev.vela.value.set(N.J.x, 1.4, N.J.z); N.nev.luz.value = N.luzOn ? 1 : 0; },
  planta: (N, q) => (q === 'blocos' ? SEBES.map(([x0, x1, z0, z1]) => ({ x0, x1, z0, z1, cor: 'rgba(120,170,120,.55)' })).concat(JAZIGOS.map(([x, z]) => ({ x0: x - 1.5, x1: x + 1.5, z0: z - 1.5, z1: z + 1.5, cor: 'rgba(238,241,245,.28)' })), [{ x0: -1.1, x1: 1.1, z0: -21.1, z1: -18.9, cor: 'rgba(238,241,245,.28)' }]) : N.S.ordem.map((k, i) => ({ x: LUGARES[i][0], z: LUGARES[i][1], cor: N.S.acesas.includes(k) ? '#ffbe64' : N.S.lidas.includes(k) ? '#dfe4ec' : 'rgba(238,241,245,.35)', texto: N.S.lidas.includes(k) ? DEFUNTOS[k].nome.split(/[ ,]/)[0] : '' }))),
};
