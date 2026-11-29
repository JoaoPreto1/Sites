import { createRepository } from './createRepository.js';
import * as seed from '../data/seed.js';

export const users = createRepository(seed.users);
export const refreshTokens = createRepository();

export const departures = createRepository(seed.departures);
export const bookings = createRepository(seed.bookings);
