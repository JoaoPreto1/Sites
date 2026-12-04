// Os exercícios com que o gerador monta os planos. Os nomes e as dicas são nossos (português de Portugal);
// as imagens, os vídeos, os músculos e os passos vêm da wger.de (campo wger = id do exercício lá).
//
// padrao  pernas | anca | empurrar | puxar | core | cardio | mobilidade
// nivel   1 começar · 2 intermédio · 3 exigente
// esforco quanto puxa por quem está pouco ativo (1 a 3)
// carga   articulações que o exercício põe à prova (para as limitações)
// unidade reps ou s (segundos)
// material basta ter um deles; o tapete é sempre opcional (dá conforto, não é obrigatório)
// acessorio exercício de apoio: só entra como principal quando não há melhor

export const MATERIAL = {
  corpo: 'Só o corpo',
  tapete: 'Tapete',
  cadeira: 'Cadeira firme',
  degrau: 'Degrau ou escada',
  parede: 'Parede livre',
  mesa: 'Mesa robusta',
  mochila: 'Mochila com livros',
  garrafas: 'Garrafas de água',
  halteres: 'Halteres',
  kettlebell: 'Kettlebell',
  elastico: 'Elástico',
  barra: 'Barra de elevações',
};

// O que já existe em qualquer casa: o plano parte disto se a pessoa não marcar nada
export const MATERIAL_BASE = ['corpo', 'parede', 'cadeira'];

export const PADROES = {
  pernas: 'Pernas',
  anca: 'Anca e posterior',
  empurrar: 'Empurrar',
  puxar: 'Puxar',
  core: 'Core',
  cardio: 'Cardio',
  mobilidade: 'Mobilidade',
};

// Um cuidado por tipo de movimento, mostrado no treino. Resume as indicações de técnica mais comuns
// para treinar sem dor; não substitui um profissional.
export const CUIDADO = {
  pernas: 'Joelhos na direção das pontas dos pés e o pé todo no chão. Desce só até onde não há dor.',
  anca: 'Costas direitas: o movimento vem da anca. Se sentires a lombar, faz mais curto.',
  empurrar: 'Corpo direito, sem deixar a anca cair. Cotovelos a 45° do corpo, não abertos para os lados.',
  puxar: 'Ombros longe das orelhas. Puxa com as costas e desce devagar.',
  core: 'Respira sempre, não prendas o ar. Se a lombar descolar ou doer, faz a versão mais fácil.',
  cardio: 'Começa devagar e vai subindo. Deves conseguir dizer frases curtas.',
  mobilidade: 'Sem forçar nem dar balanço. Sentes esticar, nunca dor aguda.',
};

export const CATALOGO = [
  // Pernas
  { slug: 'agachamento-cadeira', nome: 'Sentar e levantar da cadeira', wger: 1312, padrao: 'pernas', material: ['cadeira'], nivel: 1, esforco: 1, carga: ['joelho'], unidade: 'reps', dica: 'Toca na cadeira com o rabo e volta a subir sem ajuda das mãos.' },
  { slug: 'agachamento', nome: 'Agachamento', wger: 1312, padrao: 'pernas', material: ['corpo'], nivel: 1, esforco: 2, carga: ['joelho'], unidade: 'reps', dica: 'Pés à largura dos ombros, peito alto, desce como quem se senta.' },
  { slug: 'agachamento-parede', nome: 'Cadeira na parede', wger: 718, padrao: 'pernas', material: ['parede'], nivel: 1, esforco: 2, carga: ['joelho'], unidade: 's', dica: 'Costas coladas à parede e joelhos por cima dos tornozelos. Desce só até onde não doer.' },
  { slug: 'agachamento-taca', nome: 'Agachamento com peso ao peito', wger: 203, padrao: 'pernas', material: ['halteres', 'kettlebell', 'mochila', 'garrafas'], nivel: 2, esforco: 2, carga: ['joelho'], unidade: 'reps', dica: 'Segura o peso junto ao peito. Os cotovelos passam por dentro dos joelhos.' },
  { slug: 'agachamento-sumo', nome: 'Agachamento sumo', wger: 632, padrao: 'pernas', material: ['corpo'], nivel: 1, esforco: 2, carga: ['joelho'], unidade: 'reps', dica: 'Pés bem abertos e pontas para fora. Os joelhos seguem a direção dos pés.' },
  { slug: 'afundo-atras', nome: 'Afundo para trás', wger: 999, padrao: 'pernas', material: ['corpo'], nivel: 2, esforco: 2, carga: ['joelho'], unidade: 'reps', dica: 'Dá um passo atrás e desce o joelho de trás quase até ao chão. É mais suave para o joelho do que o afundo à frente.' },
  { slug: 'afundo', nome: 'Afundo à frente', wger: 984, padrao: 'pernas', material: ['corpo'], nivel: 2, esforco: 2, carga: ['joelho'], unidade: 'reps', dica: 'Passo largo à frente, tronco direito. Empurra com o calcanhar para voltar.' },
  { slug: 'subida-degrau', nome: 'Subida ao degrau', wger: 981, padrao: 'pernas', material: ['degrau'], nivel: 1, esforco: 2, carga: ['joelho'], unidade: 'reps', dica: 'Sobe com o pé todo apoiado e desce devagar, sem te deixares cair.' },
  { slug: 'bulgaro', nome: 'Agachamento búlgaro', wger: 988, padrao: 'pernas', material: ['cadeira'], nivel: 3, esforco: 3, carga: ['joelho'], unidade: 'reps', dica: 'Pé de trás em cima da cadeira. Desce na vertical, com o peso na perna da frente.' },
  { slug: 'gemeos', acessorio: true, nome: 'Elevação dos calcanhares', wger: 1243, padrao: 'pernas', material: ['corpo', 'degrau'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'Sobe até às pontas dos pés, para um segundo lá em cima e desce devagar.' },
  { slug: 'passos-laterais', acessorio: true, nome: 'Passos laterais com elástico', wger: 2618, padrao: 'pernas', material: ['elastico'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'Elástico acima dos joelhos, meio agachado. Passos curtos sem juntar os pés.' },

  { slug: 'agachamento-pausa', nome: 'Agachamento com pausa', wger: 1312, padrao: 'pernas', material: ['corpo'], nivel: 2, esforco: 2, carga: ['joelho'], unidade: 'reps', dica: 'Desce, fica 2 segundos em baixo sem relaxar e sobe. A pausa tira o balanço e dá mais trabalho ao músculo.' },
  { slug: 'pistola-apoio', nome: 'Agachamento numa perna com apoio', wger: 456, padrao: 'pernas', material: ['corpo', 'parede'], nivel: 3, esforco: 3, carga: ['joelho'], unidade: 'reps', dica: 'Segura-te à ombreira de uma porta e desce numa perna só até onde controlas.' },
  { slug: 'gemeos-uma-perna', acessorio: true, nome: 'Elevação dos calcanhares numa perna', wger: 702, padrao: 'pernas', material: ['corpo', 'degrau'], nivel: 2, esforco: 1, carga: [], unidade: 'reps', dica: 'Uma mão na parede para o equilíbrio. Sobe devagar e desce ainda mais devagar.' },

  // Anca e posterior
  { slug: 'ponte-gluteos', posicao: 'costas', nome: 'Ponte de glúteos', wger: 265, padrao: 'anca', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'Deitado, pés perto do rabo. Sobe a anca a apertar os glúteos e não arqueies as costas.' },
  { slug: 'ponte-uma-perna', posicao: 'costas', nome: 'Ponte numa perna', wger: 1740, padrao: 'anca', material: ['corpo'], nivel: 2, esforco: 2, carga: [], unidade: 'reps', dica: 'Uma perna esticada no ar e a anca sempre nivelada.' },
  { slug: 'elevacao-pelvica', nome: 'Elevação pélvica com peso', wger: 1642, padrao: 'anca', material: ['halteres', 'mochila', 'kettlebell'], nivel: 2, esforco: 2, carga: [], unidade: 'reps', dica: 'Costas apoiadas no sofá e o peso na anca. Sobe até o corpo ficar uma mesa.' },
  { slug: 'peso-morto-romeno', nome: 'Peso morto romeno', wger: 1652, padrao: 'anca', material: ['halteres', 'kettlebell', 'mochila'], nivel: 2, esforco: 2, carga: ['costas'], unidade: 'reps', dica: 'Empurra a anca para trás com as costas direitas. O peso desce rente às pernas.' },
  { slug: 'peso-morto-uma-perna', nome: 'Peso morto numa perna', wger: 1736, padrao: 'anca', material: ['corpo', 'halteres', 'garrafas'], nivel: 2, esforco: 2, carga: [], unidade: 'reps', dica: 'Inclina o tronco e leva a perna de trás para cima, como uma balança.' },
  { slug: 'kettlebell-swing', nome: 'Balanço com kettlebell', wger: 960, padrao: 'anca', material: ['kettlebell'], nivel: 3, esforco: 3, carga: ['costas'], unidade: 'reps', dica: 'A força vem da anca, não dos braços. Os braços só acompanham.' },
  { slug: 'coice-elastico', nome: 'Coice com elástico', wger: 1613, padrao: 'anca', material: ['elastico'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'De quatro apoios, empurra o pé para trás e para cima sem rodar a anca.' },
  { slug: 'superman', posicao: 'barriga', nome: 'Super-homem', wger: 636, padrao: 'anca', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'De barriga para baixo, levanta braços e pernas um palmo e segura dois segundos.' },

  { slug: 'bom-dia', nome: 'Inclinação da anca (bom-dia)', wger: 1392, padrao: 'anca', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'Mãos atrás da cabeça, joelhos levemente dobrados. Leva a anca atrás e inclina o tronco com as costas direitas.' },
  { slug: 'elevacao-pelvica-uma-perna', nome: 'Elevação pélvica numa perna', wger: 1913, padrao: 'anca', material: ['corpo', 'cadeira'], nivel: 2, esforco: 2, carga: [], unidade: 'reps', dica: 'Costas apoiadas na beira do sofá. Sobe numa perna até o tronco ficar direito, sem arquear.' },
  { slug: 'prancha-invertida', nome: 'Prancha invertida', wger: 500, padrao: 'anca', material: ['corpo'], nivel: 2, esforco: 2, carga: ['ombro', 'punho'], unidade: 's', dica: 'Sentado, mãos atrás e dedos para os pés. Sobe a anca até o corpo ficar uma rampa direita.' },
  { slug: 'abducao-elastico', acessorio: true, nome: 'Abertura da anca com elástico', wger: 1915, padrao: 'anca', material: ['elastico'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'De quatro apoios, elástico acima dos joelhos. Abre a perna para o lado sem rodar o tronco.' },

  // Empurrar
  { slug: 'flexoes-parede', nome: 'Flexões na parede', wger: 713, padrao: 'empurrar', material: ['parede'], nivel: 1, esforco: 1, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Mãos na parede à altura do peito. Quanto mais longe os pés, mais difícil.' },
  { slug: 'flexoes-inclinadas', nome: 'Flexões no sofá ou na mesa', wger: 1218, padrao: 'empurrar', material: ['cadeira', 'mesa', 'corpo'], nivel: 1, esforco: 2, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Mãos no sofá, no banco ou numa mesa firme, e o corpo direito como uma tábua.' },
  { slug: 'flexoes-joelhos', nome: 'Flexões de joelhos', wger: 1218, padrao: 'empurrar', material: ['corpo'], nivel: 1, esforco: 2, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Joelhos no tapete e o corpo em linha dos joelhos à cabeça.' },
  { slug: 'flexoes', nome: 'Flexões', wger: 1551, padrao: 'empurrar', material: ['corpo'], nivel: 2, esforco: 3, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Mãos um pouco mais abertas do que os ombros. Desce até o peito quase tocar no chão.' },
  { slug: 'flexoes-fechadas', nome: 'Flexões de mãos juntas', wger: 1086, padrao: 'empurrar', material: ['corpo'], nivel: 3, esforco: 3, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Mãos por baixo dos ombros e cotovelos rentes ao corpo.' },
  { slug: 'fundos-cadeira', nome: 'Fundos na cadeira', wger: 1774, padrao: 'empurrar', material: ['cadeira'], nivel: 2, esforco: 2, carga: ['ombro'], unidade: 'reps', dica: 'Mãos na beira da cadeira. Dobra os cotovelos para trás, nunca para os lados.' },
  { slug: 'supino-chao', posicao: 'costas', nome: 'Supino deitado no chão', wger: 1084, padrao: 'empurrar', material: ['halteres', 'garrafas', 'kettlebell'], nivel: 1, esforco: 2, carga: ['ombro'], unidade: 'reps', dica: 'Deitado, cotovelos a 45°. O chão não deixa descer demais, o que protege o ombro.' },
  { slug: 'press-ombros', nome: 'Press de ombros', wger: 567, padrao: 'empurrar', material: ['halteres', 'garrafas', 'kettlebell'], nivel: 2, esforco: 2, carga: ['ombro'], unidade: 'reps', dica: 'Empurra o peso por cima da cabeça sem arquear as costas.' },
  { slug: 'elevacoes-laterais', nome: 'Elevações laterais', wger: 348, padrao: 'empurrar', material: ['halteres', 'garrafas', 'elastico'], nivel: 1, esforco: 1, carga: ['ombro'], unidade: 'reps', dica: 'Braços quase esticados, sobe só até à altura dos ombros.' },
  { slug: 'flexoes-pike', nome: 'Flexões em V invertido', wger: 454, padrao: 'empurrar', material: ['corpo'], nivel: 3, esforco: 3, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Anca bem alta. Leva a cabeça entre as mãos, em direção ao chão.' },

  { slug: 'flexoes-lentas', nome: 'Flexões lentas (3 s a descer)', wger: 1551, padrao: 'empurrar', material: ['corpo'], nivel: 2, esforco: 2, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Desce a contar três segundos e sobe normal. Se não aguentares, faz de joelhos.' },
  { slug: 'flexoes-pausa', nome: 'Flexões com pausa em baixo', wger: 1551, padrao: 'empurrar', material: ['corpo'], nivel: 2, esforco: 3, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Pára um segundo com o peito a um palmo do chão, sem pousar, e sobe.' },
  { slug: 'flexoes-largas', nome: 'Flexões de mãos abertas', wger: 1964, padrao: 'empurrar', material: ['corpo'], nivel: 2, esforco: 2, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Mãos um palmo para fora dos ombros. Desce só até os cotovelos ficarem à altura do tronco.' },
  { slug: 'flexoes-declinadas', nome: 'Flexões com os pés na cadeira', wger: 1551, padrao: 'empurrar', material: ['cadeira'], nivel: 3, esforco: 3, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Pés em cima de uma cadeira encostada à parede. Mais peso nos braços e nos ombros.' },
  { slug: 'flexoes-rotacao', nome: 'Flexões com rotação', wger: 985, padrao: 'empurrar', material: ['corpo'], nivel: 3, esforco: 3, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'No fim de cada flexão roda o corpo e leva um braço ao teto. Alterna os lados.' },
  { slug: 'flexoes-lado', nome: 'Flexões de lado a lado', wger: 583, padrao: 'empurrar', material: ['corpo'], nivel: 3, esforco: 3, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Desce para o lado de uma mão, sobe ao centro e desce para o outro lado. Quase uma flexão a um braço.' },
  { slug: 'fundos-chao', nome: 'Fundos no chão', wger: 1000, padrao: 'empurrar', material: ['corpo'], nivel: 1, esforco: 1, carga: ['ombro'], unidade: 'reps', dica: 'Sentado, mãos atrás do rabo e dedos para a frente. Dobra os cotovelos para trás e volta a esticar.' },
  { slug: 'fundos-duas-cadeiras', nome: 'Fundos entre duas cadeiras', wger: 197, padrao: 'empurrar', material: ['cadeira'], nivel: 3, esforco: 3, carga: ['ombro'], unidade: 'reps', dica: 'Duas cadeiras firmes encostadas à parede. Desce só até os ombros ficarem à altura dos cotovelos.' },

  // Puxar
  { slug: 'remada-mochila', nome: 'Remada com mochila', wger: 2773, padrao: 'puxar', material: ['mochila'], nivel: 1, esforco: 2, carga: ['costas'], unidade: 'reps', dica: 'Uma mão apoiada na cadeira e as costas direitas. Puxa a mochila até à anca.' },
  { slug: 'remada-halter', nome: 'Remada com halter', wger: 81, padrao: 'puxar', material: ['halteres', 'kettlebell', 'garrafas'], nivel: 1, esforco: 2, carga: ['costas'], unidade: 'reps', dica: 'Puxa com o cotovelo, não com a mão, e aperta a omoplata no fim.' },
  { slug: 'remada-invertida', posicao: 'costas', nome: 'Remada debaixo da mesa', wger: 1198, padrao: 'puxar', material: ['mesa'], nivel: 2, esforco: 2, carga: [], unidade: 'reps', dica: 'Só numa mesa que aguente o teu peso. Deitado por baixo, puxa o peito até ao tampo.' },
  { slug: 'remada-elastico', nome: 'Remada com elástico', wger: 1732, padrao: 'puxar', material: ['elastico'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'Prende o elástico numa porta fechada e puxa até ao rosto, com os cotovelos altos.' },
  { slug: 'elevacoes', nome: 'Elevações na barra', wger: 475, padrao: 'puxar', material: ['barra'], nivel: 3, esforco: 3, carga: ['ombro'], unidade: 'reps', dica: 'Começa pendurado com os braços esticados e sobe até o queixo passar a barra.' },
  { slug: 'elevacoes-negativas', nome: 'Descidas lentas na barra', wger: 152, padrao: 'puxar', material: ['barra'], nivel: 2, esforco: 2, carga: ['ombro'], unidade: 'reps', dica: 'Sobe com a ajuda de uma cadeira e desce devagar, em 4 segundos.' },
  { slug: 'rosca', nome: 'Rosca de bíceps', wger: 92, padrao: 'puxar', material: ['halteres', 'garrafas', 'elastico', 'mochila'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'Cotovelos colados ao corpo. Sobe e desce sem balançar.' },

  { slug: 'anjos-invertidos', posicao: 'barriga', nome: 'Anjos de barriga para baixo', wger: 1215, padrao: 'puxar', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'Deitado de barriga para baixo, braços um palmo acima do chão. Leva-os das ancas até acima da cabeça, como um anjo na neve.' },
  { slug: 'superman-borboleta', posicao: 'barriga', nome: 'Super-homem com braços em W', wger: 1908, padrao: 'puxar', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'De barriga para baixo, levanta o peito e puxa os cotovelos para trás, a apertar as omoplatas.' },
  { slug: 'remada-rosto-halter', nome: 'Remada ao rosto com halteres', wger: 1639, padrao: 'puxar', material: ['halteres', 'garrafas'], nivel: 2, esforco: 2, carga: ['costas'], unidade: 'reps', dica: 'Tronco inclinado e costas direitas. Puxa os pesos para o rosto com os cotovelos bem altos.' },
  { slug: 'isometria-barra', nome: 'Segurar em cima na barra', wger: 1537, padrao: 'puxar', material: ['barra'], nivel: 2, esforco: 2, carga: ['ombro'], unidade: 's', dica: 'Sobe com a ajuda de uma cadeira e fica com o queixo acima da barra o tempo que aguentares.' },

  // Core
  { slug: 'prancha', nome: 'Prancha', wger: 458, padrao: 'core', material: ['corpo'], nivel: 1, esforco: 2, carga: ['ombro'], unidade: 's', dica: 'Antebraços no chão e o corpo direito. Aperta a barriga e respira devagar.' },
  { slug: 'prancha-lateral', nome: 'Prancha lateral', wger: 580, padrao: 'core', material: ['corpo'], nivel: 2, esforco: 2, carga: ['ombro'], unidade: 's', dica: 'Apoiado num antebraço, anca alta. Se custar muito, apoia o joelho de baixo.' },
  { slug: 'toques-ombro', nome: 'Prancha com toques no ombro', wger: 1091, padrao: 'core', material: ['corpo'], nivel: 2, esforco: 2, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Prancha de braços esticados. Toca no ombro oposto sem a anca rodar.' },
  { slug: 'bird-dog', nome: 'Braço e perna opostos', wger: 1572, padrao: 'core', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'De quatro apoios, estica um braço e a perna oposta. Devagar, sem rodar o tronco.' },
  { slug: 'dead-bug', posicao: 'costas', nome: 'Inseto morto', wger: 178, padrao: 'core', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'De costas no chão, desce o braço e a perna opostos com a lombar sempre colada ao chão.' },
  { slug: 'elevacao-pernas', posicao: 'costas', nome: 'Elevação de pernas deitado', wger: 377, padrao: 'core', material: ['corpo'], nivel: 2, esforco: 2, carga: ['costas'], unidade: 'reps', dica: 'Mãos por baixo do rabo. Desce as pernas só até onde a lombar não descola do chão.' },
  { slug: 'abdominal', posicao: 'costas', nome: 'Abdominal curto', wger: 167, padrao: 'core', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'Levanta só os ombros do chão. Olha para o teto, não para os joelhos.' },

  { slug: 'prancha-alta', nome: 'Prancha de braços esticados', wger: 1001, padrao: 'core', material: ['corpo'], nivel: 1, esforco: 2, carga: ['ombro', 'punho'], unidade: 's', dica: 'Mãos por baixo dos ombros, corpo direito. Empurra o chão para longe.' },
  { slug: 'bicicleta', posicao: 'costas', nome: 'Abdominal bicicleta', wger: 1412, padrao: 'core', material: ['corpo'], nivel: 2, esforco: 2, carga: [], unidade: 'reps', dica: 'Leva o cotovelo ao joelho oposto, devagar. Não puxes a cabeça com as mãos.' },
  { slug: 'abdominal-invertido', posicao: 'costas', nome: 'Abdominal invertido', wger: 1772, padrao: 'core', material: ['corpo'], nivel: 2, esforco: 2, carga: ['costas'], unidade: 'reps', dica: 'Deitado, joelhos dobrados. Enrola a anca e leva os joelhos ao peito sem balanço.' },
  { slug: 'rotacoes-russas', nome: 'Rotações sentado', wger: 1193, padrao: 'core', material: ['corpo', 'garrafas', 'halteres'], nivel: 2, esforco: 2, carga: ['costas'], unidade: 'reps', dica: 'Sentado e inclinado para trás, costas direitas. Roda o tronco de um lado para o outro.' },
  { slug: 'barco', posicao: 'costas', nome: 'Barco (corpo em canoa)', wger: 297, padrao: 'core', material: ['corpo'], nivel: 3, esforco: 3, carga: ['costas'], unidade: 's', dica: 'Deitado, levanta ombros e pernas com a lombar colada ao chão. Se descolar, dobra os joelhos.' },
  { slug: 'prancha-lateral-dinamica', nome: 'Prancha lateral com descidas', wger: 1288, padrao: 'core', material: ['corpo'], nivel: 3, esforco: 3, carga: ['ombro'], unidade: 'reps', dica: 'Em prancha lateral, desce a anca até quase tocar no chão e volta a subir.' },
  { slug: 'urso', nome: 'Prancha do urso', wger: 57, padrao: 'core', material: ['corpo'], nivel: 2, esforco: 2, carga: ['punho', 'ombro'], unidade: 's', dica: 'De quatro apoios, levanta os joelhos dois dedos do chão e segura com as costas planas.' },

  // Cardio
  { slug: 'marcha', nome: 'Marcha no lugar', wger: 1584, padrao: 'cardio', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Joelhos à altura da anca e braços a acompanhar. Sem saltos.', impacto: false },
  { slug: 'polichinelos', nome: 'Polichinelos', wger: 320, padrao: 'cardio', material: ['corpo'], nivel: 1, esforco: 2, carga: ['joelho'], unidade: 's', dica: 'Abre pernas e braços ao mesmo tempo. Aterra suave, na ponta dos pés.', impacto: true },
  { slug: 'joelhos-altos', nome: 'Joelhos altos', wger: 983, padrao: 'cardio', material: ['corpo'], nivel: 2, esforco: 2, carga: ['joelho'], unidade: 's', dica: 'Corrida no lugar a levar os joelhos à altura da anca.', impacto: true },
  { slug: 'escaladores', nome: 'Escaladores', wger: 996, padrao: 'cardio', material: ['corpo'], nivel: 2, esforco: 3, carga: ['punho', 'ombro'], unidade: 's', dica: 'Em prancha alta, leva os joelhos ao peito à vez, depressa.', impacto: false },
  { slug: 'agachamento-salto', nome: 'Agachamento com salto', wger: 614, padrao: 'cardio', material: ['corpo'], nivel: 3, esforco: 3, carga: ['joelho'], unidade: 'reps', dica: 'Agacha e salta. Aterra com os joelhos dobrados, sem barulho.', impacto: true },
  { slug: 'burpees', nome: 'Burpees', wger: 132, padrao: 'cardio', material: ['corpo'], nivel: 3, esforco: 3, carga: ['punho', 'joelho'], unidade: 'reps', dica: 'Agacha, mãos no chão, pés atrás, volta e salta. Sem pressa no início.', impacto: true },
  { slug: 'circulos-bracos', dinamico: true, acessorio: true, nome: 'Círculos com os braços', wger: 994, padrao: 'cardio', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Braços abertos, círculos pequenos que vão crescendo.', impacto: false },

  { slug: 'polichinelo-sem-salto', nome: 'Polichinelo sem salto', wger: 1962, padrao: 'cardio', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Um pé de cada vez para o lado enquanto os braços sobem. O mesmo ritmo, sem barulho.', impacto: false },
  { slug: 'marcha-joelhos-altos', nome: 'Marcha com joelhos altos', wger: 1965, padrao: 'cardio', material: ['corpo'], nivel: 1, esforco: 2, carga: [], unidade: 's', dica: 'Marcha rápida a levar cada joelho à altura da anca, com os braços a puxar.', impacto: false },
  { slug: 'burpee-passo', nome: 'Burpee sem salto', wger: 616, padrao: 'cardio', material: ['corpo'], nivel: 2, esforco: 2, carga: ['punho'], unidade: 'reps', dica: 'Mãos no chão, um pé atrás de cada vez até à prancha, volta da mesma maneira e levanta-te.', impacto: false },
  { slug: 'burpee-sem-flexao', nome: 'Burpee sem flexão', wger: 998, padrao: 'cardio', material: ['corpo'], nivel: 2, esforco: 3, carga: ['punho', 'joelho'], unidade: 'reps', dica: 'Agacha, salta para a prancha, volta e levanta-te com um pequeno salto.', impacto: true },

  // Mobilidade
  { slug: 'gato-vaca', dinamico: true, nome: 'Gato e vaca', wger: 1244, padrao: 'mobilidade', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'De quatro apoios, arredonda as costas e depois abre o peito, ao ritmo da respiração.' },
  { slug: 'flexores-anca', nome: 'Alongamento da anca', wger: 1867, padrao: 'mobilidade', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Um joelho no tapete e o outro pé à frente. Empurra a anca para a frente devagar.' },
  { slug: 'alongar-quadriceps', nome: 'Alongamento da coxa', wger: 2687, padrao: 'mobilidade', material: ['corpo', 'parede'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Em pé, apoiado na parede, puxa o pé para o rabo.' },
  { slug: 'figura-quatro', posicao: 'costas', nome: 'Alongamento em quatro', wger: 1869, padrao: 'mobilidade', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Deitado, cruza um tornozelo sobre o joelho oposto e puxa a perna de baixo.' },
  { slug: 'postura-crianca', nome: 'Postura da criança', wger: 1002, padrao: 'mobilidade', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Senta-te nos calcanhares e estica os braços à frente, no chão. Respira para as costas.' },
  { slug: 'alongar-gemeos', nome: 'Alongamento dos gémeos', wger: 1876, padrao: 'mobilidade', material: ['parede', 'corpo'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Mãos na parede, uma perna atrás esticada com o calcanhar no chão.' },
  { slug: 'rotacao-toracica', dinamico: true, nome: 'Rotação do tronco de quatro', wger: 1028, padrao: 'mobilidade', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'De quatro apoios, mão atrás da cabeça. Roda o cotovelo para o teto a seguir com os olhos.' },
  { slug: 'balanco-pernas', dinamico: true, nome: 'Balanço de pernas', wger: 1670, padrao: 'mobilidade', material: ['corpo', 'parede'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'Apoiado na parede, balança uma perna para a frente e para trás, cada vez um pouco mais alto.' },
  { slug: 'rotacao-ombros', dinamico: true, nome: 'Rotação dos ombros', wger: 1005, padrao: 'mobilidade', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Ombros para cima, para trás e para baixo, em círculos largos e devagar.' },
  { slug: 'bracos-parede', dinamico: true, nome: 'Braços a deslizar na parede', wger: 716, padrao: 'mobilidade', material: ['parede'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'Costas e braços encostados à parede. Sobe os braços sem os descolar e sem arquear a lombar.' },
  { slug: 'quadril-90-90', dinamico: true, nome: 'Rodar as ancas sentado (90/90)', wger: 2613, padrao: 'mobilidade', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'Sentado com as duas pernas dobradas a 90°, roda os joelhos para um lado e para o outro.' },
  { slug: 'alongar-peito', nome: 'Alongamento do peito na porta', wger: 1713, padrao: 'mobilidade', material: ['parede'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Antebraço na ombreira da porta e dá um passo à frente até sentires o peito a esticar.' },
  { slug: 'alongar-isquios', nome: 'Alongamento da parte de trás da coxa', wger: 1393, padrao: 'mobilidade', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Calcanhar num degrau baixo e perna esticada. Inclina-te a partir da anca, com as costas direitas.' },
  { slug: 'pombo', nome: 'Postura do pombo', wger: 1872, padrao: 'mobilidade', material: ['corpo'], nivel: 2, esforco: 1, carga: ['joelho'], unidade: 's', dica: 'Uma perna dobrada à frente e a outra esticada atrás. Se o joelho da frente queixar, usa o alongamento em quatro.' },
  { slug: 'equilibrio', equilibrio: true, nome: 'Equilíbrio numa perna', wger: 2667, padrao: 'mobilidade', material: ['corpo', 'parede'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Perto de uma parede, fica numa perna. Quando for fácil, olha para o teto ou fecha os olhos.' },
];

export const bySlug = new Map(CATALOGO.map((e) => [e.slug, e]));

// A versão mais fácil de cada exercício (o mesmo movimento com menos carga), para quando custa demais ou dói
export const FACIL = {
  'agachamento': 'agachamento-cadeira',
  'agachamento-taca': 'agachamento',
  'agachamento-sumo': 'agachamento-cadeira',
  'afundo-atras': 'subida-degrau',
  'afundo': 'afundo-atras',
  'bulgaro': 'afundo-atras',
  'agachamento-pausa': 'agachamento',
  'pistola-apoio': 'bulgaro',
  'agachamento-parede': 'agachamento-cadeira',
  'subida-degrau': 'agachamento-cadeira',
  'gemeos-uma-perna': 'gemeos',
  'ponte-uma-perna': 'ponte-gluteos',
  'elevacao-pelvica': 'ponte-gluteos',
  'peso-morto-romeno': 'bom-dia',
  'peso-morto-uma-perna': 'peso-morto-romeno',
  'kettlebell-swing': 'peso-morto-romeno',
  'elevacao-pelvica-uma-perna': 'elevacao-pelvica',
  'prancha-invertida': 'ponte-gluteos',
  'flexoes-inclinadas': 'flexoes-parede',
  'flexoes-joelhos': 'flexoes-inclinadas',
  'flexoes': 'flexoes-joelhos',
  'flexoes-fechadas': 'flexoes',
  'flexoes-lentas': 'flexoes-joelhos',
  'flexoes-pausa': 'flexoes',
  'flexoes-largas': 'flexoes-joelhos',
  'flexoes-declinadas': 'flexoes',
  'flexoes-rotacao': 'flexoes',
  'flexoes-lado': 'flexoes-largas',
  'fundos-cadeira': 'fundos-chao',
  'fundos-duas-cadeiras': 'fundos-cadeira',
  'supino-chao': 'flexoes-parede',
  'press-ombros': 'elevacoes-laterais',
  'flexoes-pike': 'flexoes-inclinadas',
  'remada-invertida': 'remada-mochila',
  'elevacoes': 'elevacoes-negativas',
  'elevacoes-negativas': 'remada-invertida',
  'isometria-barra': 'remada-invertida',
  'remada-rosto-halter': 'remada-halter',
  'superman-borboleta': 'anjos-invertidos',
  'prancha': 'dead-bug',
  'prancha-lateral': 'prancha',
  'toques-ombro': 'prancha-alta',
  'prancha-alta': 'bird-dog',
  'elevacao-pernas': 'dead-bug',
  'bicicleta': 'abdominal',
  'abdominal-invertido': 'dead-bug',
  'rotacoes-russas': 'bird-dog',
  'barco': 'dead-bug',
  'prancha-lateral-dinamica': 'prancha-lateral',
  'urso': 'bird-dog',
  'polichinelos': 'polichinelo-sem-salto',
  'joelhos-altos': 'marcha-joelhos-altos',
  'escaladores': 'marcha-joelhos-altos',
  'agachamento-salto': 'agachamento',
  'burpees': 'burpee-passo',
  'burpee-sem-flexao': 'burpee-passo',
  'burpee-passo': 'marcha-joelhos-altos',
  'marcha-joelhos-altos': 'marcha',
};
