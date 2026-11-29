import { createRepository } from './createRepository.js';
import * as seed from '../data/seed.js';

export const users = createRepository(seed.users);
export const refreshTokens = createRepository();

export const sessions = createRepository(seed.sessions);
export const reservations = createRepository(seed.reservations);
export const schoolRequests = createRepository(seed.schoolRequests);
// Estado do céu para a observação no telhado (a equipa atualiza ao fim da tarde)
export const sky = createRepository(seed.sky);
