// Gramática essencial, por ordem de aprendizagem. Exemplos: [chinês, pinyin, português]
export const GRAMATICA = [
  {
    id: 'ordem',
    titulo: 'A ordem das palavras',
    nivel: 'Primária',
    texto: 'Sujeito, verbo, complemento, como em português. Mas o tempo e o lugar vêm antes do verbo: “eu amanhã em Lisboa trabalho”.',
    exemplos: [
      ['我喝茶。', 'wǒ hē chá.', 'Eu bebo chá.'],
      ['我明天在里斯本工作。', 'wǒ míngtiān zài Lǐsīběn gōngzuò.', 'Amanhã trabalho em Lisboa.'],
    ],
  },
  {
    id: 'shi',
    titulo: '是: ser',
    nivel: 'Primária',
    texto: '是 liga dois nomes (“eu sou professor”). Não se usa com adjetivos: para isso usa-se 很.',
    exemplos: [
      ['她是医生。', 'tā shì yīshēng.', 'Ela é médica.'],
      ['这不是我的书。', 'zhè bú shì wǒ de shū.', 'Este não é o meu livro.'],
    ],
  },
  {
    id: 'hen',
    titulo: '很 com adjetivos',
    nivel: 'Primária',
    texto: 'Os adjetivos funcionam como verbos e não levam 是. Põe-se 很 antes, mesmo que não se queira dizer “muito”.',
    exemplos: [
      ['我很忙。', 'wǒ hěn máng.', 'Estou ocupado.'],
      ['中文很有意思。', 'Zhōngwén hěn yǒu yìsi.', 'O chinês é interessante.'],
    ],
  },
  {
    id: 'de',
    titulo: '的: de, posse',
    nivel: 'Primária',
    texto: '的 liga quem tem ao que é tido, ao contrário do português: “eu 的 livro” é “o meu livro”. Com família e pessoas próximas pode cair: 我妈妈.',
    exemplos: [
      ['我的书', 'wǒ de shū', 'o meu livro'],
      ['老师的车', 'lǎoshī de chē', 'o carro do professor'],
      ['红色的花', 'hóngsè de huā', 'a flor vermelha'],
    ],
  },
  {
    id: 'ma',
    titulo: 'Perguntas com 吗 e com “sim-não”',
    nivel: 'Primária',
    texto: 'Junta-se 吗 no fim, ou repete-se o verbo com 不 no meio: 你去不去？ (vais ou não vais?).',
    exemplos: [
      ['你是中国人吗？', 'nǐ shì Zhōngguó rén ma?', 'És chinês?'],
      ['你去不去？', 'nǐ qù bu qù?', 'Vais ou não?'],
    ],
  },
  {
    id: 'liangci',
    titulo: 'Palavras de medida',
    nivel: 'Primária',
    texto: 'Entre o número (ou 这, 那) e o nome vai sempre uma medida. 个 serve para quase tudo; as outras dependem da forma da coisa.',
    exemplos: [
      ['一个苹果', 'yí gè píngguǒ', 'uma maçã'],
      ['这本书', 'zhè běn shū', 'este livro'],
      ['三只猫', 'sān zhī māo', 'três gatos'],
    ],
  },
  {
    id: 'le',
    titulo: '了: já aconteceu, ou mudou',
    nivel: '2.º ciclo',
    texto: 'Depois do verbo, 了 diz que a ação ficou concluída. No fim da frase, diz que a situação mudou. Para negar o passado usa-se 没 e tira-se o 了.',
    exemplos: [
      ['我买了一本书。', 'wǒ mǎi le yì běn shū.', 'Comprei um livro.'],
      ['下雨了。', 'xià yǔ le.', 'Começou a chover.'],
      ['我没去。', 'wǒ méi qù.', 'Não fui.'],
    ],
  },
  {
    id: 'guo',
    titulo: '过: experiência',
    nivel: '2.º ciclo',
    texto: '过 depois do verbo diz que já se fez alguma vez na vida.',
    exemplos: [
      ['你吃过饺子吗？', 'nǐ chīguo jiǎozi ma?', 'Já alguma vez comeste jiaozi?'],
      ['我没去过北京。', 'wǒ méi qùguo Běijīng.', 'Nunca fui a Pequim.'],
    ],
  },
  {
    id: 'zai',
    titulo: '在: lugar e ação a decorrer',
    nivel: '2.º ciclo',
    texto: '在 + lugar diz onde; 在 + verbo diz que se está a fazer.',
    exemplos: [
      ['他在家。', 'tā zài jiā.', 'Ele está em casa.'],
      ['我在做饭。', 'wǒ zài zuò fàn.', 'Estou a fazer o jantar.'],
    ],
  },
  {
    id: 'neng',
    titulo: '会, 能 e 可以: saber, poder, ter licença',
    nivel: '2.º ciclo',
    texto: '会 é saber (aprendido), 能 é ser capaz ou ter condições, 可以 é ter licença.',
    exemplos: [
      ['我会游泳。', 'wǒ huì yóuyǒng.', 'Sei nadar.'],
      ['我今天不能来。', 'wǒ jīntiān bù néng lái.', 'Hoje não posso vir.'],
      ['我可以进来吗？', 'wǒ kěyǐ jìnlai ma?', 'Posso entrar?'],
    ],
  },
  {
    id: 'bi',
    titulo: 'Comparar com 比',
    nivel: '3.º ciclo',
    texto: 'A 比 B + adjetivo: A é mais … do que B. Não se usa 很 nesta frase.',
    exemplos: [
      ['我比我哥哥高。', 'wǒ bǐ wǒ gēge gāo.', 'Sou mais alto do que o meu irmão.'],
      ['今天比昨天冷。', 'jīntiān bǐ zuótiān lěng.', 'Hoje está mais frio do que ontem.'],
    ],
  },
  {
    id: 'jieguo',
    titulo: 'Complementos de resultado',
    nivel: '3.º ciclo',
    texto: 'Depois do verbo põe-se o resultado: 看 ver + 懂 perceber = perceber ao ler. Com 不 no meio diz que não se consegue: 听不懂.',
    exemplos: [
      ['我看懂了。', 'wǒ kàndǒng le.', 'Percebi (ao ler).'],
      ['我听不懂。', 'wǒ tīng bu dǒng.', 'Não percebo (ao ouvir).'],
      ['作业做完了。', 'zuòyè zuòwán le.', 'O trabalho de casa está feito.'],
    ],
  },
  {
    id: 'ba',
    titulo: 'A frase com 把',
    nivel: '3.º ciclo',
    texto: '把 põe o objeto antes do verbo para dizer o que se fez a essa coisa: “eu 把 a porta fechei”.',
    exemplos: [
      ['请把门关上。', 'qǐng bǎ mén guānshang.', 'Fecha a porta, por favor.'],
      ['我把作业做完了。', 'wǒ bǎ zuòyè zuòwán le.', 'Acabei o trabalho de casa.'],
    ],
  },
  {
    id: 'bei',
    titulo: 'A passiva com 被',
    nivel: 'Secundário',
    texto: '被 marca quem sofre a ação, muitas vezes algo desagradável.',
    exemplos: [
      ['我的手机被偷了。', 'wǒ de shǒujī bèi tōu le.', 'Roubaram-me o telemóvel.'],
    ],
  },
  {
    id: 'shide',
    titulo: '是……的: realçar quando, onde, como',
    nivel: 'Secundário',
    texto: 'Para uma ação já passada, 是 … 的 destaca o pormenor: quando, onde, com quem ou como.',
    exemplos: [
      ['你是什么时候来的？', 'nǐ shì shénme shíhou lái de?', 'Quando é que vieste?'],
      ['我是坐飞机来的。', 'wǒ shì zuò fēijī lái de.', 'Vim de avião.'],
    ],
  },
  {
    id: 'suiran',
    titulo: 'Ligar frases: 虽然……但是, 因为……所以',
    nivel: 'Secundário',
    texto: 'Em chinês usa-se o par completo: “embora … mas”, “porque … por isso”.',
    exemplos: [
      ['虽然很累，但是很开心。', 'suīrán hěn lèi, dànshì hěn kāixīn.', 'Embora cansado, estou contente.'],
      ['因为下雨，所以我没去。', 'yīnwèi xià yǔ, suǒyǐ wǒ méi qù.', 'Como chovia, não fui.'],
    ],
  },
];
