// Projeto fictício: não há empresa, equipa nem contactos reais por trás do Pulso
export const SITE = {
  name: 'Pulso',
  tagline: 'Treino em casa, à tua medida',
  description:
    'Planos de treino em casa feitos à medida do teu corpo, do teu material e do teu objetivo, com exercícios da wger.de, um diário para seguir o plano e uma app que funciona sem rede.',
  email: 'ola@pulso.exemplo',
};

export const OBJETIVOS = {
  massa: { nome: 'Ganhar massa muscular', curto: 'Massa muscular', texto: 'Mais séries, 8 a 12 repetições' },
  'ganhar-peso': { nome: 'Ganhar peso', curto: 'Ganhar peso', texto: 'Músculo, pouco cardio, comer mais' },
  forca: { nome: 'Ganhar força', curto: 'Força', texto: 'Exercícios difíceis, menos repetições' },
  'perder-peso': { nome: 'Perder peso', curto: 'Perder peso', texto: 'Força e cardio, descansos curtos' },
  resistencia: { nome: 'Ganhar fôlego', curto: 'Fôlego', texto: 'Mais cardio e repetições' },
  postura: { nome: 'Melhorar a postura', curto: 'Postura', texto: 'Costas, ombros e barriga' },
  mobilidade: { nome: 'Mexer-me melhor', curto: 'Mobilidade', texto: 'Articulações soltas, sem pressa' },
  equilibrio: { nome: 'Equilíbrio e autonomia', curto: 'Equilíbrio', texto: 'Pernas fortes e estabilidade' },
  geral: { nome: 'Manter a forma', curto: 'Forma geral', texto: 'Um pouco de tudo' },
};

// Perguntas de saúde, inspiradas no questionário PAR-Q+ (2024). Não é um diagnóstico.
// "cautela": o plano fica leve e pedimos para falar com o médico antes de começar.
export const SAUDE = {
  coracao: { nome: 'Problema de coração ou tensão alta com medicação', cautela: true },
  peito: { nome: 'Dor no peito em repouso ou a fazer esforço', cautela: true },
  tonturas: { nome: 'Tonturas ou desmaios no último ano', cautela: true },
  medico: { nome: 'Um médico disse para treinar só com supervisão', cautela: true },
  cirurgia: { nome: 'Operação ou lesão nos últimos 6 meses' },
  ossos: { nome: 'Artrose, osteoporose ou hérnia' },
  gravidez: { nome: 'Grávida ou com bebé há menos de 3 meses' },
};

// Zonas a que a pessoa quer dar mais atenção (cada uma puxa um padrão de movimento para a frente)
export const FOCO = {
  pernas: { nome: 'Pernas', padrao: 'pernas' },
  gluteos: { nome: 'Glúteos', padrao: 'anca' },
  peito: { nome: 'Peito e braços', padrao: 'empurrar' },
  costas: { nome: 'Costas', padrao: 'puxar' },
  barriga: { nome: 'Barriga', padrao: 'core' },
};

export const IDADE = { min: 16, max: 99 };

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

// Dor no fim do treino: a muscular é normal; numa articulação trava a subida das metas
export const DOR = { nenhuma: 'Nenhuma', muscular: 'Muscular, normal', articulacao: 'Numa articulação' };

export const MINUTOS = [15, 20, 30, 45];
