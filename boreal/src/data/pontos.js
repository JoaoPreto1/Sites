// O que há para descobrir. O mesmo texto serve o mundo em 3D e as páginas em HTML.
export const PONTOS = [
  {
    id: 'cabana', nome: 'A cabana', tipo: 'abrigo', titulo: 'A cabana', sub: 'Porque é que a neve no telhado aquece',
    texto: [
      'A neve acabada de cair é quase toda ar, preso entre os cristais. O ar parado conduz mal o calor, e por isso uma camada fofa em cima do telhado trava o frio em vez de o trazer.',
      'Se for pisada perde o ar e deixa de servir. Em sítios frios, houve quem encostasse neve às paredes das cabanas e dos celeiros para passar melhor o inverno.',
    ],
    factos: [['Ar na neve fofa', 'cerca de 80% ou mais'], ['O que isola', 'o ar parado']],
    acoes: [{ id: 'luzes', texto: 'Apagar as luzes' }],
    fontes: [['Universidade do Alasca', 'https://outreach.gi.alaska.edu/sites/default/files/lessons/UniteUs_910_ABlanketOfSnow_0.pdf'], ['Hobby Farms', 'https://www.hobbyfarms.com/is-snow-a-good-insulator/']],
  },
  {
    id: 'fogueira', nome: 'A fogueira', tipo: 'abrigo', titulo: 'A fogueira', sub: 'O amarelo da chama é fuligem a brilhar',
    texto: [
      'Quando a madeira não arde por completo, sobram grãos minúsculos de fuligem. O gás quente leva-os para cima, tão quentes que brilham, e é essa a luz amarela que se vê.',
      'Junto à base entra mais oxigénio, a madeira arde melhor e a chama pode ficar azulada.',
    ],
    factos: [['Amarelo', 'fuligem muito quente'], ['Azul', 'queima mais completa']],
    acoes: [{ id: 'lenha', texto: 'Pôr mais lenha' }],
    fontes: [['West Texas A&M University', 'https://wtamu.edu/~cbaird/sq/2013/06/21/how-does-plasma-make-a-campfire-flame-orange/'], ['Wikipédia, Luminous flame', 'https://en.wikipedia.org/wiki/Luminous_flame']],
  },
  {
    id: 'aurora', nome: 'De onde vem a aurora', pino: 'A aurora', tipo: 'céu', titulo: 'De onde vem a aurora', sub: 'O vento do Sol a bater no ar',
    texto: [
      'O Sol lança partículas para o espaço. O campo magnético da Terra guia-as até perto dos polos, onde chocam com o ar lá em cima.',
      'Cada gás brilha à sua maneira: o oxigénio dá o verde, entre os 100 e os 200 km de altura, e o azoto dá azuis, rosas e roxos.',
    ],
    factos: [['Verde', 'oxigénio'], ['Azul e roxo', 'azoto'], ['Altura do verde', '100 a 200 km']],
    acoes: [{ id: 'espreitar', texto: 'Espreitar pelo telescópio' }],
    fontes: [['NASA, Auroras', 'https://science.nasa.gov/sun/auroras']],
  },
  {
    id: 'pegadas', nome: 'Pegadas na neve', pino: 'Pegadas', tipo: 'animais', titulo: 'Pegadas na neve', sub: 'Uma raposa passou por aqui',
    texto: [
      'As pegadas seguem quase em linha reta, como as da raposa. No inverno, a raposa-vermelha ganha pelo grosso nas patas e as marcas ficam esborratadas.',
      'As de uma lebre seriam diferentes: as patas de trás, mais compridas, caem lado a lado à frente das patas da frente.',
    ],
    factos: [['Raposa', 'marcas em linha'], ['Lebre', 'grupos de quatro marcas']],
    acoes: [{ id: 'rasto', texto: 'Seguir o rasto' }],
    fontes: [['Woodland Trust', 'https://woodlandtrust.org.uk/blog/2022/01/animal-tracks-snow-print-identification/'], ['Friends of the Mississippi River', 'https://fmr.org/node/3267']],
  },
  {
    id: 'lago', nome: 'O lago gelado', pino: 'O lago', tipo: 'gelo', titulo: 'O lago gelado', sub: 'O gelo canta quando se lhe bate',
    texto: [
      'Um toque no gelo solta sons agudos e graves ao mesmo tempo. No ar chegariam juntos, mas no gelo os agudos viajam mais depressa.',
      'Ao longe ouve-se primeiro o agudo e depois o grave: um assobio que cai, parecido com um tiro laser de um filme. Liga o som e bate no gelo.',
    ],
    factos: [['Chega primeiro', 'o som agudo'], ['Nome disto', 'dispersão acústica']],
    acoes: [{ id: 'bater', texto: 'Bater no gelo' }],
    fontes: [['NPR', 'https://www.npr.org/2016/12/21/506305383/why-does-a-frozen-lake-sound-like-a-star-wars-blaster'], ['Discover Magazine', 'https://www.discovermagazine.com/planet-earth/singing-ice-is-just-the-tip-of-the-iceberg']],
  },
  {
    id: 'floresta', nome: 'A floresta', tipo: 'plantas', titulo: 'A floresta', sub: 'Árvores com forma de telhado',
    texto: [
      'As árvores daqui são estreitas em cima e largas em baixo. A neve escorrega por elas como por um telhado inclinado e os ramos não partem com o peso.',
      'A esta floresta do norte chama-se taiga. É o maior bioma terrestre do planeta e dá a volta ao mundo, da Escandinávia à Sibéria e ao Canadá.',
    ],
    factos: [['Nome', 'taiga ou floresta boreal'], ['Área', 'cerca de 17 milhões de km²']],
    acoes: [{ id: 'sacudir', texto: 'Sacudir a neve' }],
    fontes: [['Wikipédia, Taiga', 'https://en.wikipedia.org/wiki/Taiga'], ['Arizona State University', 'https://askabiologist.asu.edu/explore/taiga']],
  },
  {
    id: 'noite', nome: 'A noite polar', tipo: 'céu', titulo: 'A noite polar', sub: 'Semanas sem o Sol nascer',
    texto: [
      'No inverno, o norte da Terra está inclinado para longe do Sol. Acima do Círculo Polar Ártico há dias em que ele nunca chega a nascer.',
      'Em Tromsø, na Noruega, dura do fim de novembro a meio de janeiro. Em Longyearbyen, mais a norte, vai do fim de outubro a meio de fevereiro. Enquanto isso, as estrelas dão voltas à volta de um ponto quase parado: a Estrela Polar.',
    ],
    factos: [['Tromsø', 'cerca de 7 semanas'], ['Longyearbyen', 'cerca de 16 semanas']],
    acoes: [{ id: 'acelerar', texto: 'Acelerar a noite' }],
    fontes: [['Visit Svalbard', 'https://en.visitsvalbard.com/inspiration/various/the-polar-night-in-svalbard'], ['Yr, instituto norueguês de meteorologia', 'https://hjelp.yr.no/hc/en-us/articles/360008027114-Polar-nights-and-midnight-sun']],
  },
  {
    id: 'lanternas', nome: 'Lanternas do lago', tipo: 'mensagens', titulo: 'Lanternas do lago', sub: 'Uma luz por cada mensagem',
    texto: ['Cada lanterna acesa na margem foi deixada por alguém. Escreve uma frase e acende a tua.', 'As mensagens novas só aparecem aos outros depois de lidas por quem guarda o lago.'],
    factos: [], acoes: [], fontes: [],
  },
];
