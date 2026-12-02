// O atelier, os alfaiates, os clientes, os tecidos e os preços são fictícios.
// As fotografias são do Unsplash e pertencem aos seus autores.
export const SITE = {
  name: 'Linha',
  tagline: 'Alfaiataria por medida',
  city: 'Lisboa',
  street: 'Rua Garrett, 54, 2.º',
  postal: '1200-204 Lisboa',
  email: 'atelier@linha.exemplo',
  phone: '+351 210 000 054',
  depositPct: 40,
  weeks: 6,
};

// Fotografias usadas no site: nome local → identificador no Unsplash
export const PHOTOS = {
  mesa: '1584184924103-e310d9dc82fc',
  manequim: '1598808503746-f34c53b9323e',
  azul: '1507679799987-c73779587ccf',
  xadrez: '1594938298603-c8148c4dae35',
  verde: '1593032465175-481ac7f401a0',
  blazer: '1592878904946-b3cd8ae243d0',
  sobretudo: '1619603364904-c0498317e145',
};

export const PHOTO_ALT = {
  mesa: 'Mãos de um alfaiate a marcar um casaco de tweed sobre a mesa de corte',
  manequim: 'Fato preto de cerimónia num manequim, num atelier com casacos pendurados',
  azul: 'Fato azul-marinho a ser abotoado, com gravata às riscas',
  xadrez: 'Fato de três peças azul com xadrez príncipe de Gales',
  verde: 'Fato verde-garrafa de lã, com lenço de bolso',
  blazer: 'Casaco azul com xadrez fino sobre camisa branca',
  sobretudo: 'Sobretudo cor de camelo sobre camisola de gola alta',
};

export const BIG_PHOTOS = ['mesa', 'manequim'];

// Tecidos: padrão e cores servem para os desenhar (CSS nas listas, canvas no 3D)
export const PATTERNS = { liso: 'Liso', risca: 'Risca de giz', xadrez: 'Xadrez', espinha: 'Espinha', tweed: 'Tweed' };
export const SEASONS = { todo: 'Todo o ano', verao: 'Verão', inverno: 'Inverno' };

export const FABRICS = [
  { slug: 'la-fria-marinho', name: 'Lã fria marinho', origin: 'Biella, Itália', mill: 'Lanificio Aurora', composition: '100 % lã merino Super 120s', weight: 260, season: 'todo', pattern: 'liso', base: '#1f2b42', line: '#2c3a57', tier: 0, note: 'O tecido mais pedido do atelier: não amarrota, respira e serve de abril a novembro.' },
  { slug: 'risca-carvao', name: 'Risca de giz carvão', origin: 'Huddersfield, Inglaterra', mill: 'Calder & Hope', composition: '100 % lã penteada', weight: 300, season: 'todo', pattern: 'risca', base: '#2b2b2e', line: '#c9c4b9', tier: 1, note: 'Risca branca fina a 1,5 cm. Para quem quer um fato que se reconhece ao fundo da sala.' },
  { slug: 'principe-gales-azul', name: 'Príncipe de Gales azul', origin: 'Biella, Itália', mill: 'Lanificio Aurora', composition: '98 % lã, 2 % caxemira', weight: 280, season: 'todo', pattern: 'xadrez', base: '#33476b', line: '#6f86ad', tier: 1, note: 'Xadrez discreto que só se vê de perto. Fica bem em fato de três peças.' },
  { slug: 'tweed-tabaco', name: 'Tweed tabaco', origin: 'Ilhas Hébridas, Escócia', mill: 'Tecelagem da ilha', composition: '100 % lã virgem', weight: 470, season: 'inverno', pattern: 'tweed', base: '#6b5a45', line: '#8a7458', tier: 1, note: 'Tecido de tear manual, grosso e quente. Para casacos de inverno e sobretudos curtos.' },
  { slug: 'espinha-cinza', name: 'Espinha cinza-pérola', origin: 'Covilhã, Portugal', mill: 'Fábrica da Serra', composition: '100 % lã', weight: 290, season: 'todo', pattern: 'espinha', base: '#7a7d82', line: '#9a9da2', tier: 0, note: 'Feito na Covilhã. A espinha dá textura sem dar nas vistas.' },
  { slug: 'linho-cru', name: 'Linho cru', origin: 'Flandres, Bélgica', mill: 'Linhos do Lys', composition: '100 % linho', weight: 240, season: 'verao', pattern: 'liso', base: '#d9d0bd', line: '#c8bea8', tier: 0, note: 'Amarrota, e é para amarrotar. O fato de verão para casamentos no campo.' },
  { slug: 'verde-garrafa', name: 'Flanela verde-garrafa', origin: 'Biella, Itália', mill: 'Lanificio Aurora', composition: '100 % lã cardada', weight: 340, season: 'inverno', pattern: 'liso', base: '#24402f', line: '#2f5240', tier: 1, note: 'Flanela macia, de toque quente. A cor que este inverno mais saiu do atelier.' },
  { slug: 'seda-noite', name: 'Lã e seda meia-noite', origin: 'Biella, Itália', mill: 'Lanificio Aurora', composition: '80 % lã, 20 % seda', weight: 250, season: 'todo', pattern: 'liso', base: '#121722', line: '#1d2536', tier: 2, note: 'Tem um brilho baixo que só aparece à luz da noite. Para cerimónias e smokings.' },
  { slug: 'camelo-cashmere', name: 'Caxemira camelo', origin: 'Biella, Itália', mill: 'Lanificio Aurora', composition: '90 % lã, 10 % caxemira', weight: 520, season: 'inverno', pattern: 'liso', base: '#b08a5e', line: '#c29d70', tier: 2, note: 'Para sobretudos. Pesado, macio e quente o suficiente para Trás-os-Montes.' },
];

export const TIERS = [
  { n: 0, label: 'Clássico', extra: 0 },
  { n: 1, label: 'Especial', extra: 180 },
  { n: 2, label: 'Reserva', extra: 420 },
];

// Peças: preço base com tecido clássico, metros de tecido gastos e provas
export const GARMENTS = [
  { slug: 'fato', name: 'Fato de duas peças', short: 'Fato', price: 1150, metres: 3.2, fittings: 2, options: ['lapela', 'botoes', 'forro', 'bolsos'], text: 'Casaco e calças, cortados a partir de um molde só teu.' },
  { slug: 'fato-colete', name: 'Fato de três peças', short: 'Três peças', price: 1390, metres: 3.8, fittings: 2, options: ['lapela', 'botoes', 'forro', 'bolsos'], text: 'Casaco, calças e colete do mesmo tecido.' },
  { slug: 'casaco', name: 'Casaco avulso', short: 'Casaco', price: 790, metres: 2, fittings: 2, options: ['lapela', 'botoes', 'forro', 'bolsos'], text: 'Para usar com calças de outra cor ou com ganga.' },
  { slug: 'sobretudo', name: 'Sobretudo', short: 'Sobretudo', price: 1250, metres: 3, fittings: 2, options: ['lapela', 'botoes', 'forro', 'bolsos'], text: 'Comprido até ao joelho, com forro inteiro.' },
  { slug: 'calcas', name: 'Calças', short: 'Calças', price: 340, metres: 1.3, fittings: 1, options: [], text: 'Com ou sem pinças, bainha à medida do sapato.' },
];

export const OPTIONS = {
  lapela: { label: 'Lapela', values: { entalhada: ['Entalhada', 0], pico: ['Em bico', 40], xaile: ['Xaile', 60] } },
  botoes: { label: 'Fecho', values: { um: ['Um botão', 0], dois: ['Dois botões', 0], trespassado: ['Trespassado', 90] } },
  forro: { label: 'Forro', values: { marinho: ['Marinho', 0], bordeaux: ['Bordeaux', 0], estampado: ['Estampado', 70] } },
  bolsos: { label: 'Bolsos', values: { aba: ['Com aba', 0], vivo: ['De vivo', 0], peito: ['Com bolso de peito', 30] } },
};

// Estados da encomenda, pela ordem em que acontecem
export const STAGES = [
  { key: 'medidas', label: 'Medidas tiradas', text: 'Tirámos as medidas e escolheste o tecido.' },
  { key: 'corte', label: 'Molde e corte', text: 'O molde em papel é desenhado só para ti e o tecido é cortado.' },
  { key: 'prova1', label: '1.ª prova', text: 'Vestes o casaco alinhavado e marcamos o que muda.' },
  { key: 'prova2', label: '2.ª prova', text: 'Quase pronto: acertos finais na manga e na bainha.' },
  { key: 'acabamento', label: 'Acabamento', text: 'Botões, casas feitas à mão e passar a ferro.' },
  { key: 'pronto', label: 'Pronto a levantar', text: 'Está à tua espera no atelier.' },
];

export const APPOINTMENTS = {
  consulta: { label: 'Primeira consulta', minutes: 60, text: 'Escolhemos o tecido e o modelo e tiramos as medidas.' },
  prova: { label: 'Prova', minutes: 45, text: 'Para quem já tem uma encomenda: provar e marcar acertos.' },
  entrega: { label: 'Levantar o fato', minutes: 30, text: 'Última prova e levas o fato contigo.' },
};

export const TAILORS = [
  { id: 't-teresa', name: 'Teresa Varela', role: 'Mestre alfaiate', text: 'Aprendeu o ofício numa alfaiataria da Baixa nos anos 90 e desenha todos os moldes do atelier.' },
  { id: 't-vasco', name: 'Vasco Antunes', role: 'Alfaiate de casacos', text: 'Faz os casacos do princípio ao fim, das entretelas às casas dos botões, cosidas à mão.' },
];

// Horário do atelier (terça a sábado)
export const HOURS = { open: '10:00', close: '19:00', days: [2, 3, 4, 5, 6], step: 30 };

// Medidas que guardamos de cada cliente, em centímetros
export const MEASURES = [
  ['pescoco', 'Pescoço', 30, 60],
  ['peito', 'Peito', 70, 160],
  ['cintura', 'Cintura', 60, 160],
  ['anca', 'Anca', 70, 170],
  ['ombro', 'Ombro', 35, 60],
  ['manga', 'Manga', 50, 80],
  ['casaco', 'Comprimento do casaco', 60, 95],
  ['entrepernas', 'Entrepernas', 60, 100],
];

export const fabricBySlug = (slug) => FABRICS.find((f) => f.slug === slug) ?? null;
export const garmentBySlug = (slug) => GARMENTS.find((g) => g.slug === slug) ?? null;
export const tierOf = (n) => TIERS.find((t) => t.n === n);
