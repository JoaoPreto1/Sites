// Tudo o que se lê no capítulo 1, e onde está cada coisa.
export const OBJETIVOS = {
  vela: 'Pega na vela que está em cima da mesa',
  contrato: 'Lê o contrato',
  tres: 'Repara o painel 3, na galeria',
  sete: 'Vai ver o que caiu, junto ao painel 7',
  pedacos: 'Procura os azulejos que faltam no painel 7',
  restaurar: 'Repara o painel 7 e diz-lhe o nome',
  pano: 'Vê o que estava debaixo do pano, ao fundo',
  porta: 'Abre a porta do fundo da galeria',
};

export const DOCUMENTOS = {
  contrato: { titulo: 'Contrato de restauro', pos: [-2.05, 0.875, 3.68], texto: [
    'Palácio Avelar, 9 de novembro de 1987.',
    'A senhora Inês Valadas fica encarregada de recuperar os doze painéis da galeria em sete noites. Trabalhará sozinha.',
    'Todas as manhãs contará as figuras e escreverá o número no caderno. Se o número não for doze, não sairá do atelier até anoitecer.',
    'Comece pelo painel 3. Os azulejos caídos estão no chão, em frente.',
  ] },
  avo: { titulo: 'Postal da avó', pos: [3.2, 0.93, 3.3], memoria: true, texto: [
    'Inês, disseste ao telefone que ias trabalhar para o Norte, para uma casa grande com azulejos.',
    'Não me disseste o nome da casa. Diz-me o nome da casa.',
  ] },
  razao: { titulo: 'Livro de contas da casa, 1761', pos: [5.25, 0.815, -6.2], texto: [
    'Pago ao mestre Gaspar Teles, pelas senhoras da galeria:',
    'Painel 2, a que traz a gaiola: D. Constança.',
    'Painel 5, a que traz a rosa: D. Mariana.',
    'Painel 7, a que traz o leque: o nome foi raspado do papel.',
    'À margem, noutra letra: «Enquanto ninguém as chamar, não descansam. Enquanto as olharem, não andam.»',
  ] },
  irma: { titulo: 'Carta por acabar', pos: [6.75, 0.935, -24.85], texto: [
    'Minha irmã Leonor,',
    'Guarda o leque que te dei e abre-o no retrato, para eu saber que és tu.',
    'O mestre diz que o quadro está quase pronto. Diz também que só lhe falta partir um azulejo. Não percebi porquê.',
    'Não vás sozinha à última prova.',
  ] },
  criada: { titulo: 'Bilhete da criada', pos: [8.72, 0.515, -12], memoria: true, texto: [
    'Não é preciso correr delas. É preciso não lhes virar as costas.',
    'Eu tinha a loiça para levar e as duas mãos ocupadas.',
  ] },
  leilao: { titulo: 'Recorte de jornal', pos: [5.6, 0.505, -7.05], memoria: true, texto: [
    '«Restaurador desaparece no Palácio Avelar.» Fevereiro de 1954.',
    'Alguém sublinhou uma frase: «Os painéis, segundo a família, foram encontrados em perfeito estado.»',
  ] },
  pauta: { titulo: 'Verso de uma pauta', pos: [5.2, 0.505, -19], memoria: true, texto: [
    'Treze lugares na parede. Doze encomendas.',
    'Perguntei ao mestre para quem era o último. Respondeu que essa pessoa ainda não tinha nascido.',
  ] },
};

export const PECAS = {
  3: [
    { id: 'a0', celula: 5, giro: 1, pos: [-1.95, 0.02, -5.2] },
    { id: 'a1', celula: 10, giro: 2, pos: [-1.7, 0.02, -6.9] },
    { id: 'a2', celula: 12, giro: 3, pos: [-2.1, 0.02, -6.2] },
  ],
  7: [
    { id: 'b0', celula: 1, giro: 2, pos: [6.0, 0.82, -5.85] },
    { id: 'b1', celula: 6, giro: 1, pos: [9.3, 0.02, -7.7] },
    { id: 'b2', celula: 9, giro: 3, pos: [7.3, 0.565, -15.4] },
    { id: 'b3', celula: 11, giro: 1, pos: [7.45, 0.94, -24.95] },
    { id: 'b4', celula: 14, giro: 2, pos: [9.05, 0.02, -26.2] },
  ],
};

export const COTOS = { c0: [4.95, 0.81, -5.8], c1: [7.3, 0.01, -13.6], c2: [4.2, 0.5, -19.2], c3: [-2.1, 0.01, -26], c4: [2.1, 0.01, -18.4] };
export const NOMES = ['D. Mariana', 'D. Leonor', 'D. Constança'];
export const NOME_CERTO = 'D. Leonor';

export const FIM = [
  'Voltas a contar as figuras antes de descer.',
  'Doze.',
  'Escreves o número no caderno. A página de hoje já estava preenchida.',
];
