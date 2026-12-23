// Lê os horários do OpenStreetMap ("Mo-Fr 09:00-19:30; Sa 09:00-13:00") e diz se está aberto, à hora de Lisboa.
const DIAS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'], MESES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const NOMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const HORAS = /^(.*?)\s*((?:\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2}[\s,]*)+|off|closed|open)$/i;
const dois = (n) => String(n).padStart(2, '0'), hora = (m) => `${dois(Math.floor(m / 60) % 24)}:${dois(m % 60)}`;

function pascoa(a) {
  const g = a % 19, c = Math.floor(a / 100), h = (c - Math.floor(c / 4) - Math.floor((8 * c + 13) / 25) + 19 * g + 15) % 30, i = h - Math.floor(h / 28) * (1 - Math.floor(29 / (h + 1)) * Math.floor((21 - g) / 11)), j = (a + Math.floor(a / 4) + i + 2 - c + Math.floor(c / 4)) % 7;
  return Date.UTC(a, 2, 28 + i - j);
}
const FIXOS = new Set(['1-1', '4-25', '5-1', '6-10', '6-24', '8-15', '10-5', '11-1', '12-1', '12-8', '12-25']);
/** Feriados nacionais e o São João, que é o do Porto. */
export const feriado = (d) => { const p = Math.round((d - pascoa(d.getUTCFullYear())) / 864e5); return FIXOS.has(`${d.getUTCMonth() + 1}-${d.getUTCDate()}`) || [-2, 0, 60].includes(p); };

function calha(s, d) {
  if (s === 'PH') return feriado(d);
  if (s === 'easter') return +d === pascoa(d.getUTCFullYear());
  const data = /^([A-Z][a-z]{2}) (\d{1,2})$/.exec(s);
  if (data && MESES.includes(data[1])) return d.getUTCMonth() === MESES.indexOf(data[1]) && d.getUTCDate() === +data[2];
  const [a, b = a] = s.split('-').map((x) => DIAS.indexOf(x.trim())), w = d.getUTCDay();
  if (a < 0 || b < 0) return null;
  return a <= b ? w >= a && w <= b : w >= a || w <= b;
}
/** Horas de um dia: [[abre, fecha]] em minutos, ou null se o horário não se percebe. */
export function doDia(h, d) {
  if (h.trim() === '24/7') return [[0, 1440]];
  let sai = [], semana = false;
  // Uma vírgula depois de uma hora junta mais um horário ao de trás; o que está entre aspas são só notas
  const regras = h.replace(/"[^"]*"|\bPH -1 day[^;]*|\bopen\b(?=\s*(;|$|"))/g, '').replace(/(\d{2}:\d{2})\+/g, '$1').replace(/(?<=:\d{2}),\s*(?=[A-Z][a-z][ ,-])/g, ';&').split(';').map((x) => x.trim()).filter((x) => x && x !== '&');
  for (const crua of regras) {
    const junta = crua[0] === '&', r = junta ? crua.slice(1) : crua, m = HORAS.exec(r); if (!m) return null;
    const quando = m[1].replace(/:$/, '').split(',').map((x) => x.trim()).filter(Boolean), sim = quando.map((x) => calha(x, d));
    if (sim.includes(null)) return null;
    if (/^open$/i.test(m[2])) continue;
    if (!quando.length || quando.some((x) => /^(Su|Mo|Tu|We|Th|Fr|Sa)/.test(x))) semana = true;
    if (quando.length && !sim.includes(true)) continue;
    sai = [...(junta ? sai : []), ...[...m[2].matchAll(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/g)].map(([, a, b, c, e]) => { const i = +a * 60 + +b, f = +c * 60 + +e; return [i, f <= i ? f + 1440 : f]; })];
  }
  return semana ? sai : null;
}
const emLisboa = (t) => { const [a, m, d, h, n] = new Date(t).toLocaleString('sv-SE', { timeZone: 'Europe/Lisbon' }).match(/\d+/g).map(Number); return [new Date(Date.UTC(a, m - 1, d)), h * 60 + n]; };
const somar = (d, n) => new Date(+d + n * 864e5);

/** Aberto ou fechado neste momento; null quando não se sabe. */
export function estado(h, t = Date.now()) {
  if (!h) return null;
  const [d, m] = emLisboa(t), hoje = doDia(h, d), ontem = doDia(h, somar(d, -1));
  if (!hoje || !ontem) return null;
  // Num feriado, um horário que não fala de feriados pode não valer
  const duvida = feriado(d) && !/PH|24\/7/.test(h) && !new RegExp(`${MESES[d.getUTCMonth()]} ${dois(d.getUTCDate())}`).test(h);
  const ja = [...hoje, ...ontem.map(([a, b]) => [a - 1440, b - 1440])].find(([a, b]) => m >= a && m < b);
  if (ja) return { aberto: true, sempre: h.trim() === '24/7', ate: hora(ja[1] + 1440), duvida };
  for (let n = 0; n < 8; n++) { const s = (doDia(h, somar(d, n)) ?? []).map(([a]) => a).filter((a) => n || a > m).sort((a, b) => a - b)[0]; if (s !== undefined) return { aberto: false, em: n, dia: NOMES[somar(d, n).getUTCDay()], abre: hora(s), duvida }; }
  return { aberto: false, duvida };
}
export function frase(e) {
  if (!e) return 'Horário desconhecido.';
  if (e.aberto) return e.sempre ? 'Aberto sempre.' : `Aberto agora, fecha às ${e.ate}.`;
  return `Fechado agora${!e.abre ? '' : e.em === 0 ? `, abre às ${e.abre}` : e.em === 1 ? `, abre amanhã às ${e.abre}` : `, abre ${e.dia} às ${e.abre}`}.`;
}
/** A semana, com os dias iguais juntos. Usa uma semana sem feriados, para mostrar o horário normal. */
export function semana(h) {
  let seg = Date.UTC(2026, 1, 2);
  const dias = Array.from({ length: 7 }, (_, n) => { const l = doDia(h, new Date(seg + n * 864e5)); return l && (l.map(([a, b]) => `${hora(a)}–${b === 1440 ? '24:00' : hora(b)}`).join(', ') || 'Fechado'); });
  if (dias.includes(null) || h.trim() === '24/7') return [];
  const sai = [], nome = (n) => NOMES[(n + 1) % 7], grande = (t) => t[0].toUpperCase() + t.slice(1);
  for (let i = 0; i < 7;) { let j = i; while (j < 6 && dias[j + 1] === dias[i]) j++; sai.push([i === 0 && j === 6 ? 'Todos os dias' : i === j ? grande(nome(i)) : `${grande(nome(i))} ${j === i + 1 ? 'e' : 'a'} ${nome(j)}`, dias[i]]); i = j + 1; }
  return sai;
}
