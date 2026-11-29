import { CONDITIONS, EXPEDITIONS, GUIDES, SITE, expeditionBySlug, levelOf } from '../config/site.js';
import { lastNumber, makeCode } from '../data/seed.js';
import { bookings, departures, users } from '../repositories/index.js';
import { addDays, daysBetween, today, yearsBetween } from '../utils/dates.js';
import { HttpError, notFound } from '../utils/httpError.js';

const MIN_GROUP = 3; // a partir daqui a saída fica garantida
const BOOK_UNTIL_DAYS = 7; // reservas fecham uma semana antes
let counter = lastNumber();

const peopleIn = (list) => list.reduce((n, b) => n + b.people.length, 0);
const active = (b) => b.status !== 'cancelada';

export function departureView(d, list = []) {
  const e = expeditionBySlug(d.slug);
  const guide = GUIDES.find((g) => g.id === d.guideId);
  const taken = peopleIn(list.filter(active));
  const free = Math.max(0, e.groupMax - taken);
  const daysAhead = daysBetween(today(), d.start);
  let status = 'aberta';
  if (d.status === 'cancelada') status = 'cancelada';
  else if (d.condition === 'adiada') status = 'adiada';
  else if (daysAhead < 0) status = 'passada';
  else if (free === 0) status = 'esgotada';
  else if (taken >= MIN_GROUP) status = 'garantida';
  return {
    id: d.id,
    slug: e.slug,
    name: e.name,
    region: e.region,
    summit: e.summit,
    level: e.level,
    levelLabel: levelOf(e.level).label,
    start: d.start,
    end: addDays(d.start, e.days - 1),
    days: e.days,
    price: e.price,
    guide: guide ? { id: guide.id, name: guide.name, initials: guide.initials } : null,
    capacity: e.groupMax,
    taken,
    free,
    status,
    condition: d.condition,
    conditionLabel: CONDITIONS[d.condition].label,
    conditionNote: d.conditionNote ?? '',
    reason: d.reason ?? null,
    bookable: !['cancelada', 'adiada', 'passada', 'esgotada'].includes(status) && daysAhead >= BOOK_UNTIL_DAYS,
  };
}

async function withCounts(list) {
  const all = await bookings.findAll();
  const by = Map.groupBy(all, (b) => b.departureId);
  return list.sort((a, b) => a.start.localeCompare(b.start)).map((d) => departureView(d, by.get(d.id) ?? []));
}

export async function listDepartures({ slug, from = today(), to } = {}) {
  return withCounts(await departures.findAll((d) => (!slug || d.slug === slug) && d.start >= from && (!to || d.start <= to)));
}

export async function getDeparture(id) {
  const d = await departures.findById(id);
  if (!d) throw notFound('Saída');
  return departureView(d, await bookings.findAll((b) => b.departureId === id));
}

export async function nextDepartureOf(slug) {
  const list = await listDepartures({ slug });
  return list.find((d) => d.bookable) ?? list[0] ?? null;
}

export function quote(e, { people = 1, rental = 0, singleRoom = 0 }) {
  const total = people * e.price + rental * SITE.rentalPrice + singleRoom * SITE.singleRoom;
  return { total, deposit: Math.round((total * SITE.depositPct) / 100) };
}

// Política de cancelamento: o que se devolve depende de quantos dias faltam
export function refundFor(b, departure, on = today()) {
  const days = daysBetween(on, departure.start);
  const paid = b.paid === 'total' ? b.total : b.paid === 'sinal' ? Math.round((b.total * SITE.depositPct) / 100) : 0;
  if (days > 60) return { days, refund: Math.max(0, paid - 50), rule: 'Mais de 60 dias antes: devolvemos tudo menos 50 € de despesas.' };
  if (days >= 30) return { days, refund: Math.max(0, paid - Math.round((b.total * SITE.depositPct) / 100)), rule: 'Entre 30 e 60 dias antes: fica o sinal, devolvemos o resto.' };
  return { days, refund: 0, rule: 'Menos de 30 dias antes: não há devolução, mas podes passar o lugar a outra pessoa.' };
}

function checkPeople(e, people, start) {
  const errors = [];
  people.forEach((p, i) => {
    const age = yearsBetween(p.birth, start);
    const min = e.level >= 3 ? 18 : 14;
    if (age < min) errors.push({ field: `people[${i}].birth`, message: `${p.name}: a idade mínima para esta expedição é ${min} anos` });
    if (age > 85) errors.push({ field: `people[${i}].birth`, message: `${p.name}: confirma a data de nascimento` });
    if (e.level === 4 && !['glaciar', 'alta'].includes(p.experience)) errors.push({ field: `people[${i}].experience`, message: `${p.name}: o Mont Blanc pede experiência anterior de glaciar` });
  });
  if (errors.length) throw new HttpError(400, 'Há participantes que não cumprem os requisitos', errors);
}

export async function createBooking(user, { departureId, people, rental = 0, singleRoom = 0 }) {
  const d = await departures.findById(departureId);
  if (!d) throw notFound('Saída');
  const e = expeditionBySlug(d.slug);
  const view = departureView(d, await bookings.findAll((b) => b.departureId === d.id));
  if (!view.bookable) throw new HttpError(409, view.status === 'esgotada' ? 'Esta saída está esgotada' : 'Esta saída já não aceita reservas');
  if (people.length > view.free) throw new HttpError(409, `Só ${view.free === 1 ? 'há 1 lugar livre' : `há ${view.free} lugares livres`} nesta saída`);
  if (rental > people.length || singleRoom > people.length) throw new HttpError(400, 'Os extras não podem ser mais do que as pessoas', [{ field: 'rental', message: 'No máximo um por pessoa' }]);
  checkPeople(e, people, d.start);
  const { total, deposit } = quote(e, { people: people.length, rental, singleRoom });
  counter += 1;
  const b = await bookings.create({
    code: makeCode(counter),
    userId: user.id,
    departureId: d.id,
    people,
    rental,
    singleRoom,
    total,
    paid: 'nada',
    status: 'pendente',
    checklist: { seguro: false, atestado: false, material: false },
  });
  return { ...bookingView(b, view), deposit };
}

function bookingView(b, departure) {
  const deposit = Math.round((b.total * SITE.depositPct) / 100);
  const policy = refundFor(b, departure);
  return { ...b, departure, deposit, policy, cancelable: ['pendente', 'confirmada'].includes(b.status) && departure.status !== 'passada' };
}

async function departureFor(b) {
  const d = await departures.findById(b.departureId);
  return departureView(d, await bookings.findAll((x) => x.departureId === d.id));
}

export async function myBookings(userId) {
  const mine = await bookings.findAll((b) => b.userId === userId);
  const out = [];
  for (const b of mine) out.push(bookingView(b, await departureFor(b)));
  return out.sort((a, b) => a.departure.start.localeCompare(b.departure.start));
}

async function ownBooking(user, id) {
  const b = await bookings.findById(id);
  if (!b || b.userId !== user.id) throw notFound('Reserva');
  return b;
}

export async function cancelBooking(user, id) {
  const b = await ownBooking(user, id);
  const dep = await departureFor(b);
  const view = bookingView(b, dep);
  if (!view.cancelable) throw new HttpError(409, 'Esta reserva já não se pode cancelar');
  const updated = await bookings.update(id, { status: 'cancelada', refund: view.policy.refund, cancelledBy: 'cliente' });
  return bookingView(updated, await departureFor(updated));
}

export async function updateChecklist(user, id, checklist) {
  const b = await ownBooking(user, id);
  const updated = await bookings.update(id, { checklist: { ...b.checklist, ...checklist } });
  return bookingView(updated, await departureFor(updated));
}

// ——— Equipa ———

export async function staffOverview() {
  const list = await withCounts(await departures.findAll((d) => d.start >= addDays(today(), -10)));
  const all = await bookings.findAll();
  const pending = all.filter((b) => b.status === 'pendente').length;
  return { departures: list, pending };
}

export async function staffDeparture(id) {
  const view = await getDeparture(id);
  const list = await bookings.findAll((b) => b.departureId === id);
  const owners = await users.findAll();
  return {
    departure: view,
    bookings: list.map((b) => ({ ...bookingView(b, view), owner: owners.find((u) => u.id === b.userId)?.name ?? '—' })),
  };
}

export async function setCondition(id, { condition, note }) {
  if (!(await departures.findById(id))) throw notFound('Saída');
  await departures.update(id, { condition, conditionNote: note ?? '' });
  return getDeparture(id);
}

export async function setPayment(id, paid) {
  const b = await bookings.findById(id);
  if (!b) throw notFound('Reserva');
  if (b.status === 'cancelada') throw new HttpError(409, 'Esta reserva está cancelada');
  const updated = await bookings.update(id, { paid, status: paid === 'nada' ? 'pendente' : 'confirmada' });
  return bookingView(updated, await departureFor(updated));
}

export async function createDeparture({ slug, start, guideId }) {
  const e = expeditionBySlug(slug);
  if (!e) throw new HttpError(400, 'Expedição desconhecida', [{ field: 'slug', message: 'Escolhe uma expedição' }]);
  if (!GUIDES.some((g) => g.id === guideId)) throw new HttpError(400, 'Guia desconhecido', [{ field: 'guideId', message: 'Escolhe um guia' }]);
  if (daysBetween(today(), start) < 14) throw new HttpError(400, 'As saídas novas têm de ser daqui a pelo menos 14 dias', [{ field: 'start', message: 'Escolhe uma data mais à frente' }]);
  const clash = await departures.findOne((d) => d.guideId === guideId && d.status !== 'cancelada' && start <= addDays(d.start, expeditionBySlug(d.slug).days - 1) && d.start <= addDays(start, e.days - 1));
  if (clash) throw new HttpError(409, 'Esse guia já tem outra saída nessas datas', [{ field: 'guideId', message: 'Guia ocupado' }]);
  const d = await departures.create({ id: `d-${slug}-${start}-${Date.now().toString(36).slice(-3)}`, slug, start, guideId, status: 'aberta', condition: 'ok' });
  return departureView(d);
}

export async function cancelDeparture(id, reason) {
  const d = await departures.findById(id);
  if (!d) throw notFound('Saída');
  if (d.status === 'cancelada') throw new HttpError(409, 'Esta saída já estava cancelada');
  await departures.update(id, { status: 'cancelada', reason });
  const affected = await bookings.findAll((b) => b.departureId === id && ['pendente', 'confirmada'].includes(b.status));
  await Promise.all(affected.map((b) => bookings.update(b.id, { status: 'cancelada', cancelledBy: 'equipa', reason, refund: b.paid === 'total' ? b.total : b.paid === 'sinal' ? Math.round((b.total * SITE.depositPct) / 100) : 0 })));
  return { departure: await getDeparture(id), affected: affected.length };
}

export const expeditionsList = () => EXPEDITIONS;
