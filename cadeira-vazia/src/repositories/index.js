import { createRepository } from './createRepository.js';
import * as seed from '../data/seed.js';

export const negocios = createRepository(seed.negocios);
export const users = createRepository(seed.users);
export const profissionais = createRepository(seed.profissionais);
export const servicos = createRepository(seed.servicos);
export const clientes = createRepository(seed.clientes);
export const marcacoes = createRepository(seed.marcacoes);
export const espera = createRepository(seed.espera);
export const vagas = createRepository(seed.vagas);
export const ofertas = createRepository(seed.ofertas);
export const refreshTokens = createRepository();
