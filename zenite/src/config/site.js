// Tudo o que aqui está é fictício: o planetário, as pessoas, os espetáculos e os preços foram inventados para a demonstração.
// As imagens do espaço são desenhadas pelo próprio site (WebGL), não são fotografias.
export const SITE = {
  name: 'Zénite',
  tagline: 'Planetário e observatório de Coimbra',
  city: 'Coimbra',
  street: 'Calçada do Observatório, 12',
  postal: '3000-000 Coimbra',
  lat: '40°12′N',
  lon: '8°25′W',
  email: 'ola@zenite.exemplo',
  phone: '+351 239 000 000',
  domeSize: 18,
  cancelHours: 2,
};

// Horário da casa (as sessões da cúpula só existem dentro dele; a segunda-feira é dia de manutenção)
export const OPENING = [
  { days: 'Terça a sexta', hours: '10:00 – 19:00' },
  { days: 'Sábado e domingo', hours: '10:30 – 20:00' },
  { days: 'Noites de observação', hours: 'Sexta e sábado, 21:00' },
  { days: 'Segunda-feira', hours: 'Fechado' },
];

// Preço de cada tipo de bilhete. As sessões de concerto e de telhado têm preços próprios.
export const TICKETS = [
  { key: 'adulto', label: 'Adulto', hint: '13 a 64 anos' },
  { key: 'crianca', label: 'Criança', hint: '3 a 12 anos' },
  { key: 'senior', label: 'Sénior', hint: '65 ou mais' },
];

export const KINDS = {
  cupula: { label: 'Na cúpula', place: 'Cúpula' },
  telhado: { label: 'No telhado', place: 'Telhado' },
  concerto: { label: 'Concerto', place: 'Cúpula' },
};

export const AUDIENCES = {
  familias: 'Famílias',
  todos: 'Todos',
  pequenos: 'Pequenos',
  adultos: 'Adultos',
};

export const SHOWS = [
  {
    slug: 'sistema-solar',
    title: 'O Sistema Solar, à escala',
    kind: 'cupula',
    audience: 'familias',
    minAge: 6,
    minutes: 40,
    art: 'saturno',
    prices: { adulto: 8, crianca: 5, senior: 6 },
    lead: 'Do Sol até Neptuno sem sair da cadeira, com as distâncias certas.',
    text: [
      'A cúpula começa às escuras e o Sol aparece do tamanho de uma laranja. A partir daí, cada planeta surge à distância certa para essa escala: Mercúrio a três metros, a Terra a quase nove, Neptuno lá ao fundo, a mais de 250 metros.',
      'Paramos em cada um para ver de perto como é o chão, o tempo que faz e quanto duraria lá um dia. No fim, voltamos para casa a tempo de perceber porque é que a Terra é o único com água à superfície.',
    ],
    learn: ['Porque é que os planetas estão tão longe uns dos outros', 'Como se formam os anéis de Saturno', 'Quanto pesarias em Júpiter'],
  },
  {
    slug: 'andromeda',
    title: 'Uma viagem até Andrómeda',
    kind: 'cupula',
    audience: 'todos',
    minAge: 8,
    minutes: 40,
    art: 'andromeda',
    prices: { adulto: 8, crianca: 5, senior: 6 },
    lead: 'A galáxia mais distante que se vê a olho nu, contada como uma viagem.',
    text: [
      'Andrómeda está a dois milhões e meio de anos-luz e, numa noite sem lua e longe das cidades, vê-se sem telescópio, como uma mancha clara. Nesta sessão saímos da Via Láctea e atravessamos o espaço entre as duas.',
      'Pelo caminho explicamos como se medem estas distâncias e o que vai acontecer quando as duas galáxias se encontrarem, daqui a uns milhares de milhões de anos.',
    ],
    learn: ['O que é um ano-luz', 'Como encontrar Andrómeda no céu de outono', 'O que acontece quando duas galáxias se cruzam'],
  },
  {
    slug: 'lua',
    title: 'A Lua, a vizinha das marés',
    kind: 'cupula',
    audience: 'todos',
    minAge: 6,
    minutes: 35,
    art: 'lua',
    prices: { adulto: 8, crianca: 5, senior: 6 },
    lead: 'Porque muda de forma, porque tem manchas escuras e o que faz ao mar.',
    text: [
      'Começamos com a Lua desta noite, tal como está no céu, e fazemos passar um mês inteiro em dois minutos para ver as fases a acontecer.',
      'Depois descemos até à superfície: as crateras, os mares de lava antiga e os sítios onde as missões tripuladas pousaram. No fim, a cúpula enche-se de água para mostrar como a Lua puxa as marés.',
    ],
    learn: ['Porque é que vemos sempre a mesma face da Lua', 'O que são os mares lunares', 'Como a Lua faz as marés'],
  },
  {
    slug: 'nebulosas',
    title: 'Onde nascem as estrelas',
    kind: 'cupula',
    audience: 'todos',
    minAge: 10,
    minutes: 45,
    art: 'nebulosa',
    prices: { adulto: 8, crianca: 5, senior: 6 },
    lead: 'Nuvens de gás e poeira onde se acendem as estrelas novas.',
    text: [
      'As nebulosas são berçários de estrelas. Entramos numa delas e vemos o gás a juntar-se, a aquecer e, um dia, a acender-se.',
      'É a sessão mais contemplativa da semana, com música feita para a cúpula e pouca narração. Recomendada para quem já viu as outras.',
    ],
    learn: ['De que são feitas as estrelas', 'Porque têm cores diferentes', 'O que vai acontecer ao Sol'],
  },
  {
    slug: 'primeiros-ceus',
    title: 'Os primeiros céus',
    kind: 'cupula',
    audience: 'pequenos',
    minAge: 3,
    minutes: 25,
    art: 'estrelas',
    prices: { adulto: 6, crianca: 4, senior: 5 },
    lead: 'Para os mais pequenos: as primeiras constelações, com voz ao vivo.',
    text: [
      'Uma sessão curta, com a luz nunca totalmente apagada, para crianças dos 3 aos 6 anos. Uma das nossas monitoras conta a história de cada constelação enquanto ela se desenha na cúpula.',
      'As crianças podem falar, perguntar e apontar. No fim, cada uma leva para casa um mapa do céu para pintar.',
    ],
    learn: ['Encontrar a Ursa Maior', 'Distinguir uma estrela de um planeta', 'Porque é que o céu é escuro à noite'],
  },
  {
    slug: 'observacao',
    title: 'Noite de observação',
    kind: 'telhado',
    audience: 'todos',
    minAge: 8,
    minutes: 90,
    art: 'telescopio',
    capacity: 20,
    prices: { adulto: 10, crianca: 7, senior: 8 },
    lead: 'No telhado, com o telescópio de 40 cm e um astrónomo a apontar.',
    text: [
      'Subimos ao telhado do edifício, onde está o telescópio principal, e olhamos para o que o céu dessa noite tiver: a Lua, os planetas que estiverem visíveis, enxames de estrelas e, com sorte, uma galáxia.',
      'São no máximo vinte pessoas por noite. Se o céu estiver tapado, a equipa avisa até às 18h e o bilhete é devolvido por inteiro.',
    ],
    learn: ['Usar um telescópio a sério', 'Orientar-se pelas estrelas', 'Fotografar a Lua com o telemóvel'],
  },
  {
    slug: 'concerto',
    title: 'Concerto debaixo das estrelas',
    kind: 'concerto',
    audience: 'adultos',
    minAge: 16,
    minutes: 60,
    art: 'cupula',
    prices: { adulto: 12, crianca: 12, senior: 12 },
    lead: 'Piano e violoncelo ao vivo, com o céu a mexer devagar por cima.',
    text: [
      'Aos sábados à noite a cúpula vira sala de concertos. Dois músicos tocam no centro e o céu acompanha a música, sem narração.',
      'As cadeiras reclinam quase até à horizontal. Muita gente fecha os olhos, e não faz mal nenhum.',
    ],
    learn: ['Programa diferente todos os meses', 'Sem narração', 'Cadeiras reclináveis'],
  },
];

export const showBySlug = (slug) => SHOWS.find((s) => s.slug === slug) ?? null;

// A sala: o projetor fica ao centro e as cadeiras estão em cinco anéis à volta (A é o mais perto)
export const DOME_RINGS = [
  { row: 'A', seats: 14 },
  { row: 'B', seats: 20 },
  { row: 'C', seats: 26 },
  { row: 'D', seats: 32 },
  { row: 'E', seats: 38 },
];
export const DOME_SEATS = DOME_RINGS.flatMap((r) => Array.from({ length: r.seats }, (_, i) => `${r.row}${i + 1}`));
export const DOME_CAPACITY = DOME_SEATS.length;

export const capacityOf = (show) => show.capacity ?? DOME_CAPACITY;
export const hasSeats = (show) => show.kind !== 'telhado';

// Programas para escolas, por ciclo
export const SCHOOL_PROGRAMS = [
  { key: 'pre', label: 'Pré-escolar', show: 'primeiros-ceus', text: 'Sessão curta com luz suave e uma história contada ao vivo.' },
  { key: '1ciclo', label: '1.º ciclo', show: 'sistema-solar', text: 'O Sistema Solar à escala, com um caderno de exploração para a sala de aula.' },
  { key: '2ciclo', label: '2.º e 3.º ciclos', show: 'lua', text: 'Fases da Lua, marés e eclipses, ligados ao programa de Ciências Naturais e de Físico-Química.' },
  { key: 'secundario', label: 'Secundário', show: 'nebulosas', text: 'Evolução das estrelas e espectros, com uma conversa de 20 minutos com um astrónomo.' },
];

// O que procurar no céu em cada estação, à noite, a partir de Portugal (constelações que se veem sempre nessa altura do ano)
export const SEASON_SKY = {
  inverno: {
    label: 'Inverno',
    items: [
      ['Orionte', 'As três estrelas do cinto, em linha, a sul. Por baixo, a nebulosa de Orionte vê-se com binóculos.'],
      ['Plêiades', 'Um grupo pequeno e apertado de estrelas azuladas, no Touro. A olho nu contam-se seis ou sete.'],
      ['Sírio', 'A estrela mais brilhante do céu noturno, baixa a sudeste, a cintilar de várias cores.'],
      ['Gémeos', 'Castor e Pólux, duas estrelas lado a lado, por cima de Orionte.'],
    ],
  },
  primavera: {
    label: 'Primavera',
    items: [
      ['Ursa Maior', 'A "caçarola" está alta no céu. Seguindo as duas estrelas da ponta chega-se à Estrela Polar.'],
      ['Leão', 'Um ponto de interrogação ao contrário, que forma a cabeça do leão, com Régulo no fundo.'],
      ['Arcturo', 'Uma estrela laranja e brilhante a leste. Encontra-se continuando a curva do cabo da Ursa Maior.'],
      ['Espiga', 'A estrela principal da Virgem, branca, baixa a sudeste.'],
    ],
  },
  verao: {
    label: 'Verão',
    items: [
      ['Triângulo de verão', 'Vega, Deneb e Altair, três estrelas brilhantes quase por cima da cabeça.'],
      ['Via Láctea', 'Longe das luzes da cidade vê-se como uma faixa leitosa a atravessar o céu de norte a sul.'],
      ['Escorpião', 'Baixo a sul, com Antares, uma estrela vermelha no "coração".'],
      ['Sagitário', 'O "bule de chá" ao lado do Escorpião, na zona mais densa da Via Láctea.'],
    ],
  },
  outono: {
    label: 'Outono',
    items: [
      ['Andrómeda', 'Numa noite sem lua, longe da cidade, a galáxia vê-se como uma mancha esbatida.'],
      ['Pégaso', 'Um grande quadrado de quatro estrelas, alto no céu a sul.'],
      ['Cassiopeia', 'Um W bem marcado, a norte, do lado oposto da Ursa Maior em relação à Polar.'],
      ['Plêiades', 'Começam a subir a leste ao serão, a anunciar o inverno.'],
    ],
  },
};

export const ROOF_WEATHER = {
  limpo: { label: 'Céu limpo', text: 'A observação de hoje está confirmada.' },
  nuvens: { label: 'Algumas nuvens', text: 'Vamos subir na mesma; se fechar, mostramos o céu na cúpula.' },
  tapado: { label: 'Céu tapado', text: 'A observação de hoje não se faz. Os bilhetes são devolvidos.' },
};

// Lugares para cadeira de rodas (sem cadeira fixa, junto à parede)
export const ACCESSIBLE_SEATS = ['E1', 'E2', 'E20', 'E21'];
