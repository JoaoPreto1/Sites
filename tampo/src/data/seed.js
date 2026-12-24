import bcrypt from 'bcryptjs';

const HORA = 60 * 60 * 1000;
const ha = (horas) => new Date(Date.now() - horas * HORA).toISOString();

// A conta e os bilhetes são inventados
export const users = [{ id: 'u-dono', name: 'Dono da mesa', email: 'dono@tampo.exemplo', role: 'dono', active: true, passwordHash: bcrypt.hashSync('tampo-demo-2026', 10) }];

export const bilhetes = [
  ['Marta', '', 'A formiga subiu ao rei preto e ficou lá em cima. Não a consegui tirar de lá.', 3, 'novo'],
  ['Tiago', 'tiago@correio.exemplo', 'Fazes sites para oficinas de bicicletas? Gostei da mesa.', 20, 'novo'],
  ['Inês', '', 'A fotografia da máquina ficou como fundo do meu computador.', 47, 'lido'],
].map(([nome, email, texto, h, estado], i) => ({ id: `b-${i + 1}`, nome, email, texto, estado, createdAt: ha(h) }));

export const definicoes = [{ id: 'mesa', ecra: 'vaivem' }];
