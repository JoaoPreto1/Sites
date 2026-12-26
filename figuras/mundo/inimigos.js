import * as THREE from 'three';
import { dama, coberto, garras, materiaisLoica } from './corpo.js';

// Quem anda pela casa. mortal: apanha-te. Os cobertos só te roubam a vela, até ao fim do capítulo.
export class Inimigo {
  constructor(cena, { tipo, painel = 0, zona = null, poses, cara, veloz = 1, casa, reflete }) {
    Object.assign(this, { tipo, painel, zona, cara, veloz, casa, pano: tipo === 'coberto', x: casa[0], z: casa[1], ativa: false, mexe: false, vista: false, graca: 1, desde: 0, espera: 0, olhada: 0, fora: 0, susto: 0 });
    this.corpo = new THREE.Group(); this.corpo.add(...poses); cena.add(this.corpo);
    if (reflete) { this.reflexo = this.corpo.clone(); this.reflexo.traverse((o) => { o.castShadow = false; }); this.reflexo.scale.y = -1; cena.add(this.reflexo); }
    // Peças que se animam, por pose: a cabeça e tudo o que sabe abrir a boca
    this.vivas = [this.corpo, this.reflexo].filter(Boolean).map((g) => g.children.map((p) => { const bocas = []; p.traverse((o) => { if (o.morphTargetInfluences?.length) bocas.push(o); }); const cab = p.getObjectByName('cabeca'); return { bocas, cab, z: cab?.rotation.z ?? 0, x: cab?.rotation.x ?? 0, extra: p.getObjectByName('extra'), madeixas: p.getObjectByName('madeixas') }; }));
    this.pose(0); this.corpo.visible = false; if (this.reflexo) this.reflexo.visible = false;
  }
  pose(n) { this.atual = n; for (const g of [this.corpo, this.reflexo]) g?.children.forEach((c, i) => { c.visible = i === Math.min(n, g.children.length - 1); }); }
  // abre: 0 a 1. tomba e ergue: quanto a cabeça se desvia da pose, em radianos
  expressao(abre, tomba = 0, ergue = 0) {
    this.abre = abre; for (const g of this.vivas) { const v = g[Math.min(this.atual, g.length - 1)]; for (const b of v.bocas) b.morphTargetInfluences[0] = abre; if (v.cab) { v.cab.rotation.z = v.z + tomba; v.cab.rotation.x = v.x + ergue; if (v.madeixas) v.madeixas.rotation.z = -v.cab.rotation.z * 0.92; } if (v.extra && this.tipo === 'mariana') v.extra.scale.set(1 + abre * 0.25, 1 + abre * 0.25, 1 + abre * 0.8); }
  }
  alturaCara() { const c = this.vivas[0][Math.min(this.atual, this.vivas[0].length - 1)].cab; if (!c) return this.cara; this.corpo.updateMatrixWorld(true); return c.getWorldPosition(new THREE.Vector3()).y - this.corpo.position.y - 0.03; }
  por(x, z) { this.x = x; this.z = z; this.desde = 0; this.olhada = 0; this.corpo.position.set(x, 0, z); }
  acordar(x = this.casa[0], z = this.casa[1], espera = 1.5) { this.ativa = true; this.espera = espera; this.por(x, z); this.pose(0); this.corpo.visible = true; }
  adormecer() { this.ativa = false; this.mexe = false; this.corpo.visible = false; }
  olharPara(x, z) { this.corpo.rotation.y = Math.atan2(x - this.x, z - this.z); }
  refletir(ver) { const r = this.reflexo; if (!r) return; r.visible = ver && this.corpo.visible; r.position.copy(this.corpo.position).setY(-this.corpo.position.y); r.rotation.copy(this.corpo.rotation); }
}

export const criarInimigos = (cena, M, reflete) => {
  const L = materiaisLoica(), pano = M.pano.clone(); pano.vertexColors = true; pano.side = THREE.DoubleSide;
  const damas = {
    2: new Inimigo(cena, { tipo: 'constanca', painel: 2, cara: 1.62, veloz: 0.95, casa: [17, -10.6], reflete, poses: [
      dama(L, 'constanca', { maos: [[-0.27, 0.72, 0.12], [0.25, 0.7, 0.16]], rosto: { z: 0.3 } }),
      dama(L, 'constanca', { maos: [[-0.3, 1.0, 0.42], [0.24, 0.75, 0.2]], rosto: { z: -0.5, y: 0.25 }, boca: 0.4, curva: 0.18 }),
      dama(L, 'constanca', { maos: [[-0.2, 1.42, 0.52], [0.22, 1.36, 0.55]], rosto: { z: 0.35, x: -0.2 }, boca: 1, curva: 0.3, dedos: 0.3 })] }),
    5: new Inimigo(cena, { tipo: 'mariana', painel: 5, cara: 1.62, veloz: 0.8, casa: [4.4, -25.6], reflete, poses: [
      dama(L, 'mariana', { maos: [[-0.25, 0.66, 0.1], [0.14, 1.12, 0.3]], rosto: { x: 0.35 } }),
      dama(L, 'mariana', { maos: [[-0.42, 0.95, 0.3], [0.2, 1.05, 0.36]], rosto: { z: 0.6, x: 0.1 }, curva: 0.3, dedos: 0.32 }),
      dama(L, 'mariana', { maos: [[-0.24, 1.4, 0.5], [0.24, 1.4, 0.5]], rosto: { z: -0.25, x: -0.25 }, curva: 0.35, dedos: 0.34 })] }),
    7: new Inimigo(cena, { tipo: 'leonor', painel: 7, cara: 1.62, veloz: 1.2, casa: [0, -28], reflete, poses: [
      dama(L, 'leonor', { maos: [[-0.3, 0.7, 0.1], [0.24, 1.2, 0.28]], rosto: { z: 0.18 }, boca: 0.15 }),
      dama(L, 'leonor', { maos: [[-0.34, 1.05, 0.45], [0.3, 1.0, 0.25]], rosto: { z: 0.75 }, boca: 0.6, curva: 0.25, dedos: 0.3 }),
      dama(L, 'leonor', { maos: [[-0.2, 1.42, 0.55], [0.25, 1.3, 0.42]], rosto: { z: -0.3, x: -0.22 }, boca: 1.25, curva: 0.3, dedos: 0.32 })] }),
  };
  const osso = M.loica.clone(); osso.vertexColors = true; osso.color.set('#b9ab93');
  const tipos = [[{ boca: 0.3, inclina: 0.25 }, { boca: 0.8, inclina: -0.3, curva: 0.35 }, { alcance: 1, boca: 1.5, inclina: 0.2, curva: 0.4 }], [{ boca: 0.6, inclina: -0.45, curva: 0.3 }, { alcance: 0.7, boca: 1, inclina: 0.35, curva: 0.3 }, { alcance: 1.1, boca: 1.8, inclina: -0.25, curva: 0.45 }]].map((l) => l.map((o) => coberto(pano, osso, o)));
  const cobertos = [['galeria', 0.3, -21], ['biblioteca', 9.6, -5.9], ['musica', 9.6, -20.4], ['musica', 4.2, -23.6], ['jantar', 12, -9.6], ['espelhos', 14.2, -31], ['espelhos', 18.2, -26], ['rouparia', 22.1, -20.7], ['rouparia', 26.2, -15.9], ['estufa', 26.4, -9.6], ['arquivo', 23.1, -25.2]]
    .map(([zona, x, z], i) => new Inimigo(cena, { tipo: 'coberto', zona, cara: 1.68, veloz: 0.75, casa: [x, z], reflete, poses: tipos[i % 2].map((p) => p.clone()) }));
  return { damas, cobertos, garras: garras(L) };
};
