import { createRepository } from './createRepository.js';
import * as seed from '../data/seed.js';

export const users = createRepository(seed.users);
export const mensagens = createRepository(seed.mensagens);
export const paredes = createRepository(seed.paredes);
export const refreshTokens = createRepository();
