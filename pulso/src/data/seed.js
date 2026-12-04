// Dados de demonstração: pessoas e treinos inventados. As datas contam a partir de hoje,
// para o plano de exemplo estar sempre a meio (terceira semana) quando o site arranca.
import { randomBytes } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { alvoNaSemana, gerarPlano, minutosDoDia, ritmo, seriesNaSemana, sessoes } from '../services/plan.service.js';
import { addDays, todayISO } from '../utils/dates.js';

const hoje = todayISO();
const hash = (p) => bcrypt.hashSync(p, 10);

export const users = [
  { id: 'u-marta', name: 'Marta Lopes', email: 'pessoa@pulso.exemplo', role: 'pessoa', active: true, calToken: randomBytes(18).toString('base64url'), passwordHash: hash('pulso-pessoa-2026'), createdAt: `${addDays(hoje, -20)}T19:12:00.000Z` },
  { id: 'u-equipa', name: 'Equipa Pulso', email: 'equipa@pulso.exemplo', role: 'equipa', active: true, calToken: randomBytes(18).toString('base64url'), passwordHash: hash('pulso-equipa-2026'), createdAt: `${addDays(hoje, -60)}T09:00:00.000Z` },
  { id: 'u-tiago', name: 'Tiago Fonseca', email: 'tiago@pulso.exemplo', role: 'pessoa', active: true, calToken: randomBytes(18).toString('base64url'), passwordHash: hash('pulso-tiago-2026'), createdAt: `${addDays(hoje, -6)}T21:40:00.000Z` },
];

const perfilMarta = { peso: 68, altura: 165, condicao: 'algum', esforco: 'moderado', objetivo: 'forca', limitacoes: ['joelho'], material: ['tapete', 'mochila', 'elastico', 'garrafas'], dias: [1, 3, 5], minutos: 30, semanas: 6, hora: '18:30' };
const perfilTiago = { peso: 92, altura: 180, condicao: 'parado', esforco: 'leve', objetivo: 'perder-peso', limitacoes: ['sem-saltos'], material: ['tapete'], dias: [2, 4, 6], minutos: 20, semanas: 4, hora: '07:30' };

const inicioMarta = addDays(hoje, -16);
const planoMarta = { id: 'p-marta', userId: 'u-marta', ativo: true, createdAt: `${inicioMarta}T19:20:00.000Z`, ...gerarPlano(perfilMarta, { hoje: inicioMarta }) };
const planoTiago = { id: 'p-tiago', userId: 'u-tiago', ativo: true, createdAt: `${addDays(hoje, -5)}T21:45:00.000Z`, ...gerarPlano(perfilTiago, { hoje: addDays(hoje, -5) }) };
export const plans = [planoMarta, planoTiago];

// Registos: valores sempre iguais (sem aleatório) para os testes e as capturas não mudarem
const SENS = ['bem', 'custou', 'bem', 'facil', 'bem'];
const NOTAS = ['', 'Joelho sem queixas.', 'Dormi mal, mas fiz tudo.', '', 'A remada já está leve, posso pôr mais livros.', ''];
function registos(plano, falhar = []) {
  const lista = [];
  const r = ritmo(plano);
  sessoes(plano)
    .filter((s) => s.data < hoje)
    .forEach((s, n) => {
      if (falhar.includes(n)) return;
      const dia = plano.dias.find((d) => d.id === s.diaId);
      const semana = r[s.semana - 1];
      const itens = dia.blocos.principal.map((it, k) => {
        const total = seriesNaSemana(it, semana);
        return { itemId: it.id, slug: it.slug, unidade: it.unidade, series: Array.from({ length: total }, (_, j) => Math.max(1, alvoNaSemana(it, semana) + ((n + k + j) % 3) - 1 - (j === total - 1 ? 1 : 0))) };
      });
      lista.push({
        id: `r-${plano.id}-${n}`,
        userId: plano.userId,
        planId: plano.id,
        data: s.data,
        diaId: s.diaId,
        semana: s.semana,
        itens,
        esforco: 6 + ((n * 2) % 3),
        sensacao: SENS[n % SENS.length],
        notas: NOTAS[n % NOTAS.length],
        duracao: minutosDoDia(dia) + ((n % 3) - 1) * 2,
        createdAt: `${s.data}T19:${String(10 + n).padStart(2, '0')}:00.000Z`,
      });
    });
  return lista;
}

export const logs = [...registos(planoMarta, [3]), ...registos(planoTiago)];
