import bcrypt from 'bcryptjs';
import { lerPartida } from '../../public/js/shared/xadrez.js';
import { emparelhar, variacaoElo } from '../services/suico.js';
import { hojeIso, proximasNoites, somarDias, ultimaSexta } from '../utils/tempo.js';
import { CLASSICAS } from './classicas.js';

// Dados de demonstração, todos inventados, com datas calculadas a partir de hoje.
// Palavra-passe de todas as contas de teste: roque-demo-2026
const HASH = bcrypt.hashSync('roque-demo-2026', 10);
const hoje = hojeIso();
const as = (dia, hora = '21:00') => `${dia}T${hora}:00.000Z`;

// [id, nome, Elo no início do torneio, forma nestas semanas, quota, há quantos meses é sócio]
const SOCIOS = [
  ['ines', 'Inês Valadar', 1853, 260, 'socio', 41],
  ['tome', 'Tomé Brandoeiro', 1896, 20, 'socio', 60],
  ['rui', 'Rui Casteleiro', 1742, 130, 'socio', 27],
  ['olga', 'Olga Merino', 1815, 0, 'socio', 52],
  ['duarte', 'Duarte Lobão', 1689, 90, 'socio', 14],
  ['marta', 'Marta Seixal', 1751, -40, 'socio', 33],
  ['sara', 'Sara Quental', 1620, 30, 'socio', 19],
  ['ivo', 'Ivo Penedo', 1588, 0, 'socio', 22],
  ['nuno', 'Nuno Alvor', 1654, -80, 'socio', 38],
  ['clara', 'Clara Bexiga', 1571, 40, 'socio', 11],
  ['leonor', 'Leonor Travassos', 1533, 0, 'jovem', 16],
  ['gil', 'Gil Murça', 1490, 60, 'jovem', 8],
  ['bento', 'Bento Arriaga', 1936, null, 'socio', 72],
  ['amelia', 'Amélia Rosado', 1705, null, 'socio', 30],
  ['joaquim', 'Joaquim Fontão', 1602, null, 'socio', 47],
  ['vera', 'Vera Salgueiro', 1447, null, 'socio', 6],
  ['simao', 'Simão Trigueiro', 1312, null, 'jovem', 9],
  ['lia', 'Lia Cardal', 1184, null, 'jovem', 4],
];

// Números pseudo-aleatórios estáveis, para a demonstração ser sempre igual
let semente = 11;
const sorte = () => (semente = (semente * 16807) % 2147483647) / 2147483647;

export const users = SOCIOS.map(([id, name, elo, , quota, meses]) => {
  // Doze meses de Elo que acabam no valor com que começou o torneio
  const passos = Array.from({ length: Math.min(meses, 12) }, () => Math.round((sorte() - 0.42) * 34));
  let v = elo - passos.reduce((s, p) => s + p, 0);
  const eloHistorico = passos.map((p, i) => ({ dia: somarDias(hoje, -30 * (passos.length - i) - 21), elo: (v += p) }));
  return { id, name, email: `${id}@roque.exemplo`, role: 'socio', quota, elo, eloHistorico, active: true, passwordHash: HASH, createdAt: as(somarDias(hoje, -30 * meses)) };
});
users.push({ id: 'helena', name: 'Helena Quadros', email: 'direcao@roque.exemplo', role: 'direcao', quota: null, elo: null, eloHistorico: [], active: true, passwordHash: HASH, createdAt: as(somarDias(hoje, -2000)) });

const porId = Object.fromEntries(users.map((u) => [u.id, u]));
const inscritos = SOCIOS.filter((s) => s[3] !== null).map((s) => s[0]);
const forma = Object.fromEntries(SOCIOS.map((s) => [s[0], s[2] + (s[3] ?? 0)]));

// Datas das rondas: a quarta é a da última sexta-feira aberta
const datas = [ultimaSexta(hoje)];
while (datas.length < 4) datas.unshift(ultimaSexta(somarDias(datas[0], -1)));

export const torneios = [
  { id: 'inverno', nome: 'Torneio de inverno', estado: 'a-decorrer', rondas: 7, ronda: 4, inscritos, datas, ritmo: '60 minutos mais 30 segundos por lance', createdAt: as(somarDias(datas[0], -20)) },
  { id: 'primavera', nome: 'Torneio de primavera', estado: 'inscricoes', rondas: 5, ronda: 0, inscritos: ['bento', 'amelia', 'vera', 'simao', 'olga'], datas: [], ritmo: '25 minutos mais 10 segundos por lance', createdAt: as(somarDias(hoje, -6)) },
];

export const jogos = [];
const elo = (id) => porId[id].elo;
for (let ronda = 1; ronda <= 3; ronda++) {
  for (const { mesa, brancas, pretas } of emparelhar(inscritos, jogos, elo)) {
    const d = forma[brancas] - forma[pretas];
    const resultado = Math.abs(d) < 45 ? '½-½' : d > 0 ? '1-0' : '0-1';
    const varB = variacaoElo(elo(brancas), elo(pretas), resultado);
    jogos.push({ id: `inverno-${ronda}-${mesa}`, torneioId: 'inverno', ronda, mesa, brancas, pretas, resultado, varB, lances: [], confirmadoEm: as(datas[ronda - 1], '23:10') });
    for (const [id, v] of [[brancas, varB], [pretas, -varB]]) {
      porId[id].elo += v;
      porId[id].eloHistorico.push({ dia: datas[ronda - 1], elo: porId[id].elo });
    }
  }
}

// Ronda 4 a decorrer: posição de cada mesa quando a partida ficou suspensa
const MESAS_R4 = [
  ['e4 c5 Cf3 d6 d4 cxd4 Cxd4 Cf6 Cc3 a6 Bg5 e6 f4 Be7 Df3 Dc7 O-O-O Cbd7', '42:10', '38:55'],
  ['d4 Cf6 c4 g6 Cc3 Bg7 e4 d6 Cf3 O-O Be2 e5 O-O Cc6 d5 Ce7', '51:32', '44:07'],
  ['e4 e5 Cf3 Cc6 Bb5 a6 Ba4 Cf6 O-O Be7 Te1 b5 Bb3 d6 c3 O-O h3', '33:48', '40:20'],
  ['d4 d5 c4 e6 Cc3 Cf6 Bg5 Be7 e3 O-O Cf3 Cbd7 Tc1 c6 Bd3 dxc4 Bxc4', '47:15', '29:36'],
  ['e4 e6 d4 d5 Cc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ce7 Dg4', '55:01', '52:44'],
  ['c4 e5 Cc3 Cf6 Cf3 Cc6 g3 d5 cxd5 Cxd5 Bg2 Cb6 O-O Be7', '36:29', '41:18'],
];
for (const { mesa, brancas, pretas } of emparelhar(inscritos, jogos, elo)) {
  const [texto, relogioB, relogioP] = MESAS_R4[mesa - 1];
  jogos.push({ id: `inverno-4-${mesa}`, torneioId: 'inverno', ronda: 4, mesa, brancas, pretas, resultado: null, proposta: null, lances: lerPartida(texto).lances.map((l) => l.uci), relogioB, relogioP });
}
// Uma mesa já tem resultado escrito por um dos jogadores, à espera da confirmação do outro
const quarta = jogos.find((j) => j.ronda === 4 && j.mesa === 4);
quarta.proposta = { resultado: '1-0', por: quarta.brancas };

export const partidas = [
  ...CLASSICAS.map(({ texto, ...p }) => ({ ...p, lances: lerPartida(texto).lances, classica: true, publicada: true, createdAt: as(somarDias(hoje, -400)) })),
  {
    id: 'rapidas-dezembro', titulo: 'Rápida de sexta à noite', brancas: 'Rui Casteleiro', pretas: 'Vera Salgueiro', local: 'Sala do clube', ano: Number(datas[2].slice(0, 4)), abertura: 'Abertura italiana', resultado: '1-0', autorId: 'rui', classica: false, publicada: true,
    resumo: 'Partida de cinco minutos. O bispo e a dama juntam-se em f7 antes de as pretas acabarem o desenvolvimento.', notas: {},
    lances: lerPartida('e4 e5 Bc4 Cc6 Dh5 Cf6 Dxf7#').lances, createdAt: as(datas[2]),
  },
  {
    id: 'por-publicar', titulo: 'Escandinava contra o Joaquim', brancas: 'Joaquim Fontão', pretas: 'Clara Bexiga', local: 'Sala do clube', ano: Number(hoje.slice(0, 4)), abertura: 'Defesa escandinava', resultado: '½-½', autorId: 'clara', classica: false, publicada: false,
    resumo: 'Acabou empatada por acordo, com tudo ainda no tabuleiro.', notas: {},
    lances: lerPartida('e4 d5 exd5 Dxd5 Cc3 Da5 d4 Cf6 Cf3 c6 Bc4 Bf5 Bd2 e6 De2 Bb4').lances, createdAt: as(somarDias(hoje, -1)),
  },
];

export const aulas = [
  { id: 'primeiros-lances', dia: 1, hora: '18:00', nome: 'Primeiros lances', para: 'Dos 6 aos 10 anos', professor: 'Vera Salgueiro', vagas: 10, texto: 'Como andam as peças, o que é um xeque e porque é que o rei se esconde. Metade da hora é a jogar.' },
  { id: 'finais-de-torre', dia: 3, hora: '19:00', nome: 'Finais de torre', para: 'Para quem já joga torneios', professor: 'Bento Arriaga', vagas: 8, texto: 'Lucena, Philidor e a torre atrás do peão passado. São os finais que mais aparecem e os que mais pontos deitam fora.' },
  { id: 'taticas', dia: 5, hora: '19:00', nome: 'Garfos, cravadas e descobertas', para: 'Para quem conhece as regras', professor: 'Amélia Rosado', vagas: 12, texto: 'Vinte posições por aula, todas tiradas de partidas de sócios. Resolve-se em voz alta, sem mexer nas peças.' },
  { id: 'analise', dia: 6, hora: '15:00', nome: 'Análise em grupo', para: 'Aberta a todos', professor: 'Bento Arriaga', vagas: 14, texto: 'Traz a folha de uma partida tua, de preferência perdida. Revemos juntos o lance em que mudou.' },
];
const inscrever = (aulaId, nomes) => nomes.map((participante, i) => ({ id: `${aulaId}-${i}`, aulaId, userId: null, participante, createdAt: as(somarDias(hoje, -10 - i)) }));
export const inscricoes = [
  ...inscrever('primeiros-lances', ['Matilde', 'Afonso', 'Lia', 'Santiago', 'Noa', 'Tiago', 'Júlia', 'Xavier', 'Íris']),
  ...inscrever('finais-de-torre', ['Olga', 'Marta', 'Nuno', 'Rui', 'Sara']),
  ...inscrever('taticas', ['Gil', 'Leonor', 'Simão', 'Ivo']),
  ...inscrever('analise', ['Joaquim', 'Clara', 'Duarte', 'Tomé', 'Amélia', 'Vera', 'Olga']),
  { id: 'taticas-ines', aulaId: 'taticas', userId: 'ines', participante: 'Inês Valadar', createdAt: as(somarDias(hoje, -3)) },
];

const noites = proximasNoites(4);
const reserva = (n, mesa, nome, extra = {}) => ({ id: `r-${n}-${mesa}`, dia: noites[n].dia, mesa, nome, email: 'visita@roque.exemplo', parceiro: false, codigo: `DEMO${n}${mesa}`, userId: null, createdAt: as(hoje), ...extra });
export const reservas = [
  reserva(0, 2, 'Joaquim Fontão'), reserva(0, 3, 'Visita', { parceiro: true }), reserva(0, 7, 'Amélia Rosado'), reserva(0, 8, 'Simão Trigueiro'), reserva(0, 11, 'Visita'),
  reserva(1, 1, 'Inês Valadar', { userId: 'ines', email: 'ines@roque.exemplo' }), reserva(1, 5, 'Vera Salgueiro', { parceiro: true }),
  reserva(2, 4, 'Visita'), reserva(2, 6, 'Bento Arriaga'), reserva(2, 9, 'Lia Cardal'),
];
