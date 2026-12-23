// `titulo` é o tipo de projetos que lá estão. `id` é o número gravado na malha do cérebro, `ponto` é onde a linha do nome toca e por onde se entra.
export const zonas = [
  { id: 6, chave: 'hipocampo', titulo: 'Mapas e viagens', area: 'Hipocampo', tema: 'Guarda os caminhos e os lugares', ponto: [0.47, -0.42, 0.2] },
  { id: 0, chave: 'pre-frontal', titulo: 'Jogos e estratégia', area: 'Córtex pré-frontal', tema: 'Planeia, calcula e decide', ponto: [0.42, 0.26, 0.66] },
  { id: 5, chave: 'linguagem', titulo: 'Aprender e comunicar', area: 'Área da linguagem', tema: 'Trata das palavras', ponto: [0.6, 0.04, 0.4] },
  { id: 1, chave: 'motor', titulo: 'Saúde e movimento', area: 'Córtex motor', tema: 'Comanda o corpo', ponto: [0.46, 0.45, 0.09] },
  { id: 3, chave: 'visual', titulo: 'Imagem e design', area: 'Córtex visual', tema: 'Trata do que se vê', ponto: [0.36, 0.06, -0.76] },
  { id: 4, chave: 'auditivo', titulo: 'Lojas e marcas', area: 'Córtex auditivo', tema: 'Ouve quem está do outro lado', ponto: [0.62, -0.12, 0] },
  { id: 8, chave: 'tronco', titulo: 'Gestão e serviços', area: 'Tronco cerebral', tema: 'Mantém tudo a funcionar', ponto: [0.07, -0.76, -0.22] },
];
export const cerebelo = { id: 7, chave: 'cerebelo', titulo: 'Sobre mim', area: 'Cerebelo', ponto: [0.3, -0.5, -0.55] };
export const zonaPorId = (id) => zonas.find((z) => z.id === id);
