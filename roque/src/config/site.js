// Projeto fictício: o clube, os sócios, a morada e os contactos são inventados.
// As partidas da biblioteca são históricas e verdadeiras.
export const SITE = {
  name: 'Roque',
  tagline: 'Clube de xadrez em Braga',
  description: 'Clube de xadrez em Braga: torneio suíço com emparelhamento automático, classificação Elo, partidas para rever num tabuleiro 3D, mesas livres e aulas.',
  email: 'sala@roque.exemplo',
  morada: 'Rua das Oito Colunas, 64, Braga',
};

export const QUOTAS = {
  socio: { nome: 'Sócio', preco: 12, texto: 'Joga todas as noites, entra nos torneios e tem Elo do clube.' },
  jovem: { nome: 'Jovem', preco: 6, texto: 'Até aos 18 anos. Tem o mesmo que os sócios, com aulas incluídas.' },
};
export const PRECO_NOITE = 3;

// Noites em que a sala abre (0 = domingo)
export const HORARIO = { 1: ['20:30', '00:00'], 3: ['20:30', '00:00'], 5: ['20:30', '00:00'], 6: ['15:00', '19:00'] };
export const FECHADO = ['12-24', '12-25', '12-31', '01-01'];
export const MESAS = 12;
export const ELO_K = 20;
export const ELO_INICIAL = 1200;
