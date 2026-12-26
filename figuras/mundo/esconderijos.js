import { PECAS } from './historia.js';

// Sítios onde se pode procurar. O que lá está muda em cada jogo novo. A charada é a única pista.
export const ESCONDERIJOS = {
  bibEstante: { sala: 'biblioteca', pos: [10.08, 1.2, -3.75], acao: 'Procurar atrás dos livros', charada: 'Encostado ao nascente, atrás do que ninguém lê.' },
  bibMeio: { sala: 'biblioteca', pos: [7.72, 1.1, -5.7], acao: 'Procurar entre os livros', charada: 'No móvel que corta uma sala ao meio.' },
  bibMesa: { sala: 'biblioteca', pos: [5.7, 0.68, -5.52], acao: 'Abrir a gaveta', charada: 'Na gaveta de quem fazia as contas.' },
  corCaixote: { sala: 'corredor', pos: [7.32, 0.5, -15.4], acao: 'Procurar no caixote', charada: 'Num caixote, no caminho mais estreito da casa.' },
  corAvental: { sala: 'corredor', pos: [7.2, 1.2, -12.4], acao: 'Revistar os aventais', charada: 'No bolso de quem servia à mesa.' },
  musBanco: { sala: 'musica', pos: [5.2, 0.45, -25.1], acao: 'Levantar o tampo do banco', charada: 'Debaixo de quem toca.' },
  musLencol: { sala: 'musica', pos: [4.6, 0.6, -26.6], acao: 'Levantar o lençol', charada: 'Debaixo de um lençol que não anda, ao pé da música.' },
  janAparador: { sala: 'jantar', pos: [12.4, 0.75, -11.4], acao: 'Abrir o aparador', charada: 'Onde se guarda a loiça das visitas.' },
  janLareira: { sala: 'jantar', pos: [18.5, 0.3, -8.1], acao: 'Remexer as cinzas', charada: 'Onde o lume morreu.' },
  janLencol: { sala: 'jantar', pos: [17.5, 0.6, -10.6], acao: 'Levantar o lençol', charada: 'O convidado que nunca se destapou.' },
  estCanteiro: { sala: 'estufa', pos: [27.2, 0.5, -11.45], acao: 'Remexer a terra', charada: 'Enterrado, mas não é uma campa.' },
  estBanca: { sala: 'estufa', pos: [21.4, 0.7, -2.95], acao: 'Abrir a gaveta', charada: 'Entre tesouras que já não cortam rosas.' },
  estEstatua: { sala: 'estufa', pos: [20.45, 0.25, -10.45], acao: 'Procurar aos pés da estátua', charada: 'Aos pés de quem perdeu a cabeça.' },
  estVaso: { sala: 'estufa', pos: [28.2, 0.6, -3], acao: 'Meter a mão no vaso', charada: 'Num vaso onde já nada cresce, no canto do sol da manhã.' },
  rouArmario: { sala: 'rouparia', pos: [28.35, 1.1, -20.8], acao: 'Abrir o armário', charada: 'Fechado à chave por fora, e a chave ficou na porta.' },
  rouCesto: { sala: 'rouparia', pos: [20.1, 0.45, -21.2], acao: 'Procurar no cesto', charada: 'No fundo da roupa por lavar.' },
  rouTabua: { sala: 'rouparia', pos: [20.2, 0.8, -15.8], acao: 'Procurar por baixo do ferro', charada: 'Debaixo do que alisava os vincos.' },
  rouArca: { sala: 'rouparia', pos: [28.2, 0.5, -13.3], acao: 'Abrir a arca', charada: 'No enxoval de uma noiva que não casou.' },
  quaCama: { sala: 'quarto', pos: [12.3, 0.25, -19.6], acao: 'Espreitar debaixo da cama', charada: 'Onde as crianças têm medo de olhar à noite.' },
  quaBoneca: { sala: 'quarto', pos: [18.5, 1, -16.4], acao: 'Mexer nas bonecas', charada: 'Entre as que olham todas para o mesmo lado.' },
  quaCasa: { sala: 'quarto', pos: [11.9, 1.1, -15.62], acao: 'Abrir a casa de bonecas', charada: 'Numa casa dentro da casa.' },
  espCanto: { sala: 'espelhos', pos: [11.5, 0.05, -31.4], acao: 'Levantar a tábua solta', charada: 'Debaixo do chão, no canto onde os espelhos não chegam.' },
  espComoda: { sala: 'espelhos', pos: [11.6, 0.7, -26.6], acao: 'Abrir a cómoda', charada: 'No único móvel que se vê muitas vezes.' },
  espCaixilho: { sala: 'espelhos', pos: [16.8, 0.9, -30.45], acao: 'Procurar atrás do caixilho', charada: 'Atrás de ti, se te virasses para o último espelho.' },
  arqGavetas: { sala: 'arquivo', pos: [28.45, 0.9, -28.6], acao: 'Abrir o ficheiro', charada: 'Por ordem alfabética, entre nomes que já ninguém chama.' },
  arqMesa: { sala: 'arquivo', pos: [27.7, 0.7, -24.3], acao: 'Abrir a gaveta', charada: 'Na secretária de quem escrevia as mortes.' },
  arqBau: { sala: 'arquivo', pos: [20.4, 0.45, -23.3], acao: 'Abrir o baú', charada: 'Num baú com cartas que nunca foram enviadas.' },
  arqEstante: { sala: 'arquivo', pos: [24.52, 1.1, -30], acao: 'Procurar atrás das pastas', charada: 'Na fila do meio, onde a casa guarda os papéis.' },
  galVasoA: { sala: 'galeria', pos: [2.3, 0.7, -12], acao: 'Meter a mão no vaso', charada: 'Num vaso que a Lua vê.' },
  galVasoB: { sala: 'galeria', pos: [-2.3, 0.7, -24], acao: 'Meter a mão no vaso', charada: 'Num vaso à sombra das janelas.' },
};

const LIVRES = ['biblioteca', 'corredor', 'musica', 'jantar', 'estufa', 'rouparia'];
// Em que salas podem calhar os azulejos de cada painel, um grupo por azulejo
const GRUPOS = {
  2: [['biblioteca'], ['estufa'], ['rouparia'], ['jantar', 'musica'], LIVRES],
  5: [['quarto'], ['arquivo'], ['estufa', 'rouparia'], ['musica', 'corredor'], LIVRES],
  7: [['espelhos'], ['espelhos'], ['arquivo'], ['galeria'], ['quarto'], LIVRES],
};
const baralhar = (l, sorte) => { const r = [...l]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(sorte() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

// Devolve onde fica cada azulejo e o que há nos sítios que sobram: um coto de vela, um susto, ou nada
export const esconder = (sorte = Math.random) => {
  const onde = {}, usados = new Set(), porEscolher = [];
  for (const n of [2, 5, 7]) PECAS[n].forEach((p, i) => porEscolher.push({ id: p.id, salas: GRUPOS[n][i] }));
  // Primeiro os que só cabem numa sala
  porEscolher.sort((a, b) => a.salas.length - b.salas.length);
  for (const p of porEscolher) { const [k] = baralhar(Object.keys(ESCONDERIJOS).filter((e) => !usados.has(e) && p.salas.includes(ESCONDERIJOS[e].sala)), sorte); usados.add(k); onde[p.id] = k; }
  const resto = baralhar(Object.keys(ESCONDERIJOS).filter((e) => !usados.has(e)), sorte), surpresas = {};
  resto.forEach((k, i) => { if (i < 5) surpresas[k] = 'coto'; else if (i < 10) surpresas[k] = 'susto'; });
  return { onde, surpresas };
};
