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
  ...['Tiago', 'Marta', 'Nuno', 'Carla', 'Hugo'].map((n, i) => ({ id: `u-demo-${i}`, name: n, email: `${n.toLowerCase()}@duelos.exemplo`, nascimento: '1990-01-01', role: 'cliente', active: true, limiteDiario: 50, pausaAte: null, passwordHash: hash(`demo-${n}-sem-acesso-${i}`), demo: true })),
];

// Pontos = votos grátis × 1 + super-votos × 10 (+ o extra da hora dupla)
const lado = (gratis, superVotos, extraHoraDupla = 0) => ({ gratis, super: superVotos, euros: superVotos, pontos: gratis + superVotos * 10 + extraHoraDupla });
const zero = () => lado(0, 0);
const t = (demo) => (env.demo ? demo : { a: zero(), b: zero() });

const duelos = [
  {
    id: 'd-messi-ronaldo',
    slug: 'messi-vs-ronaldo',
    categoria: 'futebol',
    tipo: 'semanal',
    pergunta: 'Quem é o maior de sempre?',
    a: { nome: 'Messi', sub: 'Argentina', foto: 'messi', cor: 'celeste' },
    b: { nome: 'Ronaldo', sub: 'Portugal', foto: 'ronaldo', cor: 'ouro' },
    inicio: iso(somarDias(fimSemana, -8), 21),
    fim: iso(fimSemana, 21),
    tally: t({ a: lado(48211, 1940, 1200), b: lado(51874, 1455, 900) }),
    destaque: true,
  },
  // Pessoas sem fotografia com licença livre levam um cartaz desenhado (foto: null)
  {
    id: 'd-stable-jason',
    slug: 'stableronaldo-vs-jasontheween',
    categoria: 'criadores',
    tipo: 'semanal',
    pergunta: 'Qual é o streamer com mais piada?',
    a: { nome: 'StableRonaldo', sub: 'Streamer', foto: null, marca: 'SR' },
    b: { nome: 'JasonTheWeen', sub: 'Streamer', foto: null, marca: 'JW' },
    inicio: iso(somarDias(dia, -2), 20),
    fim: iso(somarDias(dia, 5), 22),
    tally: t({ a: lado(18450, 620, 300), b: lado(19720, 540) }),
  },
  {
    id: 'd-wuant-numeiro',
    slug: 'wuant-vs-numeiro',
    categoria: 'criadores',
    tipo: 'semanal',
    pergunta: 'Quem é a lenda do YouTube português?',
    a: { nome: 'Wuant', sub: 'YouTuber', foto: null },
    b: { nome: 'Numeiro', sub: 'YouTuber', foto: null },
    inicio: iso(somarDias(dia, -3), 18),
    fim: iso(somarDias(dia, 4), 21),
    tally: t({ a: lado(22310, 410), b: lado(20870, 515, 200) }),
  },
  {
    id: 'd-porto-lisboa',
    slug: 'porto-vs-lisboa',
    categoria: 'cidades',
    tipo: 'semanal',
    pergunta: 'Qual é a melhor cidade para viver?',
    a: { nome: 'Porto', sub: 'A Invicta', foto: 'porto' },
    b: { nome: 'Lisboa', sub: 'A capital', foto: 'lisboa' },
    inicio: iso(somarDias(dia, -4), 9),
    fim: iso(somarDias(dia, 3), 21),
    tally: t({ a: lado(35210, 880, 400), b: lado(33980, 1010) }),
  },
  {
    id: 'd-cao-gato',
    slug: 'cao-vs-gato',
    categoria: 'animais',
    tipo: 'diario',
    pergunta: 'Qual é o melhor animal de estimação?',
    a: { nome: 'Cão', sub: 'Melhor amigo', foto: 'cao' },
    b: { nome: 'Gato', sub: 'Dono da casa', foto: 'gato' },
    inicio: iso(dia, 0),
    fim: iso(somarDias(dia, 1), 0),
    tally: t({ a: lado(9120, 160), b: lado(9640, 120) }),
  },
  {
    id: 'd-playstation-xbox',
    slug: 'playstation-vs-xbox',
    categoria: 'jogos',
    tipo: 'semanal',
    pergunta: 'Qual é a melhor consola?',
    a: { nome: 'PlayStation', sub: 'Sony', foto: null, marca: 'PS' },
    b: { nome: 'Xbox', sub: 'Microsoft', foto: null, marca: 'XB' },
    inicio: iso(somarDias(dia, -1), 12),
    fim: iso(somarDias(dia, 6), 21),
    tally: t({ a: lado(14200, 300), b: lado(11900, 260) }),
  },
  {
    id: 'd-praia-campo',
    slug: 'praia-vs-campo',
    categoria: 'vida',
    tipo: 'semanal',
    pergunta: 'Férias na praia ou no campo?',
    a: { nome: 'Praia', sub: 'Sol e mar', foto: null },
    b: { nome: 'Campo', sub: 'Sossego e serra', foto: null },
    inicio: iso(somarDias(fimSemana, 1), 9),
    fim: iso(somarDias(fimSemana, 7), 21),
    tally: { a: zero(), b: zero() },
  },
  {
    id: 'd-nata-berlim',
    slug: 'nata-vs-berlim',
    categoria: 'doces',
    tipo: 'diario',
    pergunta: 'Qual é o melhor bolo de pastelaria?',
    a: { nome: 'Pastel de nata', sub: 'Lisboa', foto: 'nata', cor: 'celeste' },
    b: { nome: 'Bola de Berlim', sub: 'Praias de todo o país', foto: 'berlim', cor: 'ouro' },
    inicio: iso(dia, 0),
    fim: iso(somarDias(dia, 1), 0),
    tally: t({ a: lado(6120, 210), b: lado(3980, 145, 100) }),
  },
  {
    id: 'd-sardinha-bacalhau',
    slug: 'sardinha-vs-bacalhau',
    categoria: 'comida',
    tipo: 'semanal',
    pergunta: 'Qual é o prato mais português?',
    a: { nome: 'Sardinha assada', sub: 'Santos populares', foto: 'sardinha', cor: 'celeste' },
    b: { nome: 'Bacalhau com natas', sub: 'Mesa de domingo', foto: 'bacalhau', cor: 'ouro' },
    inicio: iso(somarDias(fimSemana, 1), 9),
    fim: iso(somarDias(fimSemana, 7), 21),
    tally: { a: zero(), b: zero() },
  },
];

// O arquivo só existe na demonstração: num lançamento real começa vazio
const arquivo = [
  {
    id: 'd-francesinha-bifana',
    slug: 'francesinha-vs-bifana',
    categoria: 'comida',
    tipo: 'semanal',
    pergunta: 'Qual é a melhor sandes do país?',
    a: { nome: 'Francesinha', sub: 'Porto', foto: 'francesinha', cor: 'celeste' },
    b: { nome: 'Bifana', sub: 'Vendas Novas', foto: 'bifana', cor: 'ouro' },
    inicio: iso(somarDias(fimSemana, -15), 21),
    fim: iso(somarDias(fimSemana, -8), 21),
    tally: { a: lado(31544, 980, 600), b: lado(27102, 1210, 400) },
  },
  {
    id: 'd-federer-nadal',
    slug: 'federer-vs-nadal',
    categoria: 'tenis',
    tipo: 'semanal',
    pergunta: 'Quem foi o melhor tenista?',
    a: { nome: 'Federer', sub: 'Suíça', foto: 'federer', cor: 'celeste' },
    b: { nome: 'Nadal', sub: 'Espanha', foto: 'nadal', cor: 'ouro' },
    inicio: iso(somarDias(fimSemana, -22), 21),
    fim: iso(somarDias(fimSemana, -15), 21),
    tally: { a: lado(22410, 640), b: lado(24980, 520, 300) },
  },
  {
    id: 'd-fifa-pes',
    slug: 'fifa-vs-pes',
    categoria: 'jogos',
    tipo: 'semanal',
    pergunta: 'Qual foi o melhor jogo de futebol?',
    a: { nome: 'FIFA', sub: 'EA Sports', foto: null, marca: 'FI' },
    b: { nome: 'PES', sub: 'Konami', foto: null, marca: 'PE' },
    inicio: iso(somarDias(fimSemana, -15), 21),
    fim: iso(somarDias(fimSemana, -8), 21),
    tally: { a: lado(16800, 300), b: lado(17950, 210, 100) },
  },
  {
    id: 'd-cafe-cha',
    slug: 'cafe-vs-cha',
    categoria: 'vida',
    tipo: 'diario',
    pergunta: 'Café ou chá?',
    a: { nome: 'Café', sub: 'Uma bica, se faz favor', foto: null },
    b: { nome: 'Chá', sub: 'Com calma', foto: null },
    inicio: iso(somarDias(dia, -3), 0),
    fim: iso(somarDias(dia, -2), 0),
    tally: { a: lado(21000, 350), b: lado(9800, 120) },
  },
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
    ]
  : [];
