import bcrypt from 'bcryptjs';
import { TIPOS } from '../config/site.js';
import { deMinutos, diaSemana, hojeIso, minutos, somarDias } from '../utils/tempo.js';

// Negócios e pessoas inventados. A agenda vai de duas semanas atrás a duas semanas à frente de hoje.
export const DEMO_PASSWORD = 'cadeira-demo-2026';
const passwordHash = bcrypt.hashSync(DEMO_PASSWORD, 10);
const hoje = hojeIso();

export const negocios = [
  { id: 'bar', slug: 'barbearia-do-duarte', nome: 'Barbearia do Duarte', tipo: 'barbearia', abre: 540, fecha: 1140, dias: [1, 2, 3, 4, 5, 6], respostaMin: 10 },
  { id: 'den', slug: 'clinica-da-praca', nome: 'Clínica da Praça', tipo: 'dentista', abre: 540, fecha: 1140, dias: [1, 2, 3, 4, 5], respostaMin: 20 },
];
export const users = [
  { id: 'u-duarte', negocioId: 'bar', name: 'Duarte', email: 'duarte@cadeira.exemplo', active: true, passwordHash },
  { id: 'u-ines', negocioId: 'den', name: 'Inês', email: 'ines@cadeira.exemplo', active: true, passwordHash },
];
export const profissionais = [
  { id: 'p-duarte', negocioId: 'bar', nome: 'Duarte' },
  { id: 'p-vera', negocioId: 'bar', nome: 'Vera' },
  { id: 'p-ivo', negocioId: 'bar', nome: 'Ivo' },
  { id: 'p-ines', negocioId: 'den', nome: 'Dra. Inês' },
  { id: 'p-otavio', negocioId: 'den', nome: 'Dr. Otávio' },
];
export const servicos = negocios.flatMap((n) =>
  TIPOS[n.tipo].servicos.map(([nome, duracao, preco], i) => ({ id: `${n.id}-s${i + 1}`, negocioId: n.id, nome, duracao, preco })),
);

const NOMES = {
  bar: ['Vasco', 'Leonel', 'Artur', 'Simão', 'Jaime', 'Bento', 'Dinis', 'Abel', 'Rui', 'Mauro', 'Ivan', 'Caio', 'Nuno', 'Gil', 'Óscar', 'Luís', 'Pedro', 'André', 'Raul', 'Davi', 'Zé', 'Filipe', 'Samuel', 'Édi', 'Tiago', 'Lourenço', 'Martim', 'Telmo'],
  den: ['Olga', 'Válter', 'Noémia', 'Sílvia', 'Joel', 'Graça', 'Ítalo', 'Elsa', 'Xavier', 'Marta', 'Celeste', 'Bruno', 'Alda', 'Rogério', 'Teresa', 'Jorge', 'Lídia', 'Matilde'],
};
export const clientes = Object.entries(NOMES).flatMap(([negocioId, nomes]) =>
  nomes.map((nome, i) => ({ id: `${negocioId}-c${i}`, negocioId, nome, telemovel: `9000000${String(i + 10)}` })),
);

// Sorteio com semente: a agenda é a mesma sempre que o servidor arranca no mesmo dia
let s = 7;
const sorte = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

export const marcacoes = [];
for (const n of negocios) {
  const meus = servicos.filter((x) => x.negocioId === n.id);
  const gente = clientes.filter((x) => x.negocioId === n.id);
  let g = 0;
  for (const p of profissionais.filter((x) => x.negocioId === n.id)) {
    for (let d = -14; d <= 14; d++) {
      const dia = somarDias(hoje, d);
      if (!n.dias.includes(diaSemana(dia))) continue;
      const cheio = d <= 1 ? 0.95 : Math.max(0.45, 0.95 - d * 0.04);
      for (const [a, b] of [[n.abre, 780], [840, n.fecha]]) {
        for (let m = a; m < b; ) {
          const sv = meus[sorte() < 0.62 ? 0 : 1 + Math.floor(sorte() * (meus.length - 1))];
          const passo = Math.ceil(sv.duracao / 15) * 15;
          if (m + sv.duracao > b) break;
          if (sorte() < cheio) {
            const inicio = deMinutos(minutos(`${dia}T00:00`) + m);
            marcacoes.push({ id: `m${marcacoes.length}`, negocioId: n.id, profissionalId: p.id, clienteId: gente[g++ % gente.length].id, servicoId: sv.id, inicio, fim: deMinutos(minutos(inicio) + sv.duracao), estado: 'marcada' });
          }
          m += passo;
        }
      }
    }
  }
}

export const espera = [];
const ha = (dias, h = 0) => new Date(Date.now() - (dias * 24 + h) * 3600000).toISOString();

// Quem está à espera. Alguns já têm hora mais à frente e querem vir antes: são eles que fazem a cadeia.
function esperar(negocioId, nome, sv, { periodo = 'qualquer', avisoMin = 30, dias, desde, antes }) {
  const c = { id: `${negocioId}-e${espera.length}`, negocioId, nome, telemovel: `90000001${String(espera.length + 10)}` };
  clientes.push(c);
  const servicoId = `${negocioId}-s${sv}`;
  let marcacaoId = null;
  if (antes) {
    // fica com uma hora já marcada desse serviço, daqui a alguns dias
    const futuras = marcacoes.filter((m) => m.negocioId === negocioId && m.servicoId === servicoId && m.inicio.slice(0, 10) >= somarDias(hoje, antes) && !espera.some((e) => e.marcacaoId === m.id));
    futuras.sort((a, b) => a.inicio.localeCompare(b.inicio));
    const m = futuras[2] ?? futuras[0];
    if (m) {
      m.clienteId = c.id;
      marcacaoId = m.id;
    }
  }
  espera.push({ id: `e${espera.length}`, negocioId, clienteId: c.id, servicoId, periodo, avisoMin, dias: dias ?? negocios.find((n) => n.id === negocioId).dias, marcacaoId, estado: 'ativa', createdAt: ha(...desde) });
}
esperar('bar', 'Miguel', 1, { antes: 3, desde: [6] });
esperar('bar', 'Zeca', 1, { antes: 6, desde: [5], avisoMin: 60 });
esperar('bar', 'Rafael', 2, { desde: [4], avisoMin: 15 });
esperar('bar', 'Tomás', 1, { desde: [3], avisoMin: 15 });
esperar('bar', 'Hugo', 1, { desde: [2], periodo: 'tarde' });
esperar('bar', 'Elias', 3, { desde: [1], periodo: 'manha' });
esperar('bar', 'Renato', 2, { desde: [0, 5], dias: [5, 6] });
esperar('den', 'Clara', 2, { antes: 4, desde: [9], avisoMin: 60 });
esperar('den', 'Álvaro', 1, { desde: [5], avisoMin: 15 });
esperar('den', 'Benedita', 3, { desde: [3], periodo: 'manha', avisoMin: 180 });
esperar('den', 'Sérgio', 1, { antes: 6, desde: [2] });

// Cadeias já acabadas, para o histórico não começar vazio
export const vagas = [];
export const ofertas = [];
function cadeiaFeita(negocioId, profissionalId, dia, elos) {
  const cadeiaId = `v${vagas.length}`;
  elos.forEach(([d, hora, dur, quemSaiu, tentativas], i) => {
    const inicio = `${somarDias(dia, d)}T${hora}`;
    const ficou = tentativas.find((t) => t[1] === 'aceite');
    const v = { id: `v${vagas.length}`, negocioId, profissionalId, inicio, fim: deMinutos(minutos(inicio) + dur), estado: ficou ? 'preenchida' : 'sem-resposta', cadeiaId, elo: i + 1, saiu: quemSaiu, ficou: ficou?.[0] ?? null, createdAt: new Date(Date.parse(`${dia}T08:${20 + i * 9}:00Z`)).toISOString() };
    vagas.push(v);
    tentativas.forEach(([nome, estado], k) => {
      const quando = new Date(Date.parse(v.createdAt) + k * 240000).toISOString();
      ofertas.push({ id: `o${ofertas.length}`, token: `antiga-${ofertas.length}`, negocioId, vagaId: v.id, esperaId: null, nome, estado, enviadaEm: quando, expiraEm: quando, createdAt: quando });
    });
  });
}
const util = (n, ids) => { let d = hoje; while (n > 0) { d = somarDias(d, -1); if (ids.includes(diaSemana(d))) n--; } return d; };
cadeiaFeita('bar', 'p-duarte', util(1, negocios[0].dias), [[0, '11:30', 30, 'Telmo', [['Martim', 'recusada'], ['Samuel', 'aceite']]], [2, '17:00', 30, 'Samuel', [['Filipe', 'aceite']]], [5, '10:00', 30, 'Filipe', [['Caio', 'expirou'], ['Gil', 'aceite']]]]);
cadeiaFeita('bar', 'p-vera', util(3, negocios[0].dias), [[0, '15:00', 45, 'Raul', [['Óscar', 'aceite']]]]);
cadeiaFeita('bar', 'p-ivo', util(6, negocios[0].dias), [[0, '18:15', 30, 'Davi', [['Pedro', 'expirou'], ['Abel', 'recusada']]]]);
cadeiaFeita('den', 'p-ines', util(2, negocios[1].dias), [[0, '10:15', 45, 'Marta', [['Alda', 'aceite']]], [7, '14:00', 45, 'Alda', [['Teresa', 'aceite']]]]);
