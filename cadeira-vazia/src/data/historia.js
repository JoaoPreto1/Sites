import { motivoParaNaoCaber } from '../services/encaixe.service.js';

// O dia contado na página inicial: quinta-feira, 08:42, na barbearia
export const CADEIRAS = [
  ['09:00', 'Vasco', 30], ['09:30', 'Leonel', 30], ['10:00', 'Artur', 30], ['10:30', 'Simão', 60], ['11:30', null, 30], ['12:00', 'Jaime', 30], ['12:30', 'Bento', 30],
];
export const FILA = [
  { nome: 'Miguel', dur: 30, nota: 'Tem hora na sexta às 17:00 e queria vir antes.', tem: 'sexta às 17:00' },
  { nome: 'Tomás', dur: 30, nota: 'Pode sempre de manhã. Está a 6 minutos.' },
  { nome: 'Rafael', dur: 45, nota: 'Corte e barba, 45 minutos.' },
];

const TODOS = [1, 2, 3, 4, 5, 6];
const PEDIDOS = [
  ['Miguel', 'corte, 30 min', 30, { dias: TODOS, periodo: 'qualquer', avisoMin: 30 }, '2026-12-25T17:00'],
  ['Zeca', 'corte, 30 min', 30, { dias: TODOS, periodo: 'qualquer', avisoMin: 60 }, '2026-12-29T10:00'],
  ['Rafael', 'corte e barba, 45 min', 45, { dias: TODOS, periodo: 'qualquer', avisoMin: 15 }],
  ['Tomás', 'corte, 30 min', 30, { dias: [1, 2, 3, 4], periodo: 'qualquer', avisoMin: 15 }],
  ['Hugo', 'corte, 30 min', 30, { dias: TODOS, periodo: 'tarde', avisoMin: 30 }],
  ['Elias', 'barba, 20 min', 20, { dias: TODOS, periodo: 'manha', avisoMin: 180 }],
];
const HORAS = [
  ['Hoje às 11:30', 'meia hora', '2026-12-24T11:30', '2026-12-24T12:00'],
  ['Hoje às 16:00', 'uma hora', '2026-12-24T16:00', '2026-12-24T17:00'],
  ['Sábado às 10:00', '45 minutos', '2026-12-26T10:00', '2026-12-26T10:45'],
];
// As respostas são dadas pelas mesmas regras do sistema verdadeiro
export const EXEMPLOS = HORAS.map(([titulo, tempo, inicio, fim]) => {
  let vez = 0;
  return {
    titulo, tempo,
    pessoas: PEDIDOS.map(([nome, quer, duracao, pedido, marcada]) => {
      const motivo = motivoParaNaoCaber({ inicio, fim }, pedido, { agora: '2026-12-24T08:42', servico: { duracao }, marcacao: marcada ? { id: 'x', inicio: marcada } : null });
      return { nome, quer, motivo, vez: motivo ? null : ++vez };
    }),
  };
});

export const PERGUNTAS = [
  ['Tenho de deixar a agenda que já uso?', 'Não. Pode usar a Cadeira Vazia só para as horas que ficam livres e continuar a marcar onde marca hoje. Nesta versão, a ligação automática a outras agendas ainda não existe: a hora desmarcada regista-se no painel.'],
  ['Porque é que não avisam toda a gente ao mesmo tempo?', 'Porque quem chega em segundo fica aborrecido. Cada pessoa tem uns minutos só dela para responder. Se não puder, a hora passa à seguinte.'],
  ['E se ninguém responder?', 'A hora fica à vista na agenda para a dar ao balcão. Se entrar alguém novo na lista de espera que caiba nela, volta a ser oferecida sozinha.'],
  ['Quem decide a ordem?', 'A ordem de chegada à lista. O sistema só salta quem não cabe na hora ou não pode naquele dia, e no painel vê sempre porquê.'],
  ['Como é que os clientes entram na lista?', 'Cada negócio tem uma página própria com um formulário curto, para pôr num cartaz ou nas redes sociais. Também os pode juntar no painel.'],
  ['Funciona para consultas de saúde?', 'A lista guarda só o nome, o telemóvel, o serviço e quando a pessoa pode vir. Não peça nem escreva informação clínica.'],
];
