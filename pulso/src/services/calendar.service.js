// Calendário .ics (RFC 5545) com os treinos do plano. Serve para descarregar uma vez ou para
// subscrever pelo link secreto: o Google Calendar e o Calendário do iPhone mostram os treinos
// e o alarme 10 minutos antes chega ao relógio ligado ao telemóvel.
import { env } from '../config/env.js';
import { bySlug } from '../data/catalogo.js';
import { alvoNaSemana, minutosDoDia, ritmo, seriesNaSemana, sessoes } from './plan.service.js';

const escapar = (s) => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

// Linhas com mais de 75 bytes continuam na seguinte, começada por um espaço
function dobrar(linha) {
  const partes = [];
  let atual = '';
  for (const ch of linha) {
    if (Buffer.byteLength(atual + ch) > 74) {
      partes.push(atual);
      atual = ` ${ch}`;
    } else atual += ch;
  }
  partes.push(atual);
  return partes.join('\r\n');
}

const carimbo = (d = new Date()) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
const local = (data, hora) => `${data.replace(/-/g, '')}T${hora.replace(':', '')}00`;

function somarMinutos(hora, min) {
  const [h, m] = hora.split(':').map(Number);
  const t = h * 60 + m + min;
  return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
}

export function planoParaIcs(plano, { nome = 'Pulso' } = {}) {
  const linhas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Pulso//Treino em casa//PT',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapar(`${nome} · treinos`)}`,
    'X-WR-TIMEZONE:Europe/Lisbon',
    'REFRESH-INTERVAL;VALUE=DURATION:PT12H',
    'BEGIN:VTIMEZONE',
    'TZID:Europe/Lisbon',
    'BEGIN:STANDARD',
    'DTSTART:19701025T020000',
    'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU',
    'TZOFFSETFROM:+0100',
    'TZOFFSETTO:+0000',
    'TZNAME:WET',
    'END:STANDARD',
    'BEGIN:DAYLIGHT',
    'DTSTART:19700329T010000',
    'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU',
    'TZOFFSETFROM:+0000',
    'TZOFFSETTO:+0100',
    'TZNAME:WEST',
    'END:DAYLIGHT',
    'END:VTIMEZONE',
  ];
  const agora = carimbo();
  const r = ritmo(plano);
  for (const s of sessoes(plano)) {
    const dia = plano.dias.find((d) => d.id === s.diaId);
    const min = minutosDoDia(dia);
    const lista = dia.blocos.principal.map((it) => `• ${bySlug.get(it.slug)?.nome ?? it.slug}: ${seriesNaSemana(it, r[s.semana - 1])} × ${alvoNaSemana(it, r[s.semana - 1])}${it.unidade === 's' ? ' s' : ''}`).join('\n');
    linhas.push(
      'BEGIN:VEVENT',
      `UID:${plano.id}-${s.data}@pulso`,
      `DTSTAMP:${agora}`,
      `DTSTART;TZID=Europe/Lisbon:${local(s.data, plano.hora)}`,
      `DTEND;TZID=Europe/Lisbon:${local(s.data, somarMinutos(plano.hora, min))}`,
      `SUMMARY:${escapar(`${dia.titulo} · ${min} min`)}`,
      `DESCRIPTION:${escapar(`Semana ${s.semana} de ${plano.semanas}\n${lista}\n\nAbrir: ${env.siteUrl}/hoje`)}`,
      `URL:${env.siteUrl}/hoje`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapar(`${dia.titulo} daqui a 10 minutos`)}`,
      'TRIGGER:-PT10M',
      'END:VALARM',
      'END:VEVENT',
    );
  }
  linhas.push('END:VCALENDAR');
  return `${linhas.map(dobrar).join('\r\n')}\r\n`;
}

// Folha de cálculo com uma linha por série feita
export function registosParaCsv(registos) {
  const cel = (v) => (/[";\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
  const linhas = [['data', 'semana', 'exercicio', 'serie', 'valor', 'unidade', 'esforco_1_10', 'como_correu', 'minutos', 'notas']];
  for (const r of [...registos].sort((a, b) => a.data.localeCompare(b.data))) {
    for (const it of r.itens) {
      it.series.forEach((v, i) => linhas.push([r.data, r.semana, bySlug.get(it.slug)?.nome ?? it.slug, i + 1, v, it.unidade === 's' ? 'segundos' : 'repeticoes', r.esforco ?? '', r.sensacao ?? '', r.duracao ?? '', r.notas ?? '']));
    }
  }
  // Ponto e vírgula: é o separador que o Excel em português abre sem perguntar
  return `\uFEFF${linhas.map((l) => l.map(cel).join(';')).join('\r\n')}\r\n`;
}
