import { REGRAS } from '../config/site.js';
import { duracao, hhmm, horas, inicioSemana, minutos, somarDias } from '../utils/tempo.js';

const ONDE = { sala: 'na sala', cozinha: 'na cozinha', bar: 'no bar' };
const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const diaNome = (dt) => DIAS[new Date(`${dt.slice(0, 10)}T00:00:00Z`).getUTCDay()];
const quando = (t) => `${diaNome(t.inicio)} ${hhmm(t.inicio)}–${hhmm(t.fim)}`;
const h = (min) => `${String(horas(min)).replace('.', ',')} h`;

// Confirma um turno contra os outros turnos da mesma pessoa.
// erros: o turno não pode ficar assim. avisos: pode, mas a gerência deve saber.
export function verificar(novo, outros, pessoa) {
  const erros = [];
  const avisos = [];
  const a = minutos(novo.inicio);
  const b = minutos(novo.fim);

  if (b <= a) erros.push('O turno tem de acabar depois de começar');
  if (b - a > REGRAS.turnoMax) erros.push('Um turno não pode passar de 12 horas');
  if (novo.equipa && pessoa && !pessoa.equipas.includes(novo.equipa)) erros.push(`${pessoa.name.split(' ')[0]} não trabalha ${ONDE[novo.equipa] ?? 'nesta equipa'}`);

  for (const t of outros) {
    const ta = minutos(t.inicio);
    const tb = minutos(t.fim);
    if (ta < b && a < tb) {
      erros.push(`Sobrepõe-se ao turno de ${quando(t)}`);
      continue;
    }
    if (tb <= a && a - tb < REGRAS.descansoMin) erros.push(`Só ${h(a - tb)} de descanso depois do turno de ${quando(t)} (mínimo 11 h)`);
    if (b <= ta && ta - b < REGRAS.descansoMin) erros.push(`Só ${h(ta - b)} de descanso antes do turno de ${quando(t)} (mínimo 11 h)`);
  }

  // Dias seguidos de trabalho, contando para trás e para a frente a partir deste turno
  const dias = new Set([...outros.map((t) => t.inicio.slice(0, 10)), novo.inicio.slice(0, 10)]);
  let seguidos = 1;
  for (let d = somarDias(novo.inicio, -1); dias.has(d); d = somarDias(d, -1)) seguidos++;
  for (let d = somarDias(novo.inicio, 1); dias.has(d); d = somarDias(d, 1)) seguidos++;
  if (seguidos > REGRAS.diasSeguidosMax) erros.push(`Ficaria ${seguidos} dias seguidos sem folga (máximo ${REGRAS.diasSeguidosMax})`);

  if (pessoa) {
    const seg = inicioSemana(novo.inicio.slice(0, 10));
    const fim = somarDias(seg, 7);
    const daSemana = [...outros, novo].filter((t) => t.inicio >= seg && t.inicio < fim);
    const total = daSemana.reduce((s, t) => s + duracao(t.inicio, t.fim), 0);
    if (total > pessoa.horasContrato * 60) avisos.push(`Fica com ${h(total)} nesta semana, acima das ${pessoa.horasContrato} h do contrato`);
  }

  return { erros, avisos };
}

export const resumoTurno = quando;
