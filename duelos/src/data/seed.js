import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { domingo, hoje, lisboa, somarDias } from '../utils/dates.js';

// Tudo o que está aqui é fictício. As datas são calculadas a partir de hoje para o site estar sempre "vivo".
const dia = hoje();
// O duelo da semana fecha no próximo domingo às 21h (se hoje for domingo, no da semana que vem)
const fimSemana = domingo(somarDias(dia, 1));
const iso = (isoDia, h = 0, m = 0) => lisboa(isoDia, h, m).toISOString();

const hash = (p) => bcrypt.hashSync(p, 10);

export const users = [
  { id: 'u-equipa', name: 'Equipa Duelos', email: 'equipa@duelos.exemplo', nascimento: '1988-03-14', role: 'equipa', active: true, limiteDiario: 50, pausaAte: null, passwordHash: hash('duelos-equipa-2026') },
  { id: 'u-cliente', name: 'Rita Fontes', email: 'cliente@duelos.exemplo', nascimento: '1994-07-02', role: 'cliente', active: true, limiteDiario: 20, pausaAte: null, passwordHash: hash('duelos-cliente-2026') },
  // Pessoas de demonstração que "compram" super-votos quando o modo de demonstração está ligado
  // Criadores da comunidade: a Inês está certificada; o Rui pediu a certificação e espera pela equipa
  { id: 'u-criador', name: 'Inês Castro', email: 'criador@duelos.exemplo', nascimento: '1997-11-20', role: 'cliente', active: true, limiteDiario: 20, pausaAte: null, passwordHash: hash('duelos-criador-2026'), criador: { handle: 'debatesdaines', nome: 'Debates da Inês', bio: 'Cinema, séries e as discussões que acabam sempre em gritos ao jantar.', certificado: true, pedidoCertificacao: { estado: 'aceite', motivo: 'Faço vídeos de debates no TikTok.', data: iso(somarDias(dia, -40), 12) }, desde: iso(somarDias(dia, -60), 12) } },
  { id: 'u-criador-2', name: 'Rui Matos', email: 'rui@duelos.exemplo', nascimento: '2000-04-08', role: 'cliente', active: true, limiteDiario: 20, pausaAte: null, passwordHash: hash('demo-rui-sem-acesso'), demo: true, criador: { handle: 'ruidobairro', nome: 'Rui do Bairro', bio: 'Jogos de telemóvel e polémicas de café.', certificado: false, pedidoCertificacao: { estado: 'pendente', motivo: 'Já tenho um duelo aprovado e quero publicar mais.', data: iso(somarDias(dia, -1), 18) }, desde: iso(somarDias(dia, -12), 12) } },
  ...['Tiago', 'Marta', 'Nuno', 'Carla', 'Hugo'].map((n, i) => ({ id: `u-demo-${i}`, name: n, email: `${n.toLowerCase()}@duelos.exemplo`, nascimento: '1990-01-01', role: 'cliente', active: true, limiteDiario: 50, pausaAte: null, passwordHash: hash(`demo-${n}-sem-acesso-${i}`), demo: true })),
];

// Pontos = votos grátis × 1 + super-votos × 10 (+ o extra da hora dupla)
const lado = (gratis, superVotos, extraHoraDupla = 0) => ({ gratis, super: superVotos, euros: superVotos, pontos: gratis + superVotos * 10 + extraHoraDupla });
const zero = () => lado(0, 0);
const t = (demo) => (env.demo ? demo : { a: zero(), b: zero() });

// Um duelo em poucas linhas. "foto: null" = sem fotografia com licença livre: leva o cartaz com as iniciais
const duelo = (id, slug, categoria, tipo, pergunta, a, b, inicio, fim, tally, extra = {}) => ({ id, slug, categoria, tipo, pergunta, a: { foto: null, ...a }, b: { foto: null, ...b }, inicio, fim, tally, ...extra });
const semana = (diasAtras, diasAFrente) => [iso(somarDias(dia, -diasAtras), 20), iso(somarDias(dia, diasAFrente), 22)];

const duelos = [
  // Futebol
  duelo('d-messi-ronaldo', 'messi-vs-ronaldo', 'futebol', 'semanal', 'Quem é o maior de sempre?', { nome: 'Messi', sub: 'Argentina', foto: 'messi' }, { nome: 'Ronaldo', sub: 'Portugal', foto: 'ronaldo' }, iso(somarDias(fimSemana, -8), 21), iso(fimSemana, 21), t({ a: lado(48211, 1940, 1200), b: lado(51874, 1455, 900) }), { destaque: true }),
  duelo('d-mbappe-haaland', 'mbappe-vs-haaland', 'futebol', 'semanal', 'Quem vai dominar a próxima década?', { nome: 'Mbappé', sub: 'França' }, { nome: 'Haaland', sub: 'Noruega' }, ...semana(2, 5), t({ a: lado(27340, 690), b: lado(25110, 810, 300) })),
  duelo('d-real-barca', 'real-madrid-vs-barcelona', 'futebol', 'semanal', 'Qual é o maior clube do mundo?', { nome: 'Real Madrid', sub: 'Espanha', marca: 'RM' }, { nome: 'Barcelona', sub: 'Espanha', marca: 'FCB' }, ...semana(3, 4), t({ a: lado(39870, 1320, 500), b: lado(38420, 1190) })),
  duelo('d-mourinho-guardiola', 'mourinho-vs-guardiola', 'futebol', 'semanal', 'Quem é o melhor treinador?', { nome: 'Mourinho', sub: 'Portugal' }, { nome: 'Guardiola', sub: 'Espanha' }, ...semana(1, 6), t({ a: lado(15880, 420), b: lado(14970, 380) })),
  // Outros desportos
  duelo('d-lebron-jordan', 'lebron-vs-jordan', 'desporto', 'semanal', 'Quem é o GOAT do basquetebol?', { nome: 'LeBron', sub: 'Basquetebol' }, { nome: 'Jordan', sub: 'Basquetebol' }, ...semana(2, 5), t({ a: lado(21450, 540), b: lado(24380, 610, 200) })),
  duelo('d-hamilton-verstappen', 'hamilton-vs-verstappen', 'desporto', 'semanal', 'Quem é o melhor piloto de Fórmula 1?', { nome: 'Hamilton', sub: 'Reino Unido' }, { nome: 'Verstappen', sub: 'Países Baixos' }, ...semana(4, 3), t({ a: lado(17230, 480), b: lado(16900, 520) })),
  // Streamers e YouTubers
  duelo('d-kai-speed', 'kai-cenat-vs-ishowspeed', 'criadores', 'diario', 'Quem é o maior streamer do mundo?', { nome: 'Kai Cenat', sub: 'Streamer' }, { nome: 'IShowSpeed', sub: 'Streamer', marca: 'IS' }, iso(dia, 0), iso(somarDias(dia, 1), 0), t({ a: lado(12480, 390), b: lado(13950, 420, 200) })),
  duelo('d-mrbeast-pewdiepie', 'mrbeast-vs-pewdiepie', 'criadores', 'semanal', 'Quem é o rei do YouTube?', { nome: 'MrBeast', sub: 'YouTuber', marca: 'MB' }, { nome: 'PewDiePie', sub: 'YouTuber', marca: 'PD' }, ...semana(3, 4), t({ a: lado(26700, 610), b: lado(22950, 480) })),
  duelo('d-stable-jason', 'stableronaldo-vs-jasontheween', 'criadores', 'semanal', 'Qual é o streamer com mais piada?', { nome: 'StableRonaldo', sub: 'Streamer', marca: 'SR' }, { nome: 'JasonTheWeen', sub: 'Streamer', marca: 'JW' }, ...semana(2, 5), t({ a: lado(18450, 620, 300), b: lado(19720, 540) })),
  duelo('d-wuant-numeiro', 'wuant-vs-numeiro', 'criadores', 'semanal', 'Quem é a lenda do YouTube português?', { nome: 'Wuant', sub: 'YouTuber' }, { nome: 'Numeiro', sub: 'YouTuber' }, ...semana(3, 4), t({ a: lado(22310, 410), b: lado(20870, 515, 200) })),
  // Música
  duelo('d-drake-kendrick', 'drake-vs-kendrick-lamar', 'musica', 'semanal', 'Quem é o melhor rapper da geração?', { nome: 'Drake', sub: 'Canadá' }, { nome: 'Kendrick Lamar', sub: 'Estados Unidos' }, ...semana(2, 5), t({ a: lado(19840, 470), b: lado(23120, 690, 300) })),
  duelo('d-bad-bunny-weeknd', 'bad-bunny-vs-the-weeknd', 'musica', 'semanal', 'Quem tem os maiores êxitos?', { nome: 'Bad Bunny', sub: 'Porto Rico' }, { nome: 'The Weeknd', sub: 'Canadá', marca: 'TW' }, ...semana(1, 6), t({ a: lado(11870, 260), b: lado(12940, 300) })),
  // Videojogos
  duelo('d-gta-rdr', 'gta-vs-red-dead', 'jogos', 'semanal', 'Qual é o melhor jogo da Rockstar?', { nome: 'GTA', sub: 'Grand Theft Auto' }, { nome: 'Red Dead', sub: 'Red Dead Redemption', marca: 'RD' }, ...semana(2, 5), t({ a: lado(20310, 480), b: lado(18760, 440) })),
  duelo('d-fortnite-minecraft', 'fortnite-vs-minecraft', 'jogos', 'semanal', 'Qual é o maior jogo de sempre?', { nome: 'Fortnite', sub: 'Battle royale' }, { nome: 'Minecraft', sub: 'Blocos sem fim' }, ...semana(4, 3), t({ a: lado(16540, 350), b: lado(21980, 410) })),
  duelo('d-playstation-xbox', 'playstation-vs-xbox', 'jogos', 'semanal', 'Qual é a melhor consola?', { nome: 'PlayStation', sub: 'Sony', marca: 'PS' }, { nome: 'Xbox', sub: 'Microsoft', marca: 'XB' }, ...semana(1, 6), t({ a: lado(14200, 300), b: lado(11900, 260) })),
  // Séries, filmes e anime
  duelo('d-naruto-onepiece', 'naruto-vs-one-piece', 'series', 'semanal', 'Qual é o melhor anime de sempre?', { nome: 'Naruto', sub: 'Anime' }, { nome: 'One Piece', sub: 'Anime', marca: 'OP' }, ...semana(3, 4), t({ a: lado(17650, 380), b: lado(19980, 450, 200) })),
  // Tecnologia e comida
  duelo('d-iphone-android', 'iphone-vs-android', 'tecnologia', 'semanal', 'Qual é o melhor telemóvel?', { nome: 'iPhone', sub: 'Apple', marca: 'IP' }, { nome: 'Android', sub: 'Samsung, Google e companhia', marca: 'AN' }, ...semana(2, 5), t({ a: lado(23400, 710), b: lado(22100, 390) })),
  duelo('d-ananas', 'pizza-com-ananas-sim-ou-nao', 'comida', 'diario', 'Ananás na pizza: sim ou não?', { nome: 'Com ananás', sub: 'Pizza havaiana', marca: 'SIM' }, { nome: 'Sem ananás', sub: 'Nunca na vida', marca: 'NÃO' }, iso(dia, 0), iso(somarDias(dia, 1), 0), t({ a: lado(8120, 140), b: lado(11340, 210) })),
  duelo('d-nata-berlim', 'nata-vs-berlim', 'comida', 'semanal', 'Qual é o melhor bolo português?', { nome: 'Pastel de nata', sub: 'Lisboa', foto: 'nata' }, { nome: 'Bola de Berlim', sub: 'Praias de todo o país', foto: 'berlim' }, ...semana(1, 6), t({ a: lado(6120, 210), b: lado(3980, 145, 100) })),
  // Cidades
  duelo('d-porto-lisboa', 'porto-vs-lisboa', 'cidades', 'semanal', 'Qual é a melhor cidade para viver?', { nome: 'Porto', sub: 'A Invicta', foto: 'porto' }, { nome: 'Lisboa', sub: 'A capital', foto: 'lisboa' }, ...semana(4, 3), t({ a: lado(35210, 880, 400), b: lado(33980, 1010) })),
  // Abrem na próxima semana
  // Comunidade: criados por criadores ("criador" guarda uma cópia do nome e do selo)
  duelo('d-c-aranha', 'tom-holland-vs-tobey-maguire', 'series', 'semanal', 'Qual é o melhor Homem-Aranha?', { nome: 'Tom Holland', sub: 'Marvel' }, { nome: 'Tobey Maguire', sub: 'Sam Raimi' }, ...semana(2, 5), t({ a: lado(7420, 47), b: lado(8130, 20) }), { criador: { id: 'u-criador', handle: 'debatesdaines', nome: 'Debates da Inês', certificado: true }, revisao: 'aprovado' }),
  duelo('d-c-cola', 'coca-cola-vs-pepsi', 'comida', 'diario', 'Qual é o melhor refrigerante de cola?', { nome: 'Coca-Cola', sub: 'Desde 1886', marca: 'CC' }, { nome: 'Pepsi', sub: 'Desde 1893' }, iso(dia, 0), iso(somarDias(dia, 1), 0), t({ a: lado(5210, 0), b: lado(3880, 18) }), { criador: { id: 'u-criador', handle: 'debatesdaines', nome: 'Debates da Inês', certificado: true }, revisao: 'aprovado' }),
  duelo('d-c-clash', 'clash-royale-vs-brawl-stars', 'jogos', 'semanal', 'Qual é o melhor jogo de telemóvel?', { nome: 'Clash Royale', sub: 'Supercell', marca: 'CR' }, { nome: 'Brawl Stars', sub: 'Supercell', marca: 'BS' }, ...semana(3, 4), t({ a: lado(4120, 15), b: lado(4630, 25) }), { criador: { id: 'u-criador-2', handle: 'ruidobairro', nome: 'Rui do Bairro', certificado: false }, revisao: 'aprovado' }),
  duelo('d-c-sushi', 'sushi-vs-pizza', 'comida', 'semanal', 'Qual é a melhor comida para pedir em casa?', { nome: 'Sushi', sub: 'Japão' }, { nome: 'Pizza', sub: 'Itália' }, iso(dia, 0), iso(somarDias(dia, 7), 0), { a: zero(), b: zero() }, { criador: { id: 'u-criador-2', handle: 'ruidobairro', nome: 'Rui do Bairro', certificado: false }, revisao: 'pendente' }),
  duelo('d-bb-got', 'breaking-bad-vs-game-of-thrones', 'series', 'semanal', 'Qual é a melhor série de sempre?', { nome: 'Breaking Bad', sub: 'AMC', marca: 'BB' }, { nome: 'Game of Thrones', sub: 'HBO', marca: 'GOT' }, iso(somarDias(fimSemana, 1), 9), iso(somarDias(fimSemana, 7), 21), { a: zero(), b: zero() }),
  duelo('d-taylor-beyonce', 'taylor-swift-vs-beyonce', 'musica', 'semanal', 'Quem é a maior estrela pop?', { nome: 'Taylor Swift', sub: 'Estados Unidos' }, { nome: 'Beyoncé', sub: 'Estados Unidos' }, iso(somarDias(fimSemana, 1), 9), iso(somarDias(fimSemana, 7), 21), { a: zero(), b: zero() }),
];

// O arquivo só existe na demonstração: num lançamento real começa vazio
const arquivo = [
  duelo('d-francesinha-bifana', 'francesinha-vs-bifana', 'comida', 'semanal', 'Qual é a melhor sandes do país?', { nome: 'Francesinha', sub: 'Porto', foto: 'francesinha' }, { nome: 'Bifana', sub: 'Vendas Novas', foto: 'bifana' }, iso(somarDias(fimSemana, -15), 21), iso(somarDias(fimSemana, -8), 21), { a: lado(31544, 980, 600), b: lado(27102, 1210, 400) }),
  duelo('d-federer-nadal', 'federer-vs-nadal', 'desporto', 'semanal', 'Quem foi o melhor tenista?', { nome: 'Federer', sub: 'Suíça', foto: 'federer' }, { nome: 'Nadal', sub: 'Espanha', foto: 'nadal' }, iso(somarDias(fimSemana, -22), 21), iso(somarDias(fimSemana, -15), 21), { a: lado(22410, 640), b: lado(24980, 520, 300) }),
  duelo('d-fifa-pes', 'fifa-vs-pes', 'jogos', 'semanal', 'Qual foi o melhor jogo de futebol?', { nome: 'FIFA', sub: 'EA Sports', marca: 'FI' }, { nome: 'PES', sub: 'Konami', marca: 'PE' }, iso(somarDias(fimSemana, -15), 21), iso(somarDias(fimSemana, -8), 21), { a: lado(16800, 300), b: lado(17950, 210, 100) }),
  duelo('d-barbie-oppenheimer', 'barbie-vs-oppenheimer', 'series', 'semanal', 'Qual foi o filme do ano?', { nome: 'Barbie', sub: 'Greta Gerwig' }, { nome: 'Oppenheimer', sub: 'Christopher Nolan', marca: 'OP' }, iso(somarDias(fimSemana, -22), 21), iso(somarDias(fimSemana, -15), 21), { a: lado(19400, 330), b: lado(21650, 290) }),
];

export const duels = env.demo ? [...duelos, ...arquivo] : duelos;

// Super-votos da conta de demonstração (para a área de cliente não aparecer vazia)
const compra = (n, duelId, ladoEscolhido, qtd, quando, horaDupla = false) => ({
  id: `o-${n}`,
  numero: `DL-${quando.slice(0, 4)}-${String(n).padStart(6, '0')}`,
  userId: 'u-cliente',
  duelId,
  lado: ladoEscolhido,
  qtd,
  euros: qtd,
  pontos: qtd * 10 * (horaDupla ? 2 : 1),
  multiplicador: horaDupla ? 2 : 1,
  metodo: 'mbway',
  estado: 'pago',
  teste: true,
  createdAt: quando,
});

export const orders = env.demo
  ? [
      compra(1, 'd-federer-nadal', 'a', 5, iso(somarDias(fimSemana, -18), 19, 12)),
      compra(2, 'd-francesinha-bifana', 'a', 10, iso(somarDias(fimSemana, -10), 21, 30), true),
      compra(3, 'd-messi-ronaldo', 'b', 5, iso(somarDias(dia, -1), 13, 5)),
      // Super-votos em duelos da comunidade: 70 % para a Inês (certificada), 60 % para o Rui
      ...[
        [4, 'd-c-aranha', 20, 2, 'u-criador', 0.7],
        [5, 'd-c-aranha', 35, 1, 'u-criador', 0.7],
        [6, 'd-c-cola', 18, 0, 'u-criador', 0.7],
        [7, 'd-c-aranha', 12, 4, 'u-criador', 0.7],
        [8, 'd-c-clash', 25, 2, 'u-criador-2', 0.6],
        [9, 'd-c-clash', 15, 1, 'u-criador-2', 0.6],
      ].map(([n, duelId, qtd, diasAtras, criadorId, taxa]) => ({
        ...compra(n, duelId, n % 2 ? 'a' : 'b', qtd, iso(somarDias(dia, -diasAtras), 15, n)),
        userId: `u-demo-${n % 5}`,
        criadorId,
        parteCriador: Math.round(qtd * taxa * 100) / 100,
        partePlataforma: Math.round(qtd * (1 - taxa) * 100) / 100,
      })),
    ]
  : [];
