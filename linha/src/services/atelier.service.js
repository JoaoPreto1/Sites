import { APPOINTMENTS, FABRICS, GARMENTS, HOURS, MEASURES, OPTIONS, SITE, STAGES, TAILORS, fabricBySlug, garmentBySlug, tierOf } from '../config/site.js';
import { appointments, orders, stock, users } from '../repositories/index.js';
import { addDays, daysBetween, minutesUntil, today, weekday } from '../utils/dates.js';
import { HttpError, notFound } from '../utils/httpError.js';

const toMin = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const toTime = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const round = (n) => Math.round(n * 10) / 10;

// ——— Tecidos ———

export async function fabricsWithStock() {
  const all = await stock.findAll();
  const metres = Object.fromEntries(all.map((s) => [s.id, s.metres]));
  return FABRICS.map((f) => ({ ...f, metres: metres[f.slug] ?? 0, tierLabel: tierOf(f.tier).label, extra: tierOf(f.tier).extra }));
}

export async function fabricWithStock(slug) {
  const f = fabricBySlug(slug);
  if (!f) throw notFound('Tecido');
  const s = await stock.findById(slug);
  return { ...f, metres: s?.metres ?? 0, tierLabel: tierOf(f.tier).label, extra: tierOf(f.tier).extra };
}

// ——— Preço de uma peça ———

export function quote({ garment, fabric, options = {} }) {
  const g = garmentBySlug(garment);
  const f = fabricBySlug(fabric);
  if (!g) throw new HttpError(400, 'Escolha uma peça', [{ field: 'garment', message: 'Peça desconhecida' }]);
  if (!f) throw new HttpError(400, 'Escolha um tecido', [{ field: 'fabric', message: 'Tecido desconhecido' }]);
  const lines = [{ label: g.name, value: g.price }];
  const tier = tierOf(f.tier);
  if (tier.extra) lines.push({ label: `Tecido ${tier.label.toLowerCase()} (${f.name})`, value: tier.extra });
  const chosen = {};
  for (const [key, opt] of Object.entries(OPTIONS)) {
    // As calças não têm lapela, fecho, forro nem bolsos à escolha
    if (!g.options.includes(key)) continue;
    const value = options[key] && opt.values[options[key]] ? options[key] : Object.keys(opt.values)[0];
    chosen[key] = value;
    const [label, extra] = opt.values[value];
    if (extra) lines.push({ label: `${opt.label}: ${label.toLowerCase()}`, value: extra });
  }
  const total = lines.reduce((s, l) => s + l.value, 0);
  return { garment: g.slug, fabric: f.slug, options: chosen, lines, total, deposit: Math.round((total * SITE.depositPct) / 100), metres: g.metres, weeks: SITE.weeks };
}

// ——— Encomendas ———

const describe = (o) => {
  const g = garmentBySlug(o.garment);
  const f = fabricBySlug(o.fabric);
  return {
    ...o,
    garmentName: g.name,
    fabricName: f.name,
    fabricBase: f.base,
    fabricLine: f.line,
    fabricPattern: f.pattern,
    optionLabels: Object.entries(o.options).map(([k, v]) => `${OPTIONS[k].label}: ${OPTIONS[k].values[v]?.[0] ?? v}`),
    stageLabel: STAGES[o.stage].label,
    stages: STAGES.map((s, i) => ({ ...s, done: i < o.stage, current: i === o.stage, at: o.history.find((h) => h.stage === i)?.at ?? null })),
  };
};

export async function createOrder(user, data) {
  const q = quote(data);
  const s = await stock.findById(q.fabric);
  if (!s || s.metres < q.metres) throw new HttpError(409, 'Já não temos metros suficientes deste tecido para esta peça. Escolha outro ou escreva-nos.', [{ field: 'fabric', message: 'Sem metros suficientes' }]);
  await stock.update(q.fabric, { metres: round(s.metres - q.metres) });
  const all = await orders.findAll();
  const number = Math.max(2000, ...all.map((o) => o.number)) + 1;
  const created = await orders.create({
    number,
    userId: user.id,
    garment: q.garment,
    fabric: q.fabric,
    options: q.options,
    stage: 0,
    price: q.total,
    deposit: q.deposit,
    paid: 'nada',
    notes: data.notes ?? '',
    history: [{ stage: 0, at: new Date().toISOString() }],
  });
  return describe(created);
}

export async function myOrders(userId) {
  const list = await orders.findAll((o) => o.userId === userId);
  return list.sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map(describe);
}

// ——— Provas e consultas ———

const tailorName = (id) => TAILORS.find((t) => t.id === id)?.name ?? '';
const overlaps = (a, b) => toMin(a.time) < toMin(b.time) + APPOINTMENTS[b.type].minutes && toMin(b.time) < toMin(a.time) + APPOINTMENTS[a.type].minutes;

export const bookableDays = (n = 21) => Array.from({ length: n }, (_, i) => addDays(today(), i + 1)).filter((d) => HOURS.days.includes(weekday(d)));

// Horas livres de um dia: para cada hora, quais alfaiates estão livres
export async function slots(date, type) {
  if (!bookableDays(60).includes(date)) return [];
  const minutes = APPOINTMENTS[type].minutes;
  const taken = await appointments.findAll((a) => a.date === date && a.status === 'marcada');
  const out = [];
  for (let m = toMin(HOURS.open); m + minutes <= toMin(HOURS.close); m += HOURS.step) {
    const time = toTime(m);
    if (minutesUntil(date, time) < 120) continue;
    const free = TAILORS.filter((t) => !taken.some((a) => a.tailorId === t.id && overlaps(a, { time, type })));
    if (free.length) out.push({ time, tailors: free.map((t) => t.id) });
  }
  return out;
}

export async function book(user, { type, date, time, tailorId, orderId, note }) {
  if ((type === 'prova' || type === 'entrega') && !orderId) throw new HttpError(400, 'Escolha a encomenda para a prova', [{ field: 'orderId', message: 'Escolha a encomenda' }]);
  if (orderId) {
    const o = await orders.findById(orderId);
    if (!o || o.userId !== user.id) throw notFound('Encomenda');
    if (type === 'entrega' && o.stage < 4) throw new HttpError(409, 'Esta peça ainda não está pronta para levantar.');
  }
  const free = (await slots(date, type)).find((s) => s.time === time);
  if (!free) throw new HttpError(409, 'Essa hora já não está livre. Escolha outra.', [{ field: 'time', message: 'Hora ocupada' }]);
  const tailor = tailorId && free.tailors.includes(tailorId) ? tailorId : free.tailors[0];
  const created = await appointments.create({ userId: user.id, orderId: orderId ?? null, type, date, time, tailorId: tailor, status: 'marcada', note: note ?? '' });
  return { ...created, typeLabel: APPOINTMENTS[type].label, tailorName: tailorName(tailor) };
}

export async function myAppointments(userId) {
  const list = await appointments.findAll((a) => a.userId === userId);
  return list
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
    .map((a) => ({ ...a, typeLabel: APPOINTMENTS[a.type].label, tailorName: tailorName(a.tailorId), canCancel: a.status === 'marcada' && minutesUntil(a.date, a.time) >= 24 * 60, past: minutesUntil(a.date, a.time) < 0 }));
}

export async function cancelAppointment(user, id, { force = false } = {}) {
  const a = await appointments.findById(id);
  if (!a || (!force && a.userId !== user.id)) throw notFound('Marcação');
  if (a.status !== 'marcada') throw new HttpError(409, 'Esta marcação já foi cancelada.');
  if (!force && minutesUntil(a.date, a.time) < 24 * 60) throw new HttpError(409, 'Só pode desmarcar até 24 horas antes. Ligue-nos para o atelier.');
  return appointments.update(id, { status: 'cancelada' });
}

// ——— Medidas ———

export async function saveMeasures(userId, values) {
  const u = await users.findById(userId);
  const measures = { ...u.measures };
  for (const [key] of MEASURES) if (values[key] !== undefined) measures[key] = values[key];
  await users.update(userId, { measures });
  return measures;
}

// ——— Atelier ———

export async function overview(date) {
  const [all, list, people, fabrics] = await Promise.all([appointments.findAll((a) => a.status === 'marcada'), orders.findAll(), users.findAll(), fabricsWithStock()]);
  const name = Object.fromEntries(people.map((u) => [u.id, u.name]));
  const days = bookableDays(14);
  // Sem dia pedido: abre no primeiro dia com marcações (ou hoje)
  date ??= [today(), ...days].find((d) => all.some((a) => a.date === d)) ?? today();
  const day = all
    .filter((a) => a.date === date)
    .sort((a, b) => a.time.localeCompare(b.time))
    .map((a) => ({ ...a, client: name[a.userId] ?? a.guest ?? '—', typeLabel: APPOINTMENTS[a.type].label, end: toTime(toMin(a.time) + APPOINTMENTS[a.type].minutes) }));
  const active = list
    .filter((o) => o.stage < STAGES.length)
    .sort((a, b) => a.stage - b.stage || b.createdAt.localeCompare(a.createdAt))
    .map((o) => ({ ...describe(o), client: name[o.userId] ?? '—', days: daysBetween(o.createdAt.slice(0, 10), today()) }));
  return {
    date,
    days: [today(), ...days].filter((d, i, a) => a.indexOf(d) === i),
    tailors: TAILORS,
    agenda: day,
    orders: active,
    stages: STAGES,
    lowStock: fabrics.filter((f) => f.metres < Math.max(...GARMENTS.map((g) => g.metres))).map((f) => ({ slug: f.slug, name: f.name, metres: f.metres })),
    fabrics: fabrics.map((f) => ({ slug: f.slug, name: f.name, metres: f.metres, base: f.base, line: f.line, pattern: f.pattern })),
  };
}

export async function setStage(id, stage) {
  const o = await orders.findById(id);
  if (!o) throw notFound('Encomenda');
  const history = [...o.history.filter((h) => h.stage < stage), ...(stage > 0 && !o.history.some((h) => h.stage === stage) ? [{ stage, at: new Date().toISOString() }] : o.history.filter((h) => h.stage === stage))];
  return describe(await orders.update(id, { stage, history }));
}

export async function setPaid(id, paid) {
  const o = await orders.findById(id);
  if (!o) throw notFound('Encomenda');
  return describe(await orders.update(id, { paid }));
}

export async function setStock(slug, metres) {
  if (!fabricBySlug(slug)) throw notFound('Tecido');
  return stock.update(slug, { metres });
}
