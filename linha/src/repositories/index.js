import { createRepository } from './createRepository.js';
import * as seed from '../data/seed.js';

export const users = createRepository(seed.users);
export const orders = createRepository(seed.orders);
export const appointments = createRepository(seed.appointments);
export const stock = createRepository(seed.stock);
export const refreshTokens = createRepository();
