import bcrypt from 'bcryptjs';
import { SALAS } from './salas.js';

const HORA = 60 * 60 * 1000;
const ha = (horas) => new Date(Date.now() - horas * HORA).toISOString();

// A conta e as mensagens são inventadas
export const users = [{ id: 'u-dono', name: 'Dono da galeria', email: 'dono@margem.exemplo', role: 'dono', active: true, passwordHash: bcrypt.hashSync('margem-demo-2026', 10) }];

export const mensagens = [
  ['Rita', 'Fui de avião até aos terraços e fiquei lá em cima sentada.', 2, 'pendente'],
  ['Duarte', 'Cinco ricochetes. Alguém faz melhor?', 9, 'publicada'],
  ['Leonor', 'O chão da galeria parece mesmo molhado.', 26, 'publicada'],
  ['Hugo', 'Passei meia hora a abanar a árvore.', 31, 'publicada'],
  ['Carlota', 'Volto quando anoitecer.', 50, 'publicada'],
  ['Simão', 'O meu preferido é o que respira.', 74, 'publicada'],
  ['Alda', 'Deixo aqui um barco para a minha neta encontrar.', 98, 'publicada'],
].map(([nome, texto, h, estado], i) => ({ id: `m-${i + 1}`, nome, texto, estado, createdAt: ha(h) }));

export const paredes = Object.entries(SALAS).map(([id, obras]) => ({ id, obras }));
