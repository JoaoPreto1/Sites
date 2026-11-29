// Dados de exemplo, todos inventados. As sessões e as reservas são calculadas a partir de hoje,
// para a demonstração ter sempre programa nos próximos dias.
import bcrypt from 'bcryptjs';
import { DOME_SEATS, SHOWS, capacityOf, hasSeats } from '../config/site.js';
import { addDays, today, weekday } from '../utils/dates.js';

const t = today();
const hash = (p) => bcrypt.hashSync(p, 10);

// Gerador previsível: a mesma data dá sempre a mesma ocupação
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

export const users = [
  { id: 'u-equipa', name: 'Marta Lobo', email: 'equipa@zenite.exemplo', role: 'equipa', active: true, passwordHash: hash('zenite-equipa-2026') },
  { id: 'u-visita', name: 'Rui Fontes', email: 'visitante@zenite.exemplo', phone: '+351 910 000 101', role: 'visitante', active: true, passwordHash: hash('zenite-visita-2026') },
  ...['Beatriz Neves', 'Duarte Moura', 'Lia Carvalho', 'Hugo Prates', 'Teresa Simões', 'Nuno Abreu'].map((name, i) => ({
    id: `u-v${i}`,
    name,
    email: `visitante${i + 1}@exemplo.pt`,
    role: 'visitante',
    active: true,
    passwordHash: hash(`conta-de-exemplo-${i}`),
  })),
];

// Programa da semana: o que passa em cada dia e a que horas (segunda está fechado)
const WEEKDAY_PLAN = [
  ['10:30', 'primeiros-ceus'],
  ['11:30', 'sistema-solar'],
  ['15:00', 'lua'],
  ['16:30', 'andromeda'],
  ['18:00', 'nebulosas'],
];
const WEEKEND_PLAN = [
  ['10:30', 'primeiros-ceus'],
  ['11:30', 'sistema-solar'],
  ['14:30', 'lua'],
  ['16:00', 'andromeda'],
  ['17:30', 'sistema-solar'],
  ['19:00', 'nebulosas'],
];

function planFor(iso) {
  const wd = weekday(iso);
  if (wd === 1) return [];
  const plan = wd === 0 || wd === 6 ? [...WEEKEND_PLAN] : [...WEEKDAY_PLAN];
  if (wd === 5 || wd === 6) plan.push(['21:00', 'observacao']);
  if (wd === 6) plan.push(['22:30', 'concerto']);
  return plan;
}

export const sessions = [];
for (let d = -3; d < 21; d++) {
  const iso = addDays(t, d);
  for (const [time, slug] of planFor(iso)) {
    sessions.push({ id: `s-${iso.replaceAll('-', '')}-${time.replace(':', '')}`, show: slug, date: iso, time, status: 'aberta', createdAt: new Date().toISOString() });
  }
}

// Ocupação de exemplo: lugares já vendidos a pessoas fictícias, mais cheios ao fim de semana e nos dias mais próximos
export const reservations = [];
let code = 4100;
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
// Código curto do bilhete: o número da reserva baralhado (multiplicar por um ímpar não repete códigos)
export function makeCode(n) {
  let x = Math.imul(n, 2654435761) & 0xfffff;
  let out = '';
  for (let i = 0; i < 4; i++) {
    out += CODE_CHARS[x & 31];
    x >>>= 5;
  }
  return `ZN-${out}`;
}

for (const s of sessions) {
  const show = SHOWS.find((x) => x.slug === s.show);
  const r = rng(Number(s.id.replace(/\D/g, '').slice(-9)));
  const daysAhead = (new Date(`${s.date}T12:00:00Z`) - new Date(`${t}T12:00:00Z`)) / 86400000;
  const weekend = [0, 6].includes(weekday(s.date));
  const target = Math.max(0, Math.min(0.92, (weekend ? 0.75 : 0.45) - Math.max(0, daysAhead) * 0.03 + r() * 0.2));
  const want = Math.round(capacityOf(show) * target);
  const free = hasSeats(show) ? [...DOME_SEATS] : null;
  let sold = 0;
  while (sold < want) {
    const group = Math.min(want - sold, 1 + Math.floor(r() * 4));
    let seats = [];
    if (free) {
      const start = Math.floor(r() * free.length);
      seats = free.splice(Math.min(start, free.length - group), group);
    }
    code += 1;
    const owner = users[2 + Math.floor(r() * 6)];
    const tickets = { adulto: Math.max(1, group - 1), crianca: group > 1 ? 1 : 0, senior: 0 };
    const total = tickets.adulto * show.prices.adulto + tickets.crianca * show.prices.crianca;
    const past = daysAhead < 0;
    reservations.push({ id: `r-${code}`, code: makeCode(code), userId: owner.id, sessionId: s.id, seats, count: group, tickets, total, status: past ? 'usada' : 'confirmada', createdAt: new Date().toISOString() });
    sold += group;
  }
}

// As reservas do visitante de demonstração: uma futura com lugares na fila C, outra no telhado e uma já usada
const pick = (slug, from) => sessions.find((s) => s.show === slug && s.date >= from);
const demo = [
  [pick('andromeda', addDays(t, 2)), ['C12', 'C13'], { adulto: 1, crianca: 1, senior: 0 }],
  [pick('observacao', addDays(t, 1)), [], { adulto: 2, crianca: 0, senior: 0 }],
  [sessions.find((s) => s.show === 'lua' && s.date < t), ['B4', 'B5', 'B6'], { adulto: 2, crianca: 1, senior: 0 }],
];
for (const [s, seats, tickets] of demo) {
  if (!s) continue;
  const show = SHOWS.find((x) => x.slug === s.show);
  // Tira estes lugares a quem os tinha na ocupação de exemplo
  for (const other of reservations.filter((x) => x.sessionId === s.id)) other.seats = other.seats.filter((x) => !seats.includes(x));
  code += 1;
  const count = tickets.adulto + tickets.crianca + tickets.senior;
  const total = tickets.adulto * show.prices.adulto + tickets.crianca * show.prices.crianca + tickets.senior * show.prices.senior;
  reservations.push({ id: `r-${code}`, code: makeCode(code), userId: 'u-visita', sessionId: s.id, seats, count, tickets, total, status: s.date < t ? 'usada' : 'confirmada', createdAt: new Date().toISOString() });
}
export const lastCode = () => code;

export const schoolRequests = [
  { id: 'e-1', school: 'Escola Básica de Santa Clara', contact: 'Paula Fernandes', email: 'paula.fernandes@escola.exemplo', phone: '+351 239 000 201', program: '1ciclo', students: 46, date: addDays(t, 9), notes: 'Duas turmas do 3.º ano. Uma aluna em cadeira de rodas.', status: 'pendente', createdAt: new Date().toISOString() },
  { id: 'e-2', school: 'Agrupamento de Escolas do Mondego', contact: 'Jorge Teles', email: 'jorge.teles@escola.exemplo', phone: '+351 239 000 202', program: 'secundario', students: 28, date: addDays(t, 15), notes: 'Turma de Física do 11.º ano.', status: 'pendente', createdAt: new Date().toISOString() },
  { id: 'e-3', school: 'Jardim de Infância Pequenos Astros', contact: 'Sónia Rebelo', email: 'sonia.rebelo@escola.exemplo', phone: '+351 239 000 203', program: 'pre', students: 18, date: addDays(t, 4), notes: '', status: 'aprovado', staffNote: 'Confirmado para as 10:00, antes da abertura.', createdAt: new Date().toISOString() },
];

export const sky = [{ id: 'telhado', state: 'limpo', note: 'Previsão de céu limpo a partir das 20h. Tragam um casaco.', date: t }];
