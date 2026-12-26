import { Noiva } from './monstros.js';

// As cópias da Noiva: cada uma guarda a sua sala. São de loiça mais velha e baça do que a dela.
const LUGARES = [['galeria', 0.3, -21], ['biblioteca', 9.6, -5.9], ['musica', 9.6, -20.4], ['musica', 4.2, -23.6], ['jantar', 12, -9.6], ['espelhos', 14.2, -31], ['espelhos', 18.2, -26], ['rouparia', 22.1, -20.7], ['rouparia', 26.2, -15.9], ['estufa', 26.4, -9.6], ['arquivo', 23.1, -25.2]];
export const criarCopias = (cena, cab, reflete) => {
  cab.loica = { color: '#d6d0c6', roughness: 0.27, clearcoat: 0.8 };
  return LUGARES.map(([zona, x, z], i) => {
    const e = new Noiva(cena, cab, reflete, { tipo: 'copia', copia: true, painel: 0, zona, casa: [x, z], x, z, veloz: 0.75, jeito: ((i * 7) % 11) / 5 - 1 }), k = 0.95 + ((i * 5) % 11) * 0.008;
    e.corpo.scale.setScalar(k); e.pose(0); return e;
  });
};
