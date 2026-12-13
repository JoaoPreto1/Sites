import bcrypt from 'bcryptjs';
import { TESTE_DIAS } from '../config/site.js';
import { agoraLocal, deMinutos, diasDaSemana, hojeIso, inicioSemana, minutos, somarDias, turnoDeHoras } from '../utils/tempo.js';

// Dados de demonstração, todos inventados, com datas calculadas a partir de hoje.
// Palavra-passe de todas as contas de teste: turno-demo-2026

const HASH = bcrypt.hashSync('turno-demo-2026', 10);
const hoje = hojeIso();
const agora = minutos(agoraLocal());
const semanaAtual = inicioSemana(hoje);

export const restaurantes = [
  { id: 'r-largo', nome: 'Tasca do Largo', zona: 'Alfama, Lisboa', testeAte: somarDias(hoje, TESTE_DIAS - 9), createdAt: `${somarDias(hoje, -60)}T10:00:00.000Z` },
];

const pessoa = (id, name, email, equipas, horasContrato, custoHora, extra = {}) => ({
  id, restauranteId: 'r-largo', name, email, role: 'funcionario', equipas, horasContrato, custoHora, telefone: '', active: true, passwordHash: HASH, ...extra,
});

export const users = [
  { id: 'u-sofia', restauranteId: 'r-largo', name: 'Sofia Matos', email: 'gerente@turno.exemplo', role: 'gerente', equipas: [], horasContrato: 40, custoHora: 0, active: true, passwordHash: HASH },
  pessoa('u-marta', 'Marta Reis', 'marta@turno.exemplo', ['sala'], 40, 9.5),
  pessoa('u-ines', 'Inês Nunes', 'ines@turno.exemplo', ['sala'], 24, 8.5),
  pessoa('u-carla', 'Carla Dias', 'carla@turno.exemplo', ['sala'], 40, 9.5),
  pessoa('u-tiago', 'Tiago Lopes', 'tiago@turno.exemplo', ['sala', 'bar'], 20, 8.5),
  pessoa('u-joao', 'João Pires', 'joao@turno.exemplo', ['cozinha'], 40, 11),
  pessoa('u-ana', 'Ana Costa', 'ana@turno.exemplo', ['cozinha'], 40, 10.5),
  pessoa('u-pedro', 'Pedro Alves', 'pedro@turno.exemplo', ['cozinha'], 32, 9.5),
  pessoa('u-rui', 'Rui Santos', 'rui@turno.exemplo', ['bar'], 30, 9),
  pessoa('u-beatriz', 'Beatriz Rocha', 'beatriz@turno.exemplo', ['bar', 'sala'], 24, 8.5),
];

// Semana tipo: [dia (0 = segunda), início, fim, equipa]. A tasca fecha à segunda.
const PADRAO = {
  'u-marta': [[1, '11:00', '16:00', 'sala'], [2, '18:00', '00:00', 'sala'], [3, '18:00', '00:00', 'sala'], [4, '18:00', '00:00', 'sala'], [5, '12:00', '00:00', 'sala']],
  'u-ines': [[1, '18:00', '00:00', 'sala'], [2, '18:00', '00:00', 'sala'], [4, '11:00', '16:00', 'sala'], [6, '12:00', '19:00', 'sala']],
  'u-carla': [[2, '11:00', '16:00', 'sala'], [3, '11:00', '16:00', 'sala'], [4, '11:00', '16:00', 'sala'], [5, '11:00', '17:00', 'sala'], [6, '11:00', '17:00', 'sala']],
  'u-tiago': [[3, '18:00', '00:00', 'sala'], [5, '18:00', '00:00', 'bar'], [6, '18:00', '00:00', 'sala']],
  'u-joao': [[1, '09:00', '17:00', 'cozinha'], [2, '09:00', '17:00', 'cozinha'], [3, '09:00', '17:00', 'cozinha'], [5, '16:00', '00:00', 'cozinha'], [6, '11:00', '19:00', 'cozinha']],
  'u-ana': [[1, '16:00', '00:00', 'cozinha'], [2, '16:00', '00:00', 'cozinha'], [3, '16:00', '00:00', 'cozinha'], [4, '16:00', '00:00', 'cozinha'], [5, '12:00', '20:00', 'cozinha']],
  'u-pedro': [[2, '09:00', '17:00', 'cozinha'], [4, '09:00', '17:00', 'cozinha'], [5, '16:00', '00:00', 'cozinha'], [6, '16:00', '00:00', 'cozinha']],
  'u-rui': [[1, '17:00', '01:00', 'bar'], [2, '17:00', '01:00', 'bar'], [3, '17:00', '01:00', 'bar'], [5, '18:00', '00:00', 'bar']],
  'u-beatriz': [[1, '11:00', '16:00', 'sala'], [4, '17:00', '01:00', 'bar'], [6, '17:00', '00:00', 'bar']],
};

// Números pseudo-aleatórios estáveis para a demonstração não mudar a cada arranque
let semente = 7;
const sorte = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);

export const turnos = [];
export const ponto = [];

for (let s = -6; s <= 2; s++) {
  const segunda = somarDias(semanaAtual, s * 7);
  const dias = diasDaSemana(segunda);
  for (const [pessoaId, lista] of Object.entries(PADRAO)) {
    for (const [d, hi, hf, equipa] of lista) {
      const { inicio, fim } = turnoDeHoras(dias[d], hi, hf);
      const id = `t-${pessoaId.slice(2)}-${dias[d]}`;
      turnos.push({ id, restauranteId: 'r-largo', pessoaId, inicio, fim, equipa, publicado: s <= 1, createdAt: `${segunda}T09:00:00.000Z` });

      // Marcações de entrada e saída dos turnos que já começaram
      const ini = minutos(inicio);
      const f = minutos(fim);
      if (ini > agora) continue;
      const entrada = deMinutos(ini - 10 + Math.round(sorte() * 12));
      // Quase sempre à hora, às vezes uns minutos antes, de vez em quando bastante depois (fecho tardio)
      const tarde = sorte() < 0.15 ? 25 + Math.round(sorte() * 50) : -12 + Math.round(sorte() * 20);
      const saida = f + tarde <= agora ? deMinutos(f + tarde) : null;
      ponto.push({ id: `p-${id.slice(2)}`, restauranteId: 'r-largo', pessoaId, turnoId: id, entrada, saida, createdAt: `${inicio}:00.000Z` });
    }
  }
}

// As trocas abertas são da semana seguinte, que já está publicada e ainda não começou
const semana = diasDaSemana(somarDias(semanaAtual, 7));
const anterior = diasDaSemana(somarDias(semanaAtual, -7));
const ha = (h) => new Date(Date.now() - h * 3600000).toISOString();
export const notificacoes = [
  { id: 'n-1', pessoaId: 'u-marta', texto: 'Inês pediu-lhe para ficar com o turno de domingo 12:00–19:00', lida: false, createdAt: ha(26) },
  { id: 'n-2', pessoaId: 'u-marta', texto: 'Tiago aceitou a troca. Falta a gerência aprovar.', lida: false, createdAt: ha(40) },
  { id: 'n-3', pessoaId: 'u-marta', texto: `Escala da semana de ${semana[0]} publicada: 5 turnos novos ou alterados`, lida: true, createdAt: ha(70) },
  { id: 'n-4', pessoaId: 'u-tiago', texto: 'Marta pediu-lhe para ficar com o turno de sexta 18:00–00:00', lida: true, createdAt: ha(50) },
  { id: 'n-5', pessoaId: 'u-tiago', texto: `Escala da semana de ${semana[0]} publicada: 3 turnos novos ou alterados`, lida: true, createdAt: ha(70) },
  { id: 'n-6', pessoaId: 'u-ines', texto: `Escala da semana de ${semana[0]} publicada: 4 turnos novos ou alterados`, lida: true, createdAt: ha(70) },
];
export const trocas = [
  // A Marta pede ao Tiago que fique com a sexta à noite: o Tiago aceitou, falta a gerente aprovar
  { id: 'x-1', restauranteId: 'r-largo', turnoId: `t-marta-${semana[4]}`, deId: 'u-marta', paraId: 'u-tiago', estado: 'aceite', nota: 'Tenho o casamento da minha irmã.', createdAt: `${somarDias(hoje, -2)}T15:20:00.000Z` },
  // A Inês pede à Marta o domingo ao almoço: está à espera da Marta
  { id: 'x-2', restauranteId: 'r-largo', turnoId: `t-ines-${semana[6]}`, deId: 'u-ines', paraId: 'u-marta', estado: 'pendente', nota: '', createdAt: `${somarDias(hoje, -1)}T11:05:00.000Z` },
  // Troca da semana passada, já aprovada
  { id: 'x-3', restauranteId: 'r-largo', turnoId: `t-rui-${anterior[3]}`, deId: 'u-rui', paraId: 'u-tiago', estado: 'aprovada', nota: '', createdAt: `${somarDias(semanaAtual, -10)}T10:00:00.000Z`, decididaEm: `${somarDias(semanaAtual, -9)}T09:00:00.000Z` },
];
