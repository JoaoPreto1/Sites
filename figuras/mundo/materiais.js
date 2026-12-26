import * as THREE from 'three';
import { R, semear, tela, textura, sujar } from './util.js';

// metros: quantos metros cobre uma repetição da textura
const mat = (canvas, metros, o = {}) => {
  const t = textura(canvas); if (o.espelhar) t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; delete o.espelhar;
  const m = new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 2, roughness: 0.85, shadowSide: THREE.DoubleSide, ...o });
  m.userData.metros = metros;
  return m;
};
const liso = (cor, o = {}) => { const m = new THREE.MeshStandardMaterial({ color: cor, roughness: 0.6, ...o }); m.userData.metros = 1; return m; };

export const criarMateriais = () => {
  semear(97);
  const gesso = tela(512, 512, (g) => {
    g.fillStyle = '#a39d90'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9; i++) { g.strokeStyle = 'rgba(50,44,36,.5)'; g.lineWidth = R(0.6, 1.8); let x = R(512), y = R(512); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) g.lineTo((x += R(-26, 26)), (y += R(4, 34))); g.stroke(); }
    sujar(g, 512, 512, 130, 0.42);
  });
  const madeira = (tom, claro) => tela(512, 512, (g) => {
    for (let i = 0; i < 8; i++) {
      g.fillStyle = `hsl(${tom} 32% ${R(claro, claro + 6)}%)`; g.fillRect(i * 64, 0, 62, 512);
      g.globalAlpha = 0.35;
      for (let k = 0; k < 26; k++) { g.strokeStyle = R() < 0.5 ? '#000' : '#8a6238'; g.lineWidth = R(0.4, 1.4); const x = i * 64 + R(62); g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + R(-6, 6), 170, x + R(-6, 6), 340, x, 512); g.stroke(); }
      g.globalAlpha = 1;
    }
    sujar(g, 512, 512, 60, 0.35);
  });
  const pedra = tela(512, 512, (g) => { g.fillStyle = '#a89f8d'; g.fillRect(0, 0, 512, 512); sujar(g, 512, 512, 60, 0.28); });
  const xadrez = tela(1024, 1024, (g) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const escuro = (i + j) % 2;
      g.fillStyle = escuro ? '#121318' : '#bdb7a9'; g.fillRect(i * 256, j * 256, 256, 256);
      g.save(); g.beginPath(); g.rect(i * 256, j * 256, 256, 256); g.clip();
      for (let k = 0; k < 7; k++) { g.strokeStyle = escuro ? 'rgba(190,190,205,.16)' : 'rgba(70,64,60,.2)'; g.lineWidth = R(0.5, 3); let x = i * 256 + R(256), y = j * 256 + R(256); g.beginPath(); g.moveTo(x, y); for (let q = 0; q < 6; q++) g.lineTo((x += R(-50, 50)), (y += R(-50, 50))); g.stroke(); }
      g.restore(); g.strokeStyle = '#26241f'; g.lineWidth = 3; g.strokeRect(i * 256, j * 256, 256, 256);
    }
    sujar(g, 1024, 1024, 90, 0.35);
  });
  const livros = tela(1024, 512, (g) => {
    g.fillStyle = '#0a0705'; g.fillRect(0, 0, 1024, 512);
    for (let l = 0; l < 2; l++) { let x = 4; while (x < 1016) { const w = R(16, 46), h = R(165, 226), y = l * 256 + 240 - h; if (R() < 0.05) { x += w; continue; } g.fillStyle = `hsl(${[14, 28, 4, 40, 130, 210][R(6) | 0]} ${R(18, 38)}% ${R(11, 25)}%)`; g.fillRect(x, y, w - 2, h); g.fillStyle = 'rgba(200,160,80,.55)'; for (const k of [0.14, 0.2, 0.8]) g.fillRect(x + 2, y + h * k, w - 6, 2.5); x += w; } g.fillStyle = '#2a1a0f'; g.fillRect(0, l * 256 + 240, 1024, 16); }
    sujar(g, 1024, 512, 40, 0.4);
  });
  const padrao = tela(512, 512, (g) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const x = i * 128, y = j * 128; g.fillStyle = `hsl(210 14% ${R(80, 89)}%)`; g.fillRect(x, y, 128, 128);
      g.strokeStyle = '#1b3f91'; g.lineWidth = 7;
      for (const [cx, cy, a] of [[0, 0, 0], [128, 0, 1], [128, 128, 2], [0, 128, 3]]) for (const r of [26, 48]) { g.beginPath(); g.arc(x + cx, y + cy, r, (a * Math.PI) / 2, ((a + 1) * Math.PI) / 2); g.stroke(); }
      g.fillStyle = '#c99a2e'; g.beginPath(); g.moveTo(x + 64, y + 46); g.lineTo(x + 82, y + 64); g.lineTo(x + 64, y + 82); g.lineTo(x + 46, y + 64); g.fill();
      if (R() < 0.12) { g.fillStyle = '#8d8069'; g.fillRect(x, y, 128, 128); }
      g.strokeStyle = 'rgba(50,50,60,.7)'; g.lineWidth = 3; g.strokeRect(x, y, 128, 128);
    }
    sujar(g, 512, 512, 60, 0.3);
  });
  const papel = tela(512, 512, (g) => { g.fillStyle = '#5d6b5c'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(20,28,22,.35)'; g.fillRect(i * 64, 0, 26, 512); for (let j = 0; j < 8; j++) { g.fillStyle = 'rgba(190,180,140,.4)'; g.beginPath(); g.ellipse(i * 64 + 45, j * 64 + 32, 6, 12, 0.5, 0, 7); g.fill(); } } sujar(g, 512, 512, 90, 0.7); });
  const pano = tela(256, 256, (g) => { g.fillStyle = '#b9b4a6'; g.fillRect(0, 0, 256, 256); sujar(g, 256, 256, 40, 0.4); });
  return {
    gesso: mat(gesso, 3.4, { espelhar: true }),
    madeira: mat(madeira(24, 13), 1.3, { roughness: 0.6 }),
    soalho: mat(madeira(28, 24), 1.7, { roughness: 0.5 }),
    movel: mat(madeira(18, 16), 0.8, { roughness: 0.42 }),
    pedra: mat(pedra, 1.6, { roughness: 0.75, espelhar: true }),
    xadrez: mat(xadrez, 2.6, { roughness: 0.32, bumpScale: 0.5 }),
    livros: mat(livros, 1, { roughness: 0.8 }),
    padrao: mat(padrao, 0.6, { roughness: 0.3, bumpScale: 0.6 }),
    parede: mat(papel, 1.4, { roughness: 1 }),
    pano: mat(pano, 0.8, { roughness: 1, side: THREE.DoubleSide }),
    ouro: liso('#a07a35', { metalness: 0.85, roughness: 0.38 }),
    vidro: liso('#0b0f14', { roughness: 0.12, metalness: 0.6 }),
    loica: liso('#d9dad2', { roughness: 0.25 }),
    vermelho: liso('#4a0d0d', { roughness: 0.9 }),
    preto: liso('#070606', { roughness: 0.9 }),
    ferro: liso('#25252a', { metalness: 0.7, roughness: 0.5 }),
    barro: liso('#8a5136', { roughness: 0.95 }),
    papel: liso('#d8cba8', { roughness: 0.95, emissive: '#3a3222', emissiveIntensity: 0.55 }),
    cera: liso('#efe3c4', { emissive: '#7a4a18', emissiveIntensity: 0.55 }),
    tela: liso('#14100c', { roughness: 0.55 }),
    ramo: liso('#2a2b1c', { roughness: 0.95 }),
  };
};

// Materiais das caves e do cemitério
export const materiaisDeFora = () => {
  semear(211);
  const tijolo = tela(512, 512, (g) => { g.fillStyle = '#2b2622'; g.fillRect(0, 0, 512, 512); for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { g.fillStyle = `hsl(${R(8, 22)} ${R(16, 34)}% ${R(15, 27)}%)`; g.fillRect(i * 64 + (j % 2) * 32 + 2, j * 32 + 2, 60, 28); } sujar(g, 512, 512, 80, 0.6); });
  const laje = tela(1024, 1024, (g) => { g.fillStyle = '#15151a'; g.fillRect(0, 0, 1024, 1024); for (let j = 0; j < 6; j++) { let x = -R(120); while (x < 1024) { const w = R(130, 250); g.fillStyle = `hsl(${R(200, 235)} 6% ${R(22, 34)}%)`; g.fillRect(x + 3, j * 171 + 3, w - 6, 165); x += w; } } for (let i = 0; i < 14; i++) { g.strokeStyle = 'rgba(8,8,10,.8)'; g.lineWidth = R(1, 3); let x = R(1024), y = R(1024); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 7; k++) g.lineTo((x += R(-40, 40)), (y += R(-40, 40))); g.stroke(); } sujar(g, 1024, 1024, 110, 0.6); });
  const terra = tela(1024, 1024, (g) => { g.fillStyle = '#23261a'; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 9000; i++) { g.strokeStyle = `hsl(${R(50, 95)} ${R(12, 32)}% ${R(8, 25)}%)`; g.lineWidth = R(0.8, 2.4); const x = R(1024), y = R(1024); g.beginPath(); g.moveTo(x, y); g.lineTo(x + R(-7, 7), y - R(4, 16)); g.stroke(); } for (let i = 0; i < 260; i++) { g.fillStyle = `hsl(${R(18, 38)} 34% ${R(12, 24)}%)`; g.beginPath(); g.ellipse(R(1024), R(1024), R(3, 8), R(2, 5), R(3), 0, 7); g.fill(); } sujar(g, 1024, 1024, 150, 0.8); });
  const saibro = tela(512, 512, (g) => { g.fillStyle = '#4c4840'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 5200; i++) { g.fillStyle = `hsl(36 ${R(4, 14)}% ${R(18, 46)}%)`; g.beginPath(); g.ellipse(R(512), R(512), R(1, 4), R(1, 3), R(3), 0, 7); g.fill(); } sujar(g, 512, 512, 90, 0.5); });
  const buxo = tela(512, 512, (g) => { g.fillStyle = '#070a06'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 6500; i++) { g.fillStyle = `hsl(${R(80, 125)} ${R(16, 34)}% ${R(5, 21)}%)`; g.beginPath(); g.ellipse(R(512), R(512), R(2, 6), R(1.5, 4), R(3), 0, 7); g.fill(); } });
  const lapide = tela(512, 512, (g) => { g.fillStyle = '#8b8b86'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 1500; i++) { g.fillStyle = R() < 0.6 ? 'rgba(52,62,40,.16)' : 'rgba(205,205,196,.14)'; g.beginPath(); g.arc(R(512), R(512), R(1, 7), 0, 7); g.fill(); } for (let i = 0; i < 26; i++) { const x = R(512), h = R(80, 400), d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, 'rgba(20,24,18,.35)'); d.addColorStop(1, 'rgba(20,24,18,0)'); g.fillStyle = d; g.fillRect(x, 0, R(4, 26), h); } sujar(g, 512, 512, 90, 0.4); });
  return { tijolo: mat(tijolo, 1.5, { roughness: 0.92, bumpScale: 4 }), laje: mat(laje, 3.4, { roughness: 0.34, bumpScale: 2 }), terra: mat(terra, 3, { roughness: 1, bumpScale: 5 }), saibro: mat(saibro, 1.6, { roughness: 1, bumpScale: 4 }), buxo: mat(buxo, 1.3, { roughness: 1, bumpScale: 9 }), lapide: mat(lapide, 1.2, { roughness: 0.85, bumpScale: 3 }), cobre: liso('#8a4a26', { metalness: 0.8, roughness: 0.36 }), agua: liso('#020406', { roughness: 0.04, metalness: 0.5 }), carvao: liso('#08080a', { roughness: 0.75 }), brasa: liso('#1a0500', { emissive: '#ff4a10', emissiveIntensity: 2.4 }), garrafa: liso('#0f1f14', { roughness: 0.12 }), osso: liso('#a99c80', { roughness: 0.8 }) };
};
