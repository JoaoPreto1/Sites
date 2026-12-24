import { createRepository } from './createRepository.js';
import * as seed from '../data/seed.js';

export const users = createRepository(seed.users);
export const lanternas = createRepository(seed.lanternas);
export const notas = createRepository(seed.notas);
export const refreshTokens = createRepository();
