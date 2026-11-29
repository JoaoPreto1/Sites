// Dados de exemplo, todos inventados. As saídas e as reservas são calculadas a partir de hoje,
// para o calendário ter sempre datas nos próximos meses.
import bcrypt from 'bcryptjs';
import { EXPEDITIONS, GUIDES } from '../config/site.js';
import { addDays, today, weekday } from '../utils/dates.js';

const t = today();
const hash = (p) => bcrypt.hashSync(p, 10);

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}

const CLIENTS = ['Rita Valente', 'Paulo Seixas', 'Catarina Lemos', 'André Barros', 'Sara Pinho', 'Luís Godinho', 'Marta Quintela', 'Filipe Aragão'];
export const users = [
  { id: 'u-equipa', name: 'Tomás Reis', email: 'equipa@cume.exemplo', role: 'equipa', active: true, passwordHash: hash('cume-equipa-2026') },
  { id: 'u-cliente', name: 'Leonor Matos', email: 'cliente@cume.exemplo', phone: '+351 912 000 301', role: 'cliente', active: true, passwordHash: hash('cume-cliente-2026') },
  ...CLIENTS.map((name, i) => ({ id: `u-c${i}`, name, email: `cliente${i + 1}@exemplo.pt`, role: 'cliente', active: true, passwordHash: hash(`conta-de-exemplo-${i}`) })),
];

// Saídas: em cada mês da época de cada expedição, nos próximos 12 meses, ao sábado
export const departures = [];
const firstSaturday = (iso) => addDays(iso, (6 - weekday(iso) + 7) % 7);
for (let m = 0; m < 12; m++) {
  const base = new Date(`${t.slice(0, 7)}-01T12:00:00Z`);
  base.setUTCMonth(base.getUTCMonth() + m);
  const monthStart = base.toISOString().slice(0, 10);
  const month = base.getUTCMonth() + 1;
  EXPEDITIONS.forEach((e, ei) => {
    if (!e.months.includes(month)) return;
    const sats = [0, 2].map((w) => addDays(firstSaturday(monthStart), w * 7 + (ei % 2) * 7));
    for (const start of sats.slice(0, e.level >= 3 ? 2 : 1)) {
      if (start <= addDays(t, 6) || start.slice(0, 7) !== monthStart.slice(0, 7)) continue;
      const guide = GUIDES.find((g) => g.mountains.includes(e.slug));
      departures.push({ id: `d-${e.slug}-${start}`, slug: e.slug, start, guideId: guide.id, status: 'aberta', condition: 'ok', createdAt: new Date().toISOString() });
    }
  });
}
// Uma saída do Pico ainda este inverno (a montanha sobe-se o ano todo, com neve em cima)
if (!departures.some((d) => d.slug === 'pico-acores' && d.start < addDays(t, 60))) {
  const start = addDays(firstSaturday(addDays(t, 14)), 0);
  departures.unshift({ id: `d-pico-acores-${start}`, slug: 'pico-acores', start, guideId: 'g-miguel', status: 'aberta', condition: 'vigiar', createdAt: new Date().toISOString() });
}
departures.sort((a, b) => a.start.localeCompare(b.start));

// Reservas de exemplo: mais cheias nas saídas mais próximas
export const bookings = [];
let n = 5200;
const CODE = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export function makeCode(k) {
  let x = Math.imul(k, 2654435761) & 0xfffff;
  let out = '';
  for (let i = 0; i < 4; i++) {
    out += CODE[x & 31];
    x >>>= 5;
  }
  return `CM-${out}`;
}
const peopleNames = ['Hugo Faria', 'Vera Cunha', 'Bruno Neto', 'Clara Mota', 'Diogo Sá', 'Eva Rocha', 'Gil Pires', 'Ivo Lopes'];
departures.forEach((d, di) => {
  const e = EXPEDITIONS.find((x) => x.slug === d.slug);
  const r = rng(di * 7919 + 13);
  const fill = Math.round(e.groupMax * Math.max(0.1, Math.min(0.9, 0.7 - di * 0.02 + (r() - 0.5) * 0.5)));
  let taken = 0;
  while (taken < fill) {
    const size = Math.min(fill - taken, 1 + Math.floor(r() * 3));
    const owner = users[2 + Math.floor(r() * CLIENTS.length)];
    const people = Array.from({ length: size }, (_, i) => ({ name: i === 0 ? owner.name : peopleNames[Math.floor(r() * peopleNames.length)], birth: `19${70 + Math.floor(r() * 28)}-0${1 + Math.floor(r() * 9)}-1${Math.floor(r() * 9)}`, experience: e.level >= 3 ? 'glaciar' : 'trilhos', emergency: '+351 910 000 000' }));
    n += 1;
    const total = size * e.price;
    bookings.push({ id: `b-${n}`, code: makeCode(n), userId: owner.id, departureId: d.id, people, rental: 0, singleRoom: 0, total, paid: r() < 0.6 ? 'sinal' : 'total', status: 'confirmada', checklist: { seguro: r() < 0.7, atestado: r() < 0.5, material: r() < 0.6 }, createdAt: new Date().toISOString() });
    taken += size;
  }
});

// As reservas da cliente de demonstração: Gran Paradiso no verão (sinal pago) e o Pico já feito
const gp = departures.filter((d) => d.slug === 'gran-paradiso')[1] ?? departures.find((d) => d.slug === 'gran-paradiso');
if (gp) {
  // deixa lugar para os dois da demonstração
  const seats = () => bookings.filter((b) => b.departureId === gp.id).reduce((k, b) => k + b.people.length, 0);
  while (seats() > 6) bookings.splice(bookings.findIndex((b) => b.departureId === gp.id), 1);
  n += 1;
  bookings.push({ id: `b-${n}`, code: makeCode(n), userId: 'u-cliente', departureId: gp.id, people: [{ name: 'Leonor Matos', birth: '1991-04-12', experience: 'trilhos', emergency: '+351 913 000 302' }, { name: 'Rui Matos', birth: '1989-09-03', experience: 'glaciar', emergency: '+351 913 000 302' }], rental: 1, singleRoom: 0, total: 2 * 1290 + 90, paid: 'sinal', status: 'confirmada', checklist: { seguro: true, atestado: false, material: false }, createdAt: new Date().toISOString() });
}
const pastPico = { id: `d-pico-acores-${addDays(t, -95)}`, slug: 'pico-acores', start: addDays(t, -95), guideId: 'g-ines', status: 'aberta', condition: 'ok', createdAt: new Date().toISOString() };
departures.unshift(pastPico);
n += 1;
bookings.push({ id: `b-${n}`, code: makeCode(n), userId: 'u-cliente', departureId: pastPico.id, people: [{ name: 'Leonor Matos', birth: '1991-04-12', experience: 'nenhuma', emergency: '+351 913 000 302' }], rental: 0, singleRoom: 0, total: 420, paid: 'total', status: 'concluida', checklist: { seguro: true, atestado: true, material: true }, createdAt: new Date().toISOString() });

export const lastNumber = () => n;
