import { MESES, REGRAS } from '../config/site.js';
import { ponto, turnos, users } from '../repositories/index.js';
import { agoraLocal, duracao, horas, minutosNoturnos, pad } from '../utils/tempo.js';

const doMes = (iso, mes) => iso.startsWith(mes);

// Horas de um mês por pessoa: o que estava na escala e o que foi marcado no ponto
export async function mes(restauranteId, mesIso) {
  const agora = agoraLocal();
  const pessoas = await users.findAll((u) => u.restauranteId === restauranteId && u.role === 'funcionario');
  const escala = await turnos.findAll((t) => t.restauranteId === restauranteId && t.publicado && doMes(t.inicio, mesIso));
  const marcacoes = await ponto.findAll((p) => p.restauranteId === restauranteId && p.saida && doMes(p.entrada, mesIso));

  const linhas = pessoas
    .map((p) => {
      const meus = escala.filter((t) => t.pessoaId === p.id);
      const previstas = meus.reduce((s, t) => s + duracao(t.inicio, t.fim), 0);
      const ateHoje = meus.filter((t) => t.fim <= agora).reduce((s, t) => s + duracao(t.inicio, t.fim), 0);
      const minhas = marcacoes.filter((m) => m.pessoaId === p.id);
      const feitas = minhas.reduce((s, m) => s + duracao(m.entrada, m.saida), 0);
      const noturnas = minhas.reduce((s, m) => s + minutosNoturnos(m.entrada, m.saida, REGRAS.noturnoInicio, REGRAS.noturnoFim), 0);
      return {
        id: p.id,
        name: p.name,
        active: p.active,
        previstas: horas(previstas),
        ateHoje: horas(ateHoje),
        feitas: horas(feitas),
        noturnas: horas(noturnas),
        diferenca: horas(feitas - ateHoje),
        custo: Math.round((feitas / 60) * p.custoHora),
        turnos: minhas.length,
      };
    })
    .filter((l) => l.active || l.feitas > 0)
    .sort((a, b) => a.name.localeCompare(b.name));

  const soma = (k) => Math.round(linhas.reduce((s, l) => s + l[k], 0) * 10) / 10;
  const [ano, m] = mesIso.split('-').map(Number);
  return {
    mes: mesIso,
    nome: `${MESES[m - 1]} de ${ano}`,
    anterior: m === 1 ? `${ano - 1}-12` : `${ano}-${pad(m - 1)}`,
    seguinte: m === 12 ? `${ano + 1}-01` : `${ano}-${pad(m + 1)}`,
    linhas,
    total: { previstas: soma('previstas'), ateHoje: soma('ateHoje'), feitas: soma('feitas'), noturnas: soma('noturnas'), diferenca: soma('diferenca'), custo: soma('custo') },
  };
}

// Ficheiro para o gabinete de contabilidade: separado por ponto e vírgula, como o Excel português abre
export async function csv(restauranteId, mesIso) {
  const { linhas } = await mes(restauranteId, mesIso);
  const num = (n) => String(n).replace('.', ',');
  // Um nome que comece por = + - @ não pode virar fórmula no Excel
  const cel = (v) => {
    const s = /^[=+\-@]/.test(v) ? `'${v}` : v;
    return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const topo = ['Nome', 'Horas na escala', 'Horas feitas', 'Horas noturnas', 'Diferença', 'Turnos'];
  const corpo = linhas.map((l) => [cel(l.name), num(l.ateHoje), num(l.feitas), num(l.noturnas), num(l.diferenca), l.turnos].join(';'));
  return `﻿${[topo.join(';'), ...corpo].join('\r\n')}\r\n`;
}
