// Tudo o que se lê no capítulo 1, e onde está cada coisa.
export const OBJETIVOS = {
  vela: 'Pega na vela que está em cima da mesa',
  contrato: 'Lê o contrato e repara o painel 3',
  tres: 'Repara o painel 3, na galeria',
  damas: 'Três senhoras saíram da parede. Repara os painéis delas e chama-as pelo nome',
  pano: 'Vê o que estava debaixo do pano, ao fundo da galeria',
  chave: 'A chave está onde dormes. Volta ao atelier',
  porta: 'Foge pela porta do fundo da galeria',
};

export const DOCUMENTOS = {
  contrato: { titulo: 'Contrato de restauro', pos: [-2.05, 0.875, 3.68], texto: [
    'Palácio Avelar, 9 de novembro de 1987.',
    'A senhora Inês Valadas fica encarregada de recuperar os doze painéis da galeria em sete noites. Trabalhará sozinha.',
    'Todas as manhãs contará as figuras e escreverá o número no caderno. Se o número não for doze, não sairá do atelier até anoitecer.',
    'Comece pelo painel 3. Os azulejos caídos estão no chão, em frente.',
    'Não levante os lençóis. Não são móveis.',
  ] },
  avo: { titulo: 'Postal da avó', pos: [3.2, 0.93, 3.3], memoria: true, texto: [
    'Inês, disseste ao telefone que ias trabalhar para o Norte, para uma casa grande com azulejos.',
    'Não me disseste o nome da casa. Diz-me o nome da casa.',
  ] },
  razao: { titulo: 'Livro de contas da casa, 1761', pos: [5.25, 0.815, -6.2], texto: [
    'Pago ao mestre Gaspar Teles, pelas senhoras da galeria:',
    'A que traz a gaiola: D. Constança.',
    'A que traz a rosa e a que traz o leque: os nomes foram raspados do papel.',
    'À margem, noutra letra: «Enquanto ninguém as chamar, não descansam. Enquanto as olharem, não andam.»',
  ] },
  leilao: { titulo: 'Recorte de jornal', pos: [5.6, 0.505, -7.05], memoria: true, texto: [
    '«Restaurador desaparece no Palácio Avelar.» Fevereiro de 1954.',
    'Alguém sublinhou uma frase: «Os painéis, segundo a família, foram encontrados em perfeito estado.»',
  ] },
  criada: { titulo: 'Bilhete da criada', pos: [8.72, 0.515, -12], memoria: true, texto: [
    'Não é preciso correr delas. É preciso não lhes virar as costas.',
    'Se ficar uma no caminho, olha para ela até a chama tremer. Quando a luz volta, já não está lá. Está noutro sítio.',
  ] },
  ementa: { titulo: 'Ementa da ceia', pos: [15.3, 0.795, -8.9], texto: [
    'Ceia de 2 de novembro de 1761. Treze lugares.',
    'Às dez para as três, o mestre veio buscar a última senhora para posar. Ela não acabou o vinho.',
    'O lugar dela fica posto. Ordem da casa.',
  ] },
  relojoeiro: { titulo: 'Recado do relojoeiro', pos: [6.75, 0.935, -24.85], texto: [
    'O relógio da sala de jantar não está avariado. Alguém o parou de propósito.',
    'A caixa só abre com os ponteiros na hora em que a última senhora se levantou da mesa. Lá dentro está a chave do quarto das crianças.',
    'Não volto a esta casa. Mande-me o dinheiro pelo correio.',
  ] },
  menina: { titulo: 'Página de um caderno escolar', pos: [15.65, 0.565, -16.75], texto: [
    'A senhora da rosa vem à noite ver se eu durmo. Chama-se Mariana, foi ela que me disse, antes de o mestre lhe acabar a cara.',
    'Agora já não diz nada. Já não tem com quê.',
    'A minha caixa de música toca a mesma cantiga que o cravo. Se eu a tocar igual, o cravo abre a gaveta.',
  ] },
  pauta: { titulo: 'Verso de uma pauta', pos: [5.2, 0.505, -19], memoria: true, texto: [
    'Treze lugares na parede. Doze encomendas.',
    'Perguntei ao mestre para quem era o último. Respondeu que essa pessoa ainda não tinha nascido.',
  ] },
  irma: { titulo: 'Carta por acabar', pos: [18.4, 0.01, -31.2], texto: [
    'Minha irmã Leonor,',
    'Guarda o leque que te dei e abre-o no retrato, para eu saber que és tu.',
    'O mestre diz que o quadro está quase pronto. Diz também que só lhe falta partir um azulejo. Não percebi porquê.',
    'Não vás sozinha à última prova.',
  ] },
};

// Azulejos caídos de cada painel. Apanham-se por qualquer ordem.
export const PECAS = {
  3: [
    { id: 'a0', celula: 5, giro: 1, pos: [-1.95, 0.02, -5.2] },
    { id: 'a1', celula: 10, giro: 2, pos: [-1.7, 0.02, -6.9] },
    { id: 'a2', celula: 12, giro: 3, pos: [-2.1, 0.02, -6.2] },
  ],
  2: [
    { id: 'c0p', celula: 1, giro: 2, pos: [6.0, 0.82, -5.85] },
    { id: 'c1p', celula: 6, giro: 1, pos: [9.3, 0.02, -7.7] },
    { id: 'c2p', celula: 11, giro: 3, pos: [7.3, 0.565, -15.4] },
    { id: 'c3p', celula: 14, giro: 1, pos: [14.75, 0.8, -4.7] },
  ],
  5: [
    { id: 'm0', celula: 5, giro: 3, pos: [12.9, 0.97, -11.65] },
    { id: 'm1', celula: 7, giro: 1, pos: [9.05, 0.02, -26.2] },
    { id: 'm2', celula: 10, giro: 2, pos: [12.2, 0.62, -20.4] },
    { id: 'm3', celula: 13, giro: 1, pos: [18.3, 0.02, -18.7] },
  ],
  7: [
    { id: 'l0', celula: 1, giro: 2, pos: [7.45, 0.94, -24.95] },
    { id: 'l1', celula: 6, giro: 1, pos: [17.8, 0.62, -20.4] },
    { id: 'l2', celula: 9, giro: 3, pos: [13.9, 0.02, -26.2] },
    { id: 'l3', celula: 11, giro: 1, pos: [11.6, 0.02, -31.3] },
    { id: 'l4', celula: 14, giro: 2, pos: [16.1, 0.02, -28.8] },
  ],
};

export const COTOS = {
  c0: [4.95, 0.81, -5.8], c1: [7.3, 0.01, -13.6], c2: [4.2, 0.5, -19.2], c3: [-2.1, 0.01, -26], c4: [2.1, 0.01, -18.4],
  c5: [11.9, 0.965, -11.6], c6: [15.95, 0.56, -16.4], c7: [18.4, 0.01, -23.2], c8: [11.6, 0.01, -28.4],
};
export const NOMES = ['D. Mariana', 'D. Violante', 'D. Leonor', 'D. Constança', 'D. Inácia'];
export const NOME_CERTO = { 2: 'D. Constança', 5: 'D. Mariana', 7: 'D. Leonor' };
export const RETRATO = { 2: 'Quem é a senhora da gaiola?', 5: 'Quem é a senhora da rosa?', 7: 'Quem é a senhora do leque?' };
export const SOSSEGO = {
  2: '«Constança.» A porta da gaiola abre-se sozinha. Ela voltou ao painel.',
  5: '«Mariana.» As pétalas caem todas de uma vez. Ela voltou ao painel.',
  7: '«Leonor.» O leque fecha-se devagar. Ela voltou ao painel.',
};

export const HORA_CERTA = { h: 2, m: 50 };
export const MELODIA = ['mi', 'sol', 'fá', 'ré', 'dó'];

export const FIM = [
  'Voltas a contar as figuras antes de descer.',
  'Doze.',
  'Escreves o número no caderno. A página de hoje já estava preenchida.',
];
