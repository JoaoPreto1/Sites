// Duelos: votações "quem é melhor". O negócio é real como ideia, mas nesta versão
// os votos, as contas e os pagamentos são fictícios (modo de demonstração e pagamentos de teste).
export const SITE = {
  name: 'Duelos',
  tagline: 'O duelo da semana',
  dominio: 'duelos.io',
  email: 'ola@duelos.exemplo',
};

export const REGRAS = {
  // Um voto grátis vale 1 ponto. Um super-voto custa 1 € e vale 10 pontos (20 na hora dupla).
  pontosGratis: 1,
  precoSuperVoto: 1,
  pontosSuperVoto: 10,
  multiplicadorHoraDupla: 2,
  pacotes: [1, 5, 10, 20],
  maxPorCompra: 50,
  // Limite de gasto por dia (cada pessoa pode baixar o seu). Ninguém passa dos 50 € por dia.
  limitesDiarios: [5, 10, 20, 50],
  limiteDiarioMax: 50,
  idadeMinima: 18,
  diasPausa: 30,
  // Hora dupla de todos os dias, em hora de Lisboa
  horaDupla: { inicio: 21, fim: 22 },
};

export const CATEGORIAS = [
  { slug: 'futebol', nome: 'Futebol', foto: 'messi' },
  { slug: 'tenis', nome: 'Ténis', foto: 'nadal' },
  { slug: 'comida', nome: 'Comida', foto: 'francesinha' },
  { slug: 'doces', nome: 'Doces', foto: 'nata' },
  { slug: 'criadores', nome: 'Streamers e YouTubers', foto: null },
  { slug: 'jogos', nome: 'Videojogos', foto: null },
  { slug: 'cidades', nome: 'Cidades', foto: 'porto' },
  { slug: 'animais', nome: 'Animais', foto: 'gato' },
  { slug: 'vida', nome: 'Dia a dia', foto: null },
];
export const categoriaDe = (slug) => CATEGORIAS.find((c) => c.slug === slug) ?? null;

export const TIPOS = { semanal: 'Duelo da semana', diario: 'Duelo do dia' };

// Assuntos do formulário de contacto
export const ASSUNTOS = {
  pagamento: 'Pagamento ou fatura',
  conta: 'A minha conta',
  sugestao: 'Sugestão',
  imprensa: 'Imprensa e parcerias',
  outro: 'Outro assunto',
};
