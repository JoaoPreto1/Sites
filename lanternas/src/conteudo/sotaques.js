// Sotaques e variantes. As vozes vêm do próprio browser: zh-CN (Pequim), zh-TW (Taiwan), zh-HK (cantonês).
export const VARIANTES = [
  {
    id: 'pequim',
    nome: 'Mandarim padrão · Pequim',
    zh: '普通话 · Pǔtōnghuà',
    voz: 'zh-CN',
    texto: [
      'É o chinês da escola, da televisão e dos exames HSK, baseado na pronúncia de Pequim. É a variante que este site ensina.',
      'Em Pequim junta-se muitas vezes um “r” no fim das palavras, o 儿化 (érhuà): 哪儿 nǎr (onde), 一点儿 yìdiǎnr (um bocadinho), 玩儿 wánr (brincar).',
      'Os sons zh, ch e sh dizem-se com a ponta da língua enrolada para trás, e o tom neutro é muito frequente: 东西 dōngxi (coisa).',
    ],
  },
  {
    id: 'taiwan',
    nome: 'Mandarim de Taiwan',
    zh: '國語 · Guóyǔ',
    voz: 'zh-TW',
    texto: [
      'Em Taiwan escreve-se com caracteres tradicionais (學習 em vez de 学习) e usa-se o zhuyin (ㄅㄆㄇㄈ) em vez do pinyin nas escolas.',
      'Quase não há 儿化: diz-se 哪裡 nǎlǐ em vez de 哪儿. Os sons zh, ch, sh são mais suaves, perto de z, c, s, e o tom neutro aparece menos: 東西 dōngxī.',
      'Algumas palavras mudam de tom ou de palavra: 垃圾 é lèsè (lixo) em Taiwan e lājī no continente; 星期 é xīngqí em Taiwan e xīngqī em Pequim.',
    ],
  },
  {
    id: 'sul',
    nome: 'Mandarim do sul da China',
    zh: '南方口音',
    voz: 'zh-CN',
    texto: [
      'Em Xangai, Cantão ou Fujian, muita gente fala mandarim com o sotaque do dialeto local.',
      'O mais comum: zh, ch, sh passam a z, c, s (是 shì soa “sì”), troca-se o n pelo l (男 nán soa “lán”) e -ng pelo -n (生 shēng soa “sēn”).',
      'Perceber estas trocas ajuda muito a compreender pessoas reais fora dos manuais.',
    ],
  },
  {
    id: 'cantones',
    nome: 'Cantonês · Hong Kong e Macau',
    zh: '粤语 · Yuèyǔ',
    voz: 'zh-HK',
    texto: [
      'O cantonês não é um sotaque: é outra língua chinesa, falada em Hong Kong, Macau e na província de Cantão. Escreve-se com os mesmos caracteres (tradicionais), mas lê-se de forma muito diferente e tem seis tons.',
      'Em Macau, a língua oficial ao lado do português é o chinês, e o que se fala na rua é o cantonês. Muitas palavras portuguesas passaram para o cantonês de Macau.',
      'Olá é 你好 (néih hóu) e obrigado diz-se 多谢 (dō jeh) por um presente ou 唔该 (m̀h gōi) por um favor.',
    ],
  },
];

// A mesma palavra em cada variante: [significado, Pequim, Taiwan]
export const DIFERENCAS = [
  ['lixo', ['垃圾', 'lājī'], ['垃圾', 'lèsè']],
  ['onde', ['哪儿', 'nǎr'], ['哪裡', 'nǎlǐ']],
  ['semana', ['星期', 'xīngqī'], ['星期', 'xīngqí']],
  ['empresa', ['企业', 'qǐyè'], ['企業', 'qìyè']],
  ['coisa', ['东西', 'dōngxi'], ['東西', 'dōngxī']],
  ['software', ['软件', 'ruǎnjiàn'], ['軟體', 'ruǎntǐ']],
  ['batata', ['土豆', 'tǔdòu'], ['馬鈴薯', 'mǎlíngshǔ']],
  ['táxi', ['出租车', 'chūzūchē'], ['計程車', 'jìchéngchē']],
  ['estudar', ['学习', 'xuéxí'], ['學習', 'xuéxí']],
];

// Frases para ouvir nas três vozes
export const OUVIR_TRES = [
  ['你好，很高兴认识你。', 'Olá, muito prazer.'],
  ['今天天气很好。', 'Hoje está um bom dia.'],
  ['我想喝一杯茶。', 'Quero beber uma chávena de chá.'],
  ['你住在哪里？', 'Onde moras?'],
];
