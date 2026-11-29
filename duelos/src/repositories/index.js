import { createRepository } from './createRepository.js';
import * as seed from '../data/seed.js';
import * as extra from '../data/seed-extra.js';

export const users = createRepository(seed.users);
export const refreshTokens = createRepository();

export const duels = createRepository(seed.duels);
// Votos grátis: um por pessoa em cada duelo
export const freeVotes = createRepository();
// Compras de super-votos (pagamentos de teste)
export const orders = createRepository(seed.orders);
// Horas duplas especiais marcadas pela equipa (a das 21h às 22h é de todos os dias)
export const events = createRepository();

// Evolução dos pontos de cada duelo (um registo por duelo, com a lista de pontos)
export const history = createRepository(extra.historico);
// Últimos votos, para o "ao vivo"
export const activity = createRepository(extra.atividade);
// Argumentos de cada lado, sugestões de duelos e mensagens do contacto
export const argumentsRepo = createRepository(extra.argumentos);
export const suggestions = createRepository(extra.sugestoes);
export const messages = createRepository(extra.mensagens);
// Pedidos de levantamento dos criadores
export const payouts = createRepository(extra.levantamentos);
