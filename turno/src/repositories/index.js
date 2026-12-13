import { createRepository } from './createRepository.js';
import * as seed from '../data/seed.js';

export const restaurantes = createRepository(seed.restaurantes);
export const users = createRepository(seed.users);
export const turnos = createRepository(seed.turnos);
export const ponto = createRepository(seed.ponto);
export const trocas = createRepository(seed.trocas);
export const notificacoes = createRepository(seed.notificacoes);
export const refreshTokens = createRepository();
