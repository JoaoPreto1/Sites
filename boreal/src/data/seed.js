import bcrypt from 'bcryptjs';

const HORA = 60 * 60 * 1000;
const ha = (horas) => new Date(Date.now() - horas * HORA).toISOString();
const hash = bcrypt.hashSync('boreal-demo-2026', 10);

// Pessoas e mensagens inventadas, só para o sítio não começar vazio
export const users = [
  { id: 'u-guarda', name: 'Guarda do lago', email: 'guarda@boreal.exemplo', role: 'guarda', active: true, vistos: [], passwordHash: hash },
  { id: 'u-visita', name: 'Marta', email: 'marta@boreal.exemplo', role: 'visitante', active: true, vistos: ['cabana', 'fogueira', 'aurora'], passwordHash: hash },
];

export const lanternas = [
  ['Marta', 'Hoje vi o verde a mexer-se devagar. Fiquei meia hora sem dar por isso.', 5, 'acesa'],
  ['Tiago', 'Para a minha avó, que queria ver isto.', 9, 'acesa'],
  ['Inês', 'Bati no gelo e ele respondeu.', 20, 'acesa'],
  ['Rui', 'Voltar aqui quando estiver frio a sério.', 31, 'acesa'],
  ['Leonor', 'Segui a raposa. Ela viu-me primeiro.', 44, 'acesa'],
  ['Sofia', 'Apaguem as luzes da cabana e olhem para cima.', 52, 'acesa'],
  ['Duarte', 'Boa noite a quem chegar depois de mim.', 70, 'acesa'],
  ['Clara', 'A noite aqui não assusta.', 81, 'acesa'],
  ['Pedro', 'Pus lenha. Está quentinho.', 95, 'acesa'],
  ['Alice', 'Uma luz por cada ano da minha filha: sete.', 120, 'acesa'],
  ['Bruno', 'O silêncio também se ouve.', 140, 'acesa'],
  ['Teresa', 'Vim de coruja, vou a pé.', 160, 'acesa'],
  ['Visitante', 'Olá do sul!', 1, 'pendente'],
  ['Hugo', 'Alguém sabe onde acaba o rasto?', 2, 'pendente'],
].map(([nome, texto, h, estado], i) => ({ id: `l-${i + 1}`, nome, texto, estado, createdAt: ha(h) }));

export const notas = [
  { id: 'n-1', userId: 'u-visita', pontoId: 'aurora', texto: 'Com o vento solar no máximo, o roxo aparece muito mais.', createdAt: ha(30) },
  { id: 'n-2', userId: 'u-visita', pontoId: 'fogueira', texto: 'Ver a chama azul junto à base.', createdAt: ha(29) },
];
