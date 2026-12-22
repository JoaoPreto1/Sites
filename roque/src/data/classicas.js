// Partidas históricas da biblioteca do clube. Os lances são os verdadeiros e o teste confirma que são todos possíveis.
// As notas ficam presas ao número de meios-lances (0 = posição inicial).
export const CLASSICAS = [
  {
    id: 'opera-1858', titulo: 'A partida da Ópera', brancas: 'Paul Morphy', pretas: 'Duque de Brunswick e Conde Isouard', local: 'Paris', ano: 1858, abertura: 'Defesa Philidor', resultado: '1-0',
    resumo: 'Morphy jogou-a num camarote, durante a ópera. Cada lance põe mais uma peça a trabalhar, e no fim só sobram as que dão mate.',
    texto: 'e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#',
    notas: { 0: 'As peças estão no sítio. Carrega em Seguinte para ver a partida lance a lance.', 6: 'O bispo prende o cavalo, mas vai ter de o tomar já a seguir.', 13: 'A dama ataca f7 e b7 ao mesmo tempo.', 19: 'Morphy dá um cavalo por dois peões e pelo ataque ao rei.', 23: 'O grande roque: num só lance o rei foge e a torre entra na coluna aberta.', 25: 'Dá a torre por um cavalo. O que interessa é abrir caminho.', 31: 'A dama oferece-se em b8. O cavalo tem de a tomar, e é isso que as brancas querem.', 33: 'Mate. Morphy entregou a dama um lance antes, e bastaram a torre e o bispo para acabar.' },
  },
  {
    id: 'imortal-1851', titulo: 'A imortal', brancas: 'Adolf Anderssen', pretas: 'Lionel Kieseritzky', local: 'Londres', ano: 1851, abertura: 'Gambito de rei', resultado: '1-0',
    resumo: 'Uma partida de café, sem relógio. Anderssen perde um bispo, as duas torres e a dama, e dá mate com o que resta.',
    texto: 'e4 e5 f4 exf4 Bc4 Qh4+ Kf1 b5 Bxb5 Nf6 Nf3 Qh6 d3 Nh5 Nh4 Qg5 Nf5 c6 g4 Nf6 Rg1 cxb5 h4 Qg6 h5 Qg5 Qf3 Ng8 Bxf4 Qf6 Nc3 Bc5 Nd5 Qxb2 Bd6 Bxg1 e5 Qxa1+ Ke2 Na6 Nxg7+ Kd8 Qf6+ Nxf6 Be7#',
    notas: { 7: 'O rei branco já não pode fazer roque. Anderssen aceita isso em troca de tempo.', 22: 'Primeiro sacrifício: o bispo fica em b5.', 35: 'Um lance calmo que deixa as duas torres por tomar.', 38: 'A dama preta está longe do rei. É tudo o que as brancas precisavam.', 43: 'Agora a dama, para tirar o cavalo de g8.', 45: 'Mate com um bispo e dois cavalos contra quase todas as peças pretas.' },
  },
  {
    id: 'sempre-viva-1852', titulo: 'A sempre-viva', brancas: 'Adolf Anderssen', pretas: 'Jean Dufresne', local: 'Berlim', ano: 1852, abertura: 'Gambito Evans', resultado: '1-0',
    resumo: 'As pretas ameaçam mate num lance. Anderssen não se defende: entrega torre e dama e chega primeiro.',
    texto: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d3 Qb3 Qf6 e5 Qg6 Re1 Nge7 Ba3 b5 Qxb5 Rb8 Qa4 Bb6 Nbd2 Bb7 Ne4 Qf5 Bxd3 Qh5 Nf6+ gxf6 exf6 Rg8 Rad1 Qxf3 Rxe7+ Nxe7 Qxd7+ Kxd7 Bf5+ Ke8 Bd7+ Kf8 Bxe7#',
    notas: { 7: 'O gambito Evans: um peão para ganhar tempo.', 33: 'O cavalo cai em f6 para abrir a coluna do rei.', 37: 'Um lance de torre discreto, com tudo já calculado.', 38: 'As pretas tomam e ameaçam mate em g2.', 41: 'A dama entrega-se em d7, e o rei tem de sair a tomá-la.', 47: 'Mate com os dois bispos e um peão.' },
  },
  {
    id: 'viena-1910', titulo: 'Xeque duplo em Viena', brancas: 'Richard Réti', pretas: 'Savielly Tartakower', local: 'Viena', ano: 1910, abertura: 'Defesa Caro-Kann', resultado: '1-0',
    resumo: 'Onze lances. O xeque duplo obriga o rei a mexer-se, e as duas casas que tem dão mate.',
    texto: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nf6 Qd3 e5 dxe5 Qa5+ Bd2 Qxe5 O-O-O Nxe4 Qd8+ Kxd8 Bg5+ Kc7 Bd8#',
    notas: { 16: 'As pretas ganharam um cavalo e acham que está tudo bem.', 17: 'A dama entra em d8 e puxa o rei para a coluna da torre.', 19: 'Xeque da torre e do bispo ao mesmo tempo. Não há peça que tape os dois.', 21: 'Mate. Se o rei tivesse ido para e8, a torre dava mate em d8.' },
  },
  {
    id: 'seculo-1956', titulo: 'A partida do século', brancas: 'Donald Byrne', pretas: 'Bobby Fischer', local: 'Nova Iorque', ano: 1956, abertura: 'Defesa Grünfeld', resultado: '0-1',
    resumo: 'Fischer tinha 13 anos. Deixa tomar a dama e recebe em troca uma torre, dois bispos, um peão e um ataque que não pára.',
    texto: 'Nf3 Nf6 c4 g6 Nc3 Bg7 d4 O-O Bf4 d5 Qb3 dxc4 Qxc4 c6 e4 Nbd7 Rd1 Nb6 Qc5 Bg4 Bg5 Na4 Qa3 Nxc3 bxc3 Nxe4 Bxe7 Qb6 Bc4 Nxc3 Bc5 Rfe8+ Kf1 Be6 Bxb6 Bxc4+ Kg1 Ne2+ Kf1 Nxd4+ Kg1 Ne2+ Kf1 Nc3+ Kg1 axb6 Qb4 Ra4 Qxb6 Nxd1 h3 Rxa2 Kh2 Nxf2 Re1 Rxe1 Qd8+ Bf8 Nxe1 Bd5 Nf3 Ne4 Qb8 b5 h4 h5 Ne5 Kg7 Kg1 Bc5+ Kf1 Ng3+ Ke1 Bb4+ Kd1 Bb3+ Kc1 Ne2+ Kb1 Nc3+ Kc1 Rc2#',
    notas: { 22: 'O cavalo na borda ataca a dama e não pode ser tomado sem custo.', 34: 'Fischer deixa a dama em b6 e mexe o bispo.', 36: 'Começa uma sequência de xeques que recolhe peça atrás de peça.', 46: 'Fischer já tem dois bispos e um peão pela dama, e a torre de d1 cai a seguir.', 82: 'Mate com torre, bispos e cavalo a trabalhar juntos.' },
  },
  {
    id: 'legal-1750', titulo: 'O mate de Légal', brancas: 'Kermur de Légal', pretas: 'Saint Brie', local: 'Paris', ano: 1750, abertura: 'Defesa Philidor', resultado: '1-0',
    resumo: 'Sete lances, e é a primeira armadilha que ensinamos às segundas-feiras. A data é a tradicional: há dúvidas sobre o ano certo.',
    texto: 'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#',
    notas: { 9: 'O cavalo larga a dama. Quem a tomar perde.', 10: 'As pretas tomam a dama.', 13: 'Mate com três peças menores e a dama branca fora do tabuleiro.' },
  },
];
