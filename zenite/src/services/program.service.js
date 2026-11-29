import { DOME_SEATS, KINDS, ROOF_WEATHER, SHOWS, SITE, TICKETS, capacityOf, hasSeats, showBySlug } from '../config/site.js';
import { lastCode, makeCode } from '../data/seed.js';
import { reservations, schoolRequests, sessions, sky, users } from '../repositories/index.js';
import { addDays, minutesUntil, nowLocal, today } from '../utils/dates.js';
import { moonOn, nextFullMoon, nextNewMoon } from '../utils/moon.js';
import { HttpError, notFound } from '../utils/httpError.js';

const MAX_TICKETS = 10;
let codeCounter = lastCode();

const byTime = (a, b) => (a.date + a.time).localeCompare(b.date + b.time);
const activeFor = (sessionId) => reservations.findAll((r) => r.sessionId === sessionId && r.status !== 'cancelada');

export function sessionView(s, taken = []) {
  const show = showBySlug(s.show);
  const capacity = capacityOf(show);
  const sold = taken.reduce((n, r) => n + r.count, 0);
  const minutes = minutesUntil(s.date, s.time);
  return {
    id: s.id,
    show: show.slug,
    title: show.title,
    kind: show.kind,
    kindLabel: KINDS[show.kind].label,
    place: KINDS[show.kind].place,
    audience: show.audience,
    minAge: show.minAge,
    minutes: show.minutes,
    date: s.date,
    time: s.time,
    status: s.status,
    reason: s.reason ?? null,
    capacity,
    sold,
    free: Math.max(0, capacity - sold),
    prices: show.prices,
    seated: hasSeats(show),
    past: minutes < 0,
    // Vende-se até dez minutos antes de começar
    bookable: s.status === 'aberta' && minutes > 10 && sold < capacity,
  };
}

async function withCounts(list) {
  const all = await reservations.findAll((r) => r.status !== 'cancelada');
  const bySession = Map.groupBy(all, (r) => r.sessionId);
  return list.sort(byTime).map((s) => sessionView(s, bySession.get(s.id) ?? []));
}

export const listDay = async (date) => withCounts(await sessions.findAll((s) => s.date === date));
export const listRange = async (from, days) => {
  const to = addDays(from, days);
  return withCounts(await sessions.findAll((s) => s.date >= from && s.date < to));
};

export async function getSession(id) {
  const s = await sessions.findById(id);
  if (!s) throw notFound('Sessão');
  const taken = await activeFor(id);
  return { ...sessionView(s, taken), takenSeats: taken.flatMap((r) => r.seats) };
}

export async function upcomingOfShow(slug, limit = 8) {
  const now = nowLocal();
  const list = await withCounts(await sessions.findAll((s) => s.show === slug && `${s.date}T${s.time}` > now));
  return list.slice(0, limit);
}

// Próximos dias com programa (os sete seguintes, a contar de hoje)
export async function weekDays(from = today()) {
  const list = await listRange(from, 7);
  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(from, i);
    const day = list.filter((s) => s.date === date);
    return { date, count: day.length, open: day.length > 0 };
  });
}

function priceOf(show, tickets) {
  return TICKETS.reduce((sum, t) => sum + (tickets[t.key] ?? 0) * show.prices[t.key], 0);
}

export async function createReservation(user, { sessionId, seats = [], tickets }) {
  const s = await sessions.findById(sessionId);
  if (!s) throw notFound('Sessão');
  const show = showBySlug(s.show);
  const taken = await activeFor(s.id);
  const view = sessionView(s, taken);
  if (s.status !== 'aberta') throw new HttpError(409, 'Esta sessão foi cancelada');
  if (!view.bookable) throw new HttpError(409, view.free === 0 ? 'Esta sessão está esgotada' : 'Esta sessão já não aceita reservas');

  const count = TICKETS.reduce((n, t) => n + (tickets[t.key] ?? 0), 0);
  if (count < 1 || count > MAX_TICKETS) throw new HttpError(400, `Escolha entre 1 e ${MAX_TICKETS} bilhetes`, [{ field: 'tickets', message: `Entre 1 e ${MAX_TICKETS} bilhetes` }]);
  if (count > view.free) throw new HttpError(409, `Só há ${view.free} ${view.free === 1 ? 'lugar livre' : 'lugares livres'}`);

  let chosen = [];
  if (hasSeats(show)) {
    chosen = [...new Set(seats)];
    if (chosen.length !== count) throw new HttpError(400, `Escolha ${count} ${count === 1 ? 'lugar' : 'lugares'} no mapa da sala`, [{ field: 'seats', message: 'O número de lugares tem de ser igual ao de bilhetes' }]);
    if (chosen.some((x) => !DOME_SEATS.includes(x))) throw new HttpError(400, 'Há um lugar que não existe na sala');
    const busy = new Set(taken.flatMap((r) => r.seats));
    const clash = chosen.filter((x) => busy.has(x));
    if (clash.length) throw new HttpError(409, `${clash.length === 1 ? 'O lugar' : 'Os lugares'} ${clash.join(', ')} ${clash.length === 1 ? 'acabou' : 'acabaram'} de ser ${clash.length === 1 ? 'reservado' : 'reservados'}. Escolha outro${clash.length === 1 ? '' : 's'}.`, [{ field: 'seats', message: 'Lugar ocupado' }]);
  }

  codeCounter += 1;
  const clean = Object.fromEntries(TICKETS.map((t) => [t.key, tickets[t.key] ?? 0]));
  const r = await reservations.create({
    code: makeCode(codeCounter),
    userId: user.id,
    sessionId: s.id,
    seats: chosen,
    count,
    tickets: clean,
    total: priceOf(show, clean),
    status: 'confirmada',
  });
  return reservationView(r, view);
}

function reservationView(r, session) {
  const cancelable = r.status === 'confirmada' && session.status === 'aberta' && minutesUntil(session.date, session.time) > SITE.cancelHours * 60;
  return { ...r, session, cancelable };
}

export async function myReservations(userId) {
  const mine = await reservations.findAll((r) => r.userId === userId);
  const ids = new Set(mine.map((r) => r.sessionId));
  const views = new Map((await withCounts(await sessions.findAll((s) => ids.has(s.id)))).map((v) => [v.id, v]));
  return mine.map((r) => reservationView(r, views.get(r.sessionId))).sort((a, b) => byTime(a.session, b.session));
}

export async function cancelReservation(user, id) {
  const r = await reservations.findById(id);
  if (!r || r.userId !== user.id) throw notFound('Reserva');
  const session = await getSession(r.sessionId);
  const view = reservationView(r, session);
  if (!view.cancelable) throw new HttpError(409, `Só se pode cancelar até ${SITE.cancelHours} horas antes da sessão`);
  const updated = await reservations.update(id, { status: 'cancelada', cancelledBy: 'visitante' });
  return reservationView(updated, session);
}

// ——— Equipa ———

export async function staffDay(date) {
  const day = await listDay(date);
  const res = await reservations.findAll((r) => day.some((s) => s.id === r.sessionId));
  return day.map((s) => {
    const mine = res.filter((r) => r.sessionId === s.id && r.status !== 'cancelada');
    return { ...s, checkedIn: mine.filter((r) => r.status === 'usada').reduce((n, r) => n + r.count, 0), bookings: mine.length };
  });
}

export async function createSession({ show, date, time }) {
  if (!showBySlug(show)) throw new HttpError(400, 'Espetáculo desconhecido', [{ field: 'show', message: 'Escolha um espetáculo' }]);
  if (minutesUntil(date, time) < 60) throw new HttpError(400, 'A sessão tem de começar daqui a pelo menos uma hora', [{ field: 'time', message: 'Escolha uma hora mais tarde' }]);
  const same = await sessions.findOne((s) => s.date === date && s.time === time && s.status === 'aberta' && KINDS[showBySlug(s.show).kind].place === KINDS[showBySlug(show).kind].place);
  if (same) throw new HttpError(409, 'Já há uma sessão nesse sítio a essa hora', [{ field: 'time', message: 'Hora ocupada' }]);
  const created = await sessions.create({ id: `s-${date.replaceAll('-', '')}-${time.replace(':', '')}-${Date.now().toString(36).slice(-4)}`, show, date, time, status: 'aberta' });
  return sessionView(created);
}

export async function cancelSession(id, reason) {
  const s = await sessions.findById(id);
  if (!s) throw notFound('Sessão');
  if (s.status === 'cancelada') throw new HttpError(409, 'Esta sessão já estava cancelada');
  await sessions.update(id, { status: 'cancelada', reason });
  const affected = await reservations.findAll((r) => r.sessionId === id && r.status === 'confirmada');
  await Promise.all(affected.map((r) => reservations.update(r.id, { status: 'cancelada', cancelledBy: 'equipa', reason })));
  return { session: await getSession(id), refunded: affected.length };
}

export async function checkIn(rawCode) {
  const raw = rawCode.trim().toUpperCase();
  // Aceita o código com ou sem o "ZN-" à frente (um código de 4 letras pode começar por ZN)
  const code = `ZN-${raw.length > 4 ? raw.replace(/^ZN-?/, '') : raw}`;
  const r = await reservations.findOne((x) => x.code === code);
  if (!r) throw new HttpError(404, 'Não há nenhum bilhete com este código');
  const session = await getSession(r.sessionId);
  const owner = await users.findById(r.userId);
  const info = { code: r.code, name: owner?.name ?? 'Visitante', count: r.count, seats: r.seats, session: { id: session.id, title: session.title, date: session.date, time: session.time } };
  if (r.status === 'cancelada') throw new HttpError(409, 'Este bilhete foi cancelado', [{ field: 'code', message: 'Cancelado' }]);
  if (r.status === 'usada') throw new HttpError(409, 'Este bilhete já entrou', [{ field: 'code', message: 'Já usado' }]);
  if (session.date !== today()) throw new HttpError(409, `Este bilhete é para ${session.date.split('-').reverse().join('/')} às ${session.time}`);
  await reservations.update(r.id, { status: 'usada', usedAt: new Date().toISOString() });
  return info;
}

export async function listSchoolRequests() {
  return (await schoolRequests.findAll()).sort((a, b) => (a.status === 'pendente' ? -1 : 0) - (b.status === 'pendente' ? -1 : 0) || a.date.localeCompare(b.date));
}

export async function createSchoolRequest(data) {
  return schoolRequests.create({ ...data, status: 'pendente' });
}

export async function updateSchoolRequest(id, { status, staffNote }) {
  const found = await schoolRequests.findById(id);
  if (!found) throw notFound('Pedido');
  return schoolRequests.update(id, { status, staffNote: staffNote ?? '' });
}

export async function roofWeather() {
  const w = await sky.findById('telhado');
  return { ...w, ...ROOF_WEATHER[w.state] };
}

export async function setRoofWeather({ state, note }) {
  await sky.update('telhado', { state, note: note ?? '', date: today() });
  return roofWeather();
}

export async function skyTonight(date = today()) {
  return {
    moon: moonOn(date),
    nextFull: nextFullMoon(date),
    nextNew: nextNewMoon(date),
    roof: await roofWeather(),
    nights: Array.from({ length: 8 }, (_, i) => moonOn(addDays(date, i))),
  };
}

export const showsList = () => SHOWS;
