import { createRepository } from './createRepository.js';
import * as seed from '../data/seed.js';

export const users = createRepository(seed.users);
export const bilhetes = createRepository(seed.bilhetes);
export const definicoes = createRepository(seed.definicoes);
export const refreshTokens = createRepository();
