// Projeto fictício: não há empresa, restaurantes, equipa nem contactos reais por trás do Turno
export const SITE = {
  name: 'Turno',
  tagline: 'Escalas para restaurantes, sem papel',
  description:
    'Escalas de restaurante feitas em dez minutos, trocas de turno aprovadas no telemóvel com as regras de descanso confirmadas e as horas prontas para o processamento de salários.',
  email: 'ola@turno.exemplo',
};

export const EQUIPAS = {
  sala: { nome: 'Sala', cor: '#e9e4b8' },
  cozinha: { nome: 'Cozinha', cor: '#d8e3de' },
  bar: { nome: 'Bar', cor: '#ead9cf' },
};

// Regras confirmadas em cada turno e em cada troca (Código do Trabalho: descanso diário de 11 horas
// e descanso semanal; aqui simplificadas para um restaurante)
export const REGRAS = {
  descansoMin: 11 * 60, // minutos entre o fim de um turno e o início do seguinte
  diasSeguidosMax: 6, // ao sétimo dia seguido de trabalho dá erro
  turnoMax: 12 * 60, // um turno não passa de 12 horas
  noturnoInicio: 22, // horas noturnas das 22h às 7h
  noturnoFim: 7,
};

export const PLANOS = {
  escala: { nome: 'Escala', preco: 2, texto: 'Para fazer e partilhar a escala.', itens: ['Escalas e modelos de semana', 'App para a equipa', 'Trocas com regras de descanso'] },
  horas: { nome: 'Escala e horas', preco: 3, texto: 'O que a maioria das casas usa.', itens: ['Tudo do plano Escala', 'Marcação de entrada e saída', 'Exportação para o processamento', 'Custo da semana antes de publicar'] },
  grupo: { nome: 'Grupo', preco: 4, texto: 'Para mais de um restaurante.', itens: ['Tudo do plano Escala e horas', 'Várias casas numa conta', 'Relatórios por restaurante'] },
};

export const DIAS_CURTOS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
export const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export const TESTE_DIAS = 30;
