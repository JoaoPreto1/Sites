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

  // Anca e posterior
  { slug: 'ponte-gluteos', nome: 'Ponte de glúteos', wger: 265, padrao: 'anca', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'Deitado, pés perto do rabo. Sobe a anca a apertar os glúteos e não arqueies as costas.' },
  { slug: 'ponte-uma-perna', nome: 'Ponte numa perna', wger: 1740, padrao: 'anca', material: ['corpo'], nivel: 2, esforco: 2, carga: [], unidade: 'reps', dica: 'Uma perna esticada no ar e a anca sempre nivelada.' },
  { slug: 'elevacao-pelvica', nome: 'Elevação pélvica com peso', wger: 1642, padrao: 'anca', material: ['halteres', 'mochila', 'kettlebell'], nivel: 2, esforco: 2, carga: [], unidade: 'reps', dica: 'Costas apoiadas no sofá e o peso na anca. Sobe até o corpo ficar uma mesa.' },
  { slug: 'peso-morto-romeno', nome: 'Peso morto romeno', wger: 1652, padrao: 'anca', material: ['halteres', 'kettlebell', 'mochila'], nivel: 2, esforco: 2, carga: ['costas'], unidade: 'reps', dica: 'Empurra a anca para trás com as costas direitas. O peso desce rente às pernas.' },
  { slug: 'peso-morto-uma-perna', nome: 'Peso morto numa perna', wger: 1736, padrao: 'anca', material: ['corpo', 'halteres', 'garrafas'], nivel: 2, esforco: 2, carga: [], unidade: 'reps', dica: 'Inclina o tronco e leva a perna de trás para cima, como uma balança.' },
  { slug: 'kettlebell-swing', nome: 'Balanço com kettlebell', wger: 960, padrao: 'anca', material: ['kettlebell'], nivel: 3, esforco: 3, carga: ['costas'], unidade: 'reps', dica: 'A força vem da anca, não dos braços. Os braços só acompanham.' },
  { slug: 'coice-elastico', nome: 'Coice com elástico', wger: 1613, padrao: 'anca', material: ['elastico'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'De quatro apoios, empurra o pé para trás e para cima sem rodar a anca.' },
  { slug: 'superman', nome: 'Super-homem', wger: 636, padrao: 'anca', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'De barriga para baixo, levanta braços e pernas um palmo e segura dois segundos.' },

  // Empurrar
  { slug: 'flexoes-parede', nome: 'Flexões na parede', wger: 713, padrao: 'empurrar', material: ['parede'], nivel: 1, esforco: 1, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Mãos na parede à altura do peito. Quanto mais longe os pés, mais difícil.' },
  { slug: 'flexoes-inclinadas', nome: 'Flexões no sofá ou na mesa', wger: 1218, padrao: 'empurrar', material: ['cadeira', 'mesa', 'corpo'], nivel: 1, esforco: 2, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Mãos no sofá, no banco ou numa mesa firme, e o corpo direito como uma tábua.' },
  { slug: 'flexoes-joelhos', nome: 'Flexões de joelhos', wger: 1218, padrao: 'empurrar', material: ['corpo'], nivel: 1, esforco: 2, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Joelhos no tapete e o corpo em linha dos joelhos à cabeça.' },
  { slug: 'flexoes', nome: 'Flexões', wger: 1551, padrao: 'empurrar', material: ['corpo'], nivel: 2, esforco: 3, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Mãos um pouco mais abertas do que os ombros. Desce até o peito quase tocar no chão.' },
  { slug: 'flexoes-fechadas', nome: 'Flexões de mãos juntas', wger: 1086, padrao: 'empurrar', material: ['corpo'], nivel: 3, esforco: 3, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Mãos por baixo dos ombros e cotovelos rentes ao corpo.' },
  { slug: 'fundos-cadeira', nome: 'Fundos na cadeira', wger: 1774, padrao: 'empurrar', material: ['cadeira'], nivel: 2, esforco: 2, carga: ['ombro'], unidade: 'reps', dica: 'Mãos na beira da cadeira. Dobra os cotovelos para trás, nunca para os lados.' },
  { slug: 'supino-chao', nome: 'Supino deitado no chão', wger: 1084, padrao: 'empurrar', material: ['halteres', 'garrafas', 'kettlebell'], nivel: 1, esforco: 2, carga: ['ombro'], unidade: 'reps', dica: 'Deitado, cotovelos a 45°. O chão não deixa descer demais, o que protege o ombro.' },
  { slug: 'press-ombros', nome: 'Press de ombros', wger: 567, padrao: 'empurrar', material: ['halteres', 'garrafas', 'kettlebell'], nivel: 2, esforco: 2, carga: ['ombro'], unidade: 'reps', dica: 'Empurra o peso por cima da cabeça sem arquear as costas.' },
  { slug: 'elevacoes-laterais', nome: 'Elevações laterais', wger: 348, padrao: 'empurrar', material: ['halteres', 'garrafas', 'elastico'], nivel: 1, esforco: 1, carga: ['ombro'], unidade: 'reps', dica: 'Braços quase esticados, sobe só até à altura dos ombros.' },
  { slug: 'flexoes-pike', nome: 'Flexões em V invertido', wger: 454, padrao: 'empurrar', material: ['corpo'], nivel: 3, esforco: 3, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Anca bem alta. Leva a cabeça entre as mãos, em direção ao chão.' },

  // Puxar
  { slug: 'remada-mochila', nome: 'Remada com mochila', wger: 2773, padrao: 'puxar', material: ['mochila'], nivel: 1, esforco: 2, carga: ['costas'], unidade: 'reps', dica: 'Uma mão apoiada na cadeira e as costas direitas. Puxa a mochila até à anca.' },
  { slug: 'remada-halter', nome: 'Remada com halter', wger: 81, padrao: 'puxar', material: ['halteres', 'kettlebell', 'garrafas'], nivel: 1, esforco: 2, carga: ['costas'], unidade: 'reps', dica: 'Puxa com o cotovelo, não com a mão, e aperta a omoplata no fim.' },
  { slug: 'remada-invertida', nome: 'Remada debaixo da mesa', wger: 1198, padrao: 'puxar', material: ['mesa'], nivel: 2, esforco: 2, carga: [], unidade: 'reps', dica: 'Só numa mesa que aguente o teu peso. Deitado por baixo, puxa o peito até ao tampo.' },
  { slug: 'remada-elastico', nome: 'Remada com elástico', wger: 1732, padrao: 'puxar', material: ['elastico'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'Prende o elástico numa porta fechada e puxa até ao rosto, com os cotovelos altos.' },
  { slug: 'elevacoes', nome: 'Elevações na barra', wger: 475, padrao: 'puxar', material: ['barra'], nivel: 3, esforco: 3, carga: ['ombro'], unidade: 'reps', dica: 'Começa pendurado com os braços esticados e sobe até o queixo passar a barra.' },
  { slug: 'elevacoes-negativas', nome: 'Descidas lentas na barra', wger: 152, padrao: 'puxar', material: ['barra'], nivel: 2, esforco: 2, carga: ['ombro'], unidade: 'reps', dica: 'Sobe com a ajuda de uma cadeira e desce devagar, em 4 segundos.' },
  { slug: 'rosca', nome: 'Rosca de bíceps', wger: 92, padrao: 'puxar', material: ['halteres', 'garrafas', 'elastico', 'mochila'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'Cotovelos colados ao corpo. Sobe e desce sem balançar.' },

  // Core
  { slug: 'prancha', nome: 'Prancha', wger: 458, padrao: 'core', material: ['corpo'], nivel: 1, esforco: 2, carga: ['ombro'], unidade: 's', dica: 'Antebraços no chão e o corpo direito. Aperta a barriga e respira devagar.' },
  { slug: 'prancha-lateral', nome: 'Prancha lateral', wger: 580, padrao: 'core', material: ['corpo'], nivel: 2, esforco: 2, carga: ['ombro'], unidade: 's', dica: 'Apoiado num antebraço, anca alta. Se custar muito, apoia o joelho de baixo.' },
  { slug: 'toques-ombro', nome: 'Prancha com toques no ombro', wger: 1091, padrao: 'core', material: ['corpo'], nivel: 2, esforco: 2, carga: ['ombro', 'punho'], unidade: 'reps', dica: 'Prancha de braços esticados. Toca no ombro oposto sem a anca rodar.' },
  { slug: 'bird-dog', nome: 'Braço e perna opostos', wger: 1572, padrao: 'core', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'De quatro apoios, estica um braço e a perna oposta. Devagar, sem rodar o tronco.' },
  { slug: 'dead-bug', nome: 'Inseto morto', wger: 178, padrao: 'core', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'De costas no chão, desce o braço e a perna opostos com a lombar sempre colada ao chão.' },
  { slug: 'elevacao-pernas', nome: 'Elevação de pernas deitado', wger: 377, padrao: 'core', material: ['corpo'], nivel: 2, esforco: 2, carga: ['costas'], unidade: 'reps', dica: 'Mãos por baixo do rabo. Desce as pernas só até onde a lombar não descola do chão.' },
  { slug: 'abdominal', nome: 'Abdominal curto', wger: 167, padrao: 'core', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'Levanta só os ombros do chão. Olha para o teto, não para os joelhos.' },

  // Cardio
  { slug: 'marcha', nome: 'Marcha no lugar', wger: 1584, padrao: 'cardio', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Joelhos à altura da anca e braços a acompanhar. Sem saltos.', impacto: false },
  { slug: 'polichinelos', nome: 'Polichinelos', wger: 320, padrao: 'cardio', material: ['corpo'], nivel: 1, esforco: 2, carga: ['joelho'], unidade: 's', dica: 'Abre pernas e braços ao mesmo tempo. Aterra suave, na ponta dos pés.', impacto: true },
  { slug: 'joelhos-altos', nome: 'Joelhos altos', wger: 983, padrao: 'cardio', material: ['corpo'], nivel: 2, esforco: 2, carga: ['joelho'], unidade: 's', dica: 'Corrida no lugar a levar os joelhos à altura da anca.', impacto: true },
  { slug: 'escaladores', nome: 'Escaladores', wger: 996, padrao: 'cardio', material: ['corpo'], nivel: 2, esforco: 3, carga: ['punho', 'ombro'], unidade: 's', dica: 'Em prancha alta, leva os joelhos ao peito à vez, depressa.', impacto: false },
  { slug: 'agachamento-salto', nome: 'Agachamento com salto', wger: 614, padrao: 'cardio', material: ['corpo'], nivel: 3, esforco: 3, carga: ['joelho'], unidade: 'reps', dica: 'Agacha e salta. Aterra com os joelhos dobrados, sem barulho.', impacto: true },
  { slug: 'burpees', nome: 'Burpees', wger: 132, padrao: 'cardio', material: ['corpo'], nivel: 3, esforco: 3, carga: ['punho', 'joelho'], unidade: 'reps', dica: 'Agacha, mãos no chão, pés atrás, volta e salta. Sem pressa no início.', impacto: true },
  { slug: 'circulos-bracos', acessorio: true, nome: 'Círculos com os braços', wger: 994, padrao: 'cardio', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Braços abertos, círculos pequenos que vão crescendo.', impacto: false },

  // Mobilidade
  { slug: 'gato-vaca', nome: 'Gato e vaca', wger: 1244, padrao: 'mobilidade', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 'reps', dica: 'De quatro apoios, arredonda as costas e depois abre o peito, ao ritmo da respiração.' },
  { slug: 'flexores-anca', nome: 'Alongamento da anca', wger: 1867, padrao: 'mobilidade', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Um joelho no tapete e o outro pé à frente. Empurra a anca para a frente devagar.' },
  { slug: 'alongar-quadriceps', nome: 'Alongamento da coxa', wger: 2687, padrao: 'mobilidade', material: ['corpo', 'parede'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Em pé, apoiado na parede, puxa o pé para o rabo.' },
  { slug: 'figura-quatro', nome: 'Alongamento em quatro', wger: 1869, padrao: 'mobilidade', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Deitado, cruza um tornozelo sobre o joelho oposto e puxa a perna de baixo.' },
  { slug: 'postura-crianca', nome: 'Postura da criança', wger: 1002, padrao: 'mobilidade', material: ['corpo'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Senta-te nos calcanhares e estica os braços à frente, no chão. Respira para as costas.' },
  { slug: 'alongar-gemeos', nome: 'Alongamento dos gémeos', wger: 1876, padrao: 'mobilidade', material: ['parede', 'corpo'], nivel: 1, esforco: 1, carga: [], unidade: 's', dica: 'Mãos na parede, uma perna atrás esticada com o calcanhar no chão.' },
];

export const bySlug = new Map(CATALOGO.map((e) => [e.slug, e]));
