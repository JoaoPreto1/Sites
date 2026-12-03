import { createRepository } from './createRepository.js';
import * as seed from '../data/seed.js';

export const users = createRepository(seed.users);
export const plans = createRepository(seed.plans);
export const logs = createRepository(seed.logs);
export const refreshTokens = createRepository();
