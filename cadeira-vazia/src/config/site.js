// Projeto fictício: não há empresa, negócios, clientes nem contactos reais por trás da Cadeira Vazia
export const SITE = {
  name: 'Cadeira Vazia',
  tagline: 'Alguém desmarcou? A hora é de quem está à espera',
  description:
    'Quando alguém desmarca, a Cadeira Vazia oferece a hora a quem está à espera e cabe nela, uma pessoa de cada vez. Para barbeiros, dentistas e quem vive de hora marcada.',
};

export const PRECO = 15; // euros por mês e por cadeira
export const TESTE_DIAS = 30;

export const PERIODOS = { qualquer: 'A qualquer hora', manha: 'Só de manhã', tarde: 'Só à tarde' };
export const MEIO_DIA = 13 * 60; // a manhã acaba às 13:00

// Quanto tempo antes a pessoa precisa de saber
export const AVISOS = { 15: '15 minutos', 30: 'meia hora', 60: 'uma hora', 180: 'três horas', 1440: 'um dia' };

// Serviços com que cada tipo de negócio começa
export const TIPOS = {
  barbearia: { nome: 'Barbearia', servicos: [['Corte', 30, 14], ['Corte e barba', 45, 20], ['Barba', 20, 9]] },
  dentista: { nome: 'Clínica dentária', servicos: [['Consulta', 30, 45], ['Limpeza', 45, 55], ['Tratamento', 60, 80]] },
  cabeleireiro: { nome: 'Cabeleireiro', servicos: [['Corte e brushing', 45, 28], ['Cor', 90, 55], ['Brushing', 30, 16]] },
  estetica: { nome: 'Estética', servicos: [['Limpeza de pele', 60, 40], ['Manicure', 45, 18], ['Massagem', 60, 45]] },
};
