// `id` é o número gravado na malha do cérebro, `ponto` é onde a linha do nome toca e por onde se entra.
export const zonas = [
  { id: 6, chave: 'hipocampo', area: 'Hipocampo', tema: 'Guarda os caminhos e os lugares', ponto: [0.47, -0.42, 0.2] },
  { id: 0, chave: 'pre-frontal', area: 'Córtex pré-frontal', tema: 'Planeia, calcula e decide', ponto: [0.42, 0.26, 0.66] },
  { id: 5, chave: 'linguagem', area: 'Área da linguagem', tema: 'Palavras e conversas', ponto: [0.6, 0.04, 0.4] },
  { id: 1, chave: 'motor', area: 'Córtex motor', tema: 'O corpo e as mãos', ponto: [0.46, 0.45, 0.09] },
  { id: 3, chave: 'visual', area: 'Córtex visual', tema: 'Tudo o que se vê', ponto: [0.36, 0.06, -0.76] },
  { id: 4, chave: 'auditivo', area: 'Córtex auditivo', tema: 'Tudo o que se ouve', ponto: [0.62, -0.12, 0] },
  { id: 8, chave: 'tronco', area: 'Tronco cerebral', tema: 'O que mantém tudo a funcionar', ponto: [0.07, -0.76, -0.22] },
];
export const cerebelo = { id: 7, chave: 'cerebelo', area: 'Cerebelo', ponto: [0.3, -0.5, -0.55] };
export const zonaPorId = (id) => zonas.find((z) => z.id === id);
