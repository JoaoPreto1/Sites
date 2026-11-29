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
  // Criadores: parte de cada super-voto num duelo seu (o resto fica para o site)
  comissaoCriador: 0.6,
  comissaoCertificado: 0.7,
  levantamentoMinimo: 20,
  maxDuelosCriador: 3,
  maxDuelosCertificado: 10,
  // Hora dupla de todos os dias, em hora de Lisboa
  horaDupla: { inicio: 21, fim: 22 },
};

export const CATEGORIAS = [
  { slug: 'futebol', nome: 'Futebol', foto: 'messi' },
  { slug: 'desporto', nome: 'Outros desportos', foto: 'nadal' },
  { slug: 'criadores', nome: 'Streamers e YouTubers', foto: null },
  { slug: 'musica', nome: 'Música', foto: null },
  { slug: 'jogos', nome: 'Videojogos', foto: null },
  { slug: 'series', nome: 'Séries, filmes e anime', foto: null },
  { slug: 'tecnologia', nome: 'Tecnologia', foto: null },
  { slug: 'comida', nome: 'Comida', foto: 'francesinha' },
  { slug: 'cidades', nome: 'Cidades', foto: 'porto' },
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
