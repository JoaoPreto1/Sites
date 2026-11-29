import { createRepository } from './createRepository.js';
import * as seed from '../data/seed.js';

export const users = createRepository(seed.users);
export const refreshTokens = createRepository();

export const duels = createRepository(seed.duels);
// Votos grátis: um por pessoa em cada duelo
export const freeVotes = createRepository();
// Compras de super-votos (pagamentos de teste)
export const orders = createRepository(seed.orders);
// Horas duplas especiais marcadas pela equipa (a das 21h às 22h é de todos os dias)
export const events = createRepository();
