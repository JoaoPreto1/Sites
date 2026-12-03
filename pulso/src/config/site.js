// Projeto fictício: não há empresa, equipa nem contactos reais por trás do Pulso
export const SITE = {
  name: 'Pulso',
  tagline: 'Treino em casa, à tua medida',
  description:
    'Planos de treino em casa feitos à medida do teu corpo, do teu material e do teu objetivo, com exercícios da wger.de, um diário para seguir o plano e uma app que funciona sem rede.',
  email: 'ola@pulso.exemplo',
};

export const OBJETIVOS = {
  forca: { nome: 'Ganhar força', curto: 'Força' },
  'perder-peso': { nome: 'Perder peso', curto: 'Perder peso' },
  resistencia: { nome: 'Ganhar fôlego', curto: 'Fôlego' },
  mobilidade: { nome: 'Mexer-me melhor', curto: 'Mobilidade' },
  geral: { nome: 'Manter a forma', curto: 'Forma geral' },
};

export const CONDICAO = {
  parado: { nome: 'Ando parado', texto: 'Quase não faço exercício', nivel: 1 },
  algum: { nome: 'Mexo-me às vezes', texto: 'Caminho ou treino de vez em quando', nivel: 2 },
  ativo: { nome: 'Treino com regularidade', texto: 'Treino duas ou mais vezes por semana', nivel: 3 },
};

export const ESFORCO = {
  leve: { nome: 'Leve', texto: 'Acabar com energia', rpe: 5 },
  moderado: { nome: 'Moderado', texto: 'Cansado mas bem', rpe: 7 },
  intenso: { nome: 'Intenso', texto: 'Dar quase tudo', rpe: 8 },
};

export const LIMITACOES = {
  joelho: 'Joelhos sensíveis',
  ombro: 'Ombros sensíveis',
  costas: 'Dor nas costas',
  punho: 'Pulsos sensíveis',
  'sem-saltos': 'Sem saltos (vizinhos, impacto)',
};

export const DIAS = ['', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
export const DIAS_CURTOS = ['', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

export const SENSACAO = { custou: 'Custou', bem: 'Correu bem', facil: 'Foi fácil' };

export const MINUTOS = [15, 20, 30, 45];
