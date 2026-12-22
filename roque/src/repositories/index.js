import { createRepository } from './createRepository.js';
import * as seed from '../data/seed.js';

export const users = createRepository(seed.users);
export const torneios = createRepository(seed.torneios);
export const jogos = createRepository(seed.jogos);
export const partidas = createRepository(seed.partidas);
export const aulas = createRepository(seed.aulas);
export const inscricoes = createRepository(seed.inscricoes);
export const reservas = createRepository(seed.reservas);
export const refreshTokens = createRepository();
