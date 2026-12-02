import bcrypt from 'bcryptjs';
import { FABRICS } from '../config/site.js';
import { addDays, today, weekday } from '../utils/dates.js';

// Contas de demonstração (palavras-passe no README)
const hash = (p) => bcrypt.hashSync(p, 10);
const now = today();

// Próximo dia de abertura (terça a sábado) a partir de hoje + n
function openDay(n) {
  let d = addDays(now, n);
  while ([0, 1].includes(weekday(d))) d = addDays(d, 1);
  return d;
}

export const users = [
  {
    id: 'u-cliente', name: 'Rui Mendonça', email: 'cliente@linha.exemplo', phone: '+351 912 000 054', role: 'cliente', active: true, passwordHash: hash('linha-cliente-2026'),
    measures: { pescoco: 40, peito: 102, cintura: 88, anca: 100, ombro: 46.5, manga: 64, casaco: 76, entrepernas: 81 },
    createdAt: `${addDays(now, -90)}T10:00:00.000Z`,
  },
  {
    id: 'u-noiva', name: 'Marta Leal', email: 'marta@linha.exemplo', phone: '+351 913 000 112', role: 'cliente', active: true, passwordHash: hash('linha-marta-2026'),
    measures: { pescoco: 34, peito: 90, cintura: 72, anca: 96, ombro: 39, manga: 59, casaco: 68, entrepernas: 78 },
    createdAt: `${addDays(now, -30)}T10:00:00.000Z`,
  },
  { id: 'u-atelier', name: 'Teresa Varela', email: 'atelier@linha.exemplo', phone: '', role: 'atelier', active: true, passwordHash: hash('linha-atelier-2026'), measures: {}, createdAt: `${addDays(now, -900)}T10:00:00.000Z` },
];

const order = (id, number, userId, garment, fabric, options, stage, price, daysAgo) => ({
  id, number, userId, garment, fabric, options, stage, price, deposit: Math.round(price * 0.4), paid: stage >= 5 ? 'total' : 'sinal',
  history: [{ stage: 0, at: `${addDays(now, -daysAgo)}T11:00:00.000Z` }, ...Array.from({ length: stage }, (_, i) => ({ stage: i + 1, at: `${addDays(now, -daysAgo + 6 * (i + 1))}T16:00:00.000Z` }))],
  notes: '', createdAt: `${addDays(now, -daysAgo)}T11:00:00.000Z`,
});

export const orders = [
  order('o-2041', 2041, 'u-cliente', 'fato', 'principe-gales-azul', { lapela: 'pico', botoes: 'dois', forro: 'bordeaux', bolsos: 'aba' }, 2, 1370, 20),
  order('o-1987', 1987, 'u-cliente', 'sobretudo', 'camelo-cashmere', { lapela: 'entalhada', botoes: 'trespassado', forro: 'marinho', bolsos: 'aba' }, 5, 1760, 120),
  order('o-2052', 2052, 'u-noiva', 'fato', 'linho-cru', { lapela: 'xaile', botoes: 'um', forro: 'estampado', bolsos: 'vivo' }, 0, 1280, 3),
];

export const appointments = [
  { id: 'a-1', userId: 'u-cliente', orderId: 'o-2041', type: 'prova', date: openDay(4), time: '18:00', tailorId: 't-vasco', status: 'marcada', note: '2.ª prova do fato príncipe de Gales', createdAt: `${now}T09:00:00.000Z` },
  { id: 'a-2', userId: 'u-noiva', orderId: 'o-2052', type: 'consulta', date: openDay(1), time: '11:00', tailorId: 't-teresa', status: 'marcada', note: 'Fato para o casamento a 14 de junho', createdAt: `${now}T09:00:00.000Z` },
  { id: 'a-3', userId: null, guest: 'Hugo Prates', orderId: null, type: 'consulta', date: openDay(1), time: '15:00', tailorId: 't-teresa', status: 'marcada', note: '', createdAt: `${now}T09:00:00.000Z` },
  { id: 'a-4', userId: null, guest: 'Ana Correia', orderId: null, type: 'prova', date: openDay(2), time: '10:30', tailorId: 't-vasco', status: 'marcada', note: '', createdAt: `${now}T09:00:00.000Z` },
];

// Metros de cada tecido no armazém
const STOCK = { 'la-fria-marinho': 42, 'risca-carvao': 18.5, 'principe-gales-azul': 11, 'tweed-tabaco': 6.4, 'espinha-cinza': 25, 'linho-cru': 30, 'verde-garrafa': 3.1, 'seda-noite': 9.2, 'camelo-cashmere': 7.5 };
export const stock = FABRICS.map((f) => ({ id: f.slug, metres: STOCK[f.slug] ?? 10 }));
