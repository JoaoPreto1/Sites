import { zonas } from './zonas.js';

// As imagens de cada projeto são /img/<slug>-<n>-<largura>.webp, pela ordem das legendas.
// Para juntar um projeto: uma entrada aqui, as capturas em scripts/imagens.mjs e o número da zona.
const projetos = [
  {
    slug: 'vaivem',
    nome: 'Vaivém',
    frase: 'O Porto em 3D, com os autocarros em direto',
    zona: 6,
    descricao: 'O Porto visto de cima, com as ruas e os edifícios verdadeiros. Os autocarros da STCP andam em direto, o metro e os comboios seguem o horário, e dá para recuar no tempo e ver as pontes que já desapareceram.',
    pontos: [
      'Autocarros com a posição dos dados abertos do Porto, paragens e próximas partidas',
      'A vista da janela do metro, do comboio ou do autocarro',
      'Instala-se no telemóvel e está em português e inglês'
    ],
    tecnologias: [
      'MapLibre GL',
      'Three.js',
      'Node.js',
      'Express 5',
      'OpenStreetMap'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'A cidade',
      'O metro na Ponte Luiz I',
      'O Douro em 1825',
      'Percurso'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/vaivem'
    }
  },
  {
    slug: 'conhecer',
    nome: 'Conhecer Portugal',
    frase: 'Portugal, para lá do óbvio',
    zona: 6,
    descricao: 'App em Flutter para descobrir os concelhos menos conhecidos do país: património, natureza, gastronomia e tradições. Lê-se como um diário de viagem e não como um site de reservas, com os 308 municípios e os destinos mais turísticos deixados de fora das sugestões.',
    pontos: [
      'Destino do dia, roleta por região e roteiros de um dia por tema',
      'Caderneta de viagem: o mapa dos 308 concelhos vai ficando pintado, com o progresso de cada região',
      'Funciona offline, com dados abertos e Supabase; em português e inglês'
    ],
    tecnologias: [
      'Flutter',
      'Dart',
      'Riverpod',
      'Supabase',
      'OpenStreetMap'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Explorar, página do município e roleta',
      'Diretório, roteiros e álbum',
      'Caderneta de viagem: o mapa a ser completado'
    ],
    ligacao: null
  },
  {
    slug: 'freixo',
    nome: 'Freixo AI',
    frase: 'Turismo e património com um assistente de IA',
    zona: 6,
    descricao: 'Plataforma inteligente de valorização turística, histórica e gastronómica de Freixo de Espada à Cinta. Junta uma interface web com mapas, uma API REST e um assistente com RAG que responde com base em fontes verificáveis.',
    pontos: [
      'Três serviços: frontend, API Node.js/Express e serviço de IA em FastAPI',
      'RAG com modelos locais via Ollama e pgvector no Supabase',
      'Mapa interativo em Leaflet, roteiros gerados por IA e favoritos'
    ],
    tecnologias: [
      'Node.js',
      'Python',
      'FastAPI',
      'Ollama',
      'Supabase',
      'pgvector',
      'Leaflet'
    ],
    contexto: 'Em desenvolvimento, 2026',
    legendas: [
      'Página inicial',
      'Roteiro com IA',
      'Gastronomia',
      'Seda e património'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/FreixoAI'
    }
  },
  {
    slug: 'freixo-municipio',
    nome: 'Freixo de Espada à Cinta',
    frase: 'Proposta de redesign para um município',
    zona: 6,
    descricao: 'Proposta de redesign do site do Município, com as cores do brasão e um balcão online. É um exercício de portefólio: não é oficial nem tem ligação ao Município.',
    pontos: [
      'Pesquisa "O que precisa de tratar?" logo à entrada',
      'Serviços com o que levar e quanto demoram',
      'Pedidos seguidos passo a passo e painel da câmara'
    ],
    tecnologias: [
      'Node.js',
      'Express 5',
      'JWT',
      'Acessibilidade'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'O menu',
      'Versões por época',
      'No Natal'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/freixo'
    }
  },
  {
    slug: 'santiago',
    nome: 'Caminhos de Santiago',
    frase: 'Explorar e planear a peregrinação',
    zona: 6,
    descricao: 'Aplicação web para conhecer os percursos e organizar o caminho: mapa interativo, geolocalização, favoritos, autenticação, gamificação e área de administração.',
    pontos: [],
    tecnologias: [
      'JavaScript',
      'Leaflet',
      'JSON Server',
      'MVC'
    ],
    contexto: 'ESMAD, 2025',
    legendas: [
      'Página inicial',
      'Explorar caminhos',
      'Sobre os caminhos'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Projeto-Caminhos-Santiago'
    }
  },
  {
    slug: 'mare',
    nome: 'Maré',
    frase: 'Casas de férias com reservas diretas',
    zona: 6,
    descricao: 'Site de uma empresa familiar de alojamento local com seis casas em Lagos. Os hóspedes pesquisam por datas, veem a disponibilidade em tempo real, reservam com experiências extra e gerem tudo na sua área pessoal.',
    pontos: [
      'Calendário com preço por noite, épocas e regras de cancelamento',
      'Check-in online e experiências que se juntam depois de reservar',
      'Painel da proprietária: ocupação, faturação, preços e bloqueio de datas'
    ],
    tecnologias: [
      'Node.js',
      'Express 5',
      'JWT',
      'express-validator',
      'JavaScript'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'Reserva',
      'Alojamentos',
      'Página da casa'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/mare'
    }
  },
  {
    slug: 'arriba',
    nome: 'Arriba',
    frase: 'Hotel com um quadro de chaves em 3D',
    zona: 6,
    descricao: 'Hotel de 14 quartos em Sagres (fictício), com ar de revista de viagens. Na receção há um quadro de chaves em 3D: se a chave está pendurada, o quarto está livre.',
    pontos: [
      'Datas, chave e dados: a reserva em três passos',
      'Calendário de noites livres em cada quarto',
      'Receção com chegadas, contas, ementa e preços'
    ],
    tecnologias: [
      'Three.js',
      'Node.js',
      'Express 5',
      'JWT'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'Os quartos',
      'O restaurante',
      'A receção'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/arriba'
    }
  },
  {
    slug: 'cume',
    nome: 'Cume',
    frase: 'Expedições de montanha contadas ao rolar',
    zona: 6,
    descricao: 'Expedições do Pico ao Mont Blanc (empresa fictícia). O nome aparece atrás da montanha e o dia do cume conta-se ao rolar, com um altímetro a subir.',
    pontos: [
      'Cinco montanhas desenhadas à escala e perfil de altitude por dia',
      'Reserva com sinal, participantes e requisitos de experiência',
      'Painel de saídas, guias e condições do tempo'
    ],
    tecnologias: [
      'Node.js',
      'Express 5',
      'JWT',
      'SVG'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'A subida',
      'As cinco montanhas',
      'Calendário'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/cume'
    }
  },
  {
    slug: 'roque',
    nome: 'Roque',
    frase: 'Clube de xadrez com um tabuleiro 3D',
    zona: 0,
    descricao: 'Site de um clube de xadrez em Braga (fictício). O título da página é o lance que está no tabuleiro, e o torneio emparelha a ronda seguinte sozinho.',
    pontos: [
      'Partidas verdadeiras para rever lance a lance em 3D',
      'Torneio em sistema suíço, com Elo e desempates',
      'Sócios, aulas e mesas para reservar'
    ],
    tecnologias: [
      'Three.js',
      'Node.js',
      'Express 5',
      'JWT'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'Uma partida',
      'Reservar mesa',
      'Painel da direção'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/roque'
    }
  },
  {
    slug: 'turno',
    nome: 'Turno',
    frase: 'Escalas para restaurantes, sem papel',
    zona: 0,
    descricao: 'App de escalas para restaurantes (fictícia). A gerência faz a semana numa grelha, vê o custo antes de publicar e aprova as trocas que a equipa pede no telemóvel.',
    pontos: [
      'Cada troca confirma as 11 horas de descanso',
      'Custo da semana calculado ainda em rascunho',
      'Horas do mês prontas para o salário, em CSV'
    ],
    tecnologias: [
      'Node.js',
      'Express 5',
      'JWT',
      'JavaScript'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'A escala da semana',
      'Trocas de turno',
      'Horas do mês'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/turno'
    }
  },
  {
    slug: 'vida',
    nome: 'Custo de Vida PT',
    frase: 'Quanto custa realmente viver em Portugal?',
    zona: 0,
    descricao: 'Observatório económico com dados oficiais do INE, PORDATA e Banco de Portugal: inflação, salários, rendas e poder de compra desde 2015, com cada indicador ligado à sua fonte.',
    pontos: [
      'Mapa de Portugal para comparar rendas e salários entre concelhos',
      'Simuladores de orçamento mensal e de crédito à habitação',
      'API em Express com 59 testes automatizados'
    ],
    tecnologias: [
      'React',
      'Vite',
      'Recharts',
      'Node.js',
      'Express'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Panorama',
      'Comparador de cidades',
      'Séries históricas',
      'Simulador de orçamento'
    ],
    ligacao: null
  },
  {
    slug: 'duelos',
    nome: 'Duelos',
    frase: 'Votações com dois tubos que enchem',
    zona: 0,
    descricao: 'Votações "quem é melhor", em que cada lado é um tubo de vidro que enche com os votos. É uma demonstração: os votos e os pagamentos são fictícios.',
    pontos: [
      'Tubos atualizados a cada cinco segundos',
      'Argumentos dos dois lados e gráfico da evolução',
      'Super-votos com pagamento de teste e painel da equipa'
    ],
    tecnologias: [
      'Node.js',
      'Express 5',
      'JWT',
      'SVG'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'Um duelo',
      'Todos os duelos',
      'Super-votos'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/duelos'
    }
  },
  {
    slug: 'fechadura',
    nome: 'Fechadura',
    frase: 'Escape rooms com um site que abre trancado',
    zona: 0,
    descricao: 'Escape rooms no Porto (fictícios). O site é o primeiro enigma: abre com um cadeado de quatro algarismos e duas pistas, com um atalho para quem não quer jogar.',
    pontos: [
      'Cadeado em CSS e SVG, com teclado, rato e dedo',
      'Quadro de cortiça com o fio desenhado a partir dos alfinetes',
      'Agenda de 14 dias, vouchers e grelha do game master'
    ],
    tecnologias: [
      'SVG',
      'Node.js',
      'Express 5',
      'JWT'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'O cadeado',
      'O quadro das salas',
      'Dossier de uma sala',
      'Registo de fugas'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/fechadura'
    }
  },
  {
    slug: 'cepa',
    nome: 'Cepa',
    frase: 'Garrafeira desenhada como uma carta de vinhos',
    zona: 0,
    descricao: 'Loja online de uma garrafeira no Porto que só vende vinho português de pequenos produtores. Em vez de uma fotografia, a página abre com uma pergunta, o prato, quantos são e o orçamento, e o escanção sugere o vinho certo.',
    pontos: [
      'Garrafas desenhadas em SVG a partir dos dados de cada vinho',
      'Clube mensal, provas com lugares contados, cesto e painel de gestão',
      'Lighthouse 97+ · 100 · 100 · 100'
    ],
    tecnologias: [
      'Node.js',
      'Express 5',
      'JWT',
      'SVG',
      'HTML & CSS'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'A carta',
      'Provas',
      'Página do vinho'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/cepa'
    }
  },
  {
    slug: 'lanternas',
    nome: 'Lanternas',
    frase: 'Aprender chinês, um traço de cada vez',
    zona: 5,
    descricao: 'Site pessoal para aprender mandarim em português de Portugal, da primária à universidade. Cada dia tem uma aula guiada, com revisão, escrita e um teste curto.',
    pontos: [
      '943 lições que seguem o vocabulário do novo HSK',
      'Escrita traço a traço, primeiro por cima do modelo e depois de memória',
      'Revisão espaçada e uma app que funciona sem o computador ligado'
    ],
    tecnologias: [
      'Three.js',
      'Node.js',
      'Express 5',
      'PWA'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'Uma lição',
      'Escrever à mão',
      'Dicionário'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/lanternas'
    }
  },
  {
    slug: 'allanvip',
    nome: 'AllanVip',
    frase: 'Site e painel de gestão para uma empresa de comunicação visual',
    zona: 5,
    descricao: 'Plataforma para uma empresa de reclamos luminosos, decoração de viaturas e impressão de grande formato, na Maia. Tem a montra pública, serviços, produtos, portfólio e pedidos de orçamento, e um painel privado onde a empresa gere tudo sem mexer em código.',
    pontos: [
      'Painel de gestão com pedidos de orçamento, portfólio, serviços, produtos e destaques da página inicial',
      'Node.js sem frameworks, login com JWT e dados no Supabase'
    ],
    tecnologias: [
      'Node.js',
      'Supabase',
      'JWT',
      'HTML & CSS',
      'JavaScript'
    ],
    contexto: 'AllanVip, Maia, 2026',
    legendas: [
      'Página inicial',
      'Portfólio de obras',
      'Serviços',
      'Catálogo de produtos'
    ],
    ligacao: null
  },
  {
    slug: 'comentarios',
    nome: 'Comentários Organizados',
    frase: 'Extensão que arruma os comentários do TikTok',
    zona: 5,
    descricao: 'Extensão para o Opera, o Chrome e o Edge que junta os comentários de um vídeo num painel onde se ordenam, pesquisam e filtram. Tudo acontece no browser, sem enviar dados.',
    pontos: [
      'Mais recentes, mais gostos ou sem repetidos',
      'Carrega sozinha até ao limite que se escolher',
      'Feita para vídeos com milhares de comentários'
    ],
    tecnologias: [
      'Extensão',
      'JavaScript',
      'Manifest V3'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'O painel',
      'As preferências'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/extensao-opera-tiktok'
    }
  },
  {
    slug: 'pulso',
    nome: 'Pulso',
    frase: 'Planos de treino para fazer em casa',
    zona: 1,
    descricao: 'Planos de treino feitos à medida, que se instalam no telemóvel e funcionam sem rede. Abre com um telemóvel e um relógio em 3D ligados por um fio de luz.',
    pontos: [
      'Plano criado em oito perguntas, antes de abrir conta',
      'Treino série a série, com descanso automático e cronómetro',
      'O que se regista sem rede é enviado quando a ligação volta'
    ],
    tecnologias: [
      'PWA',
      'Three.js',
      'Node.js',
      'Express 5',
      'JWT'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'O treino de hoje',
      'Um exercício',
      'Painel'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/pulso'
    }
  },
  {
    slug: 'linha',
    nome: 'Linha',
    frase: 'Alfaiataria com um pano 3D que cede ao rato',
    zona: 1,
    descricao: 'Site de uma alfaiataria por medida no Chiado (fictícia). Em vez de uma fotografia, abre com um pano de risca de giz em 3D que mexe com o rato.',
    pontos: [
      'Desenhador de peças: tecido, lapela, forro e bolsos, com a conta na hora',
      'Encomendas acompanhadas em seis fases sobre uma fita métrica',
      'Agenda do atelier e metros de tecido em armazém'
    ],
    tecnologias: [
      'Three.js',
      'SVG',
      'Node.js',
      'Express 5',
      'JWT'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'Desenhar a peça',
      'Os tecidos',
      'Marcar prova'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/linha'
    }
  },
  {
    slug: 'zenite',
    nome: 'Zénite',
    frase: 'Planetário com a Lua desta noite em 3D',
    zona: 3,
    descricao: 'Planetário e observatório em Coimbra (fictício), em estilo suíço. Abre com a Lua desta noite na fase certa, com a sombra do lado certo.',
    pontos: [
      'Lugares escolhidos num mapa da sala com cinco anéis',
      'Calendário das fases e explicação de porque a Lua muda',
      'Bilhetes com código e entradas validadas uma só vez'
    ],
    tecnologias: [
      'Three.js',
      'GLSL',
      'Node.js',
      'Express 5',
      'JWT'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'Os bilhetes',
      'Escolher lugares',
      'Painel da equipa'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/zenite'
    }
  },
  {
    slug: 'lente',
    nome: 'Lente Studio',
    frase: 'Estúdio de fotografia com galerias privadas',
    zona: 3,
    descricao: 'Site de um estúdio de fotografia e vídeo no Porto. O centro é a área de cliente: cada cliente vê só as suas galerias privadas, marca as favoritas para retoque e descarrega o material final quando o estúdio o liberta.',
    pontos: [
      'Galerias com favoritas, download e prazo de expiração',
      'Pedido de orçamento guiado e painel do estúdio',
      'Design escuro e editorial, para as fotografias serem as protagonistas'
    ],
    tecnologias: [
      'Node.js',
      'Express 5',
      'JWT',
      'Permissões por perfil',
      'CSS'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'Galeria privada do cliente',
      'O estúdio',
      'Portefólio'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/lente'
    }
  },
  {
    slug: 'future',
    nome: 'FUTURE',
    frase: 'A primeira colónia humana em Marte',
    zona: 3,
    descricao: 'Site sobre uma colónia em Marte no ano 2150, contado com scroll e cenas em Three.js: o relevo real da cratera Jezero, uma nave que aterra, cúpulas que nascem do chão e uma casa que se pode mobilar.',
    pontos: [
      'Relevo da cratera feito a partir de dados da NASA',
      'Mini-jogo de aterragem, mapa, telescópio e explorador de habitats',
      'Seis páginas, cada uma com a sua cena 3D'
    ],
    tecnologias: [
      'Three.js',
      'WebGL',
      'JavaScript',
      'HTML & CSS'
    ],
    contexto: 'Experiência, 2026',
    legendas: [
      'Intro em partículas',
      'Chegada à cratera Jezero',
      'Habitats',
      'Casa interativa'
    ],
    ligacao: null
  },
  {
    slug: 'planta',
    nome: 'Planta',
    frase: 'Atelier com a página inicial em forma de planta',
    zona: 3,
    descricao: 'Redesign do site de um atelier de arquitetura, com uma arquiteta fictícia. A planta é o menu: cada divisão é um projeto e mostra a casa construída.',
    pontos: [
      'Planta interativa desenhada em SVG, com cotas e mobiliário',
      'Pinos que ligam cada fotografia ao sítio na planta',
      'Fases do projeto como folhas de um caderno'
    ],
    tecnologias: [
      'SVG',
      'Node.js',
      'Express 5',
      'JWT'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'Um projeto',
      'Catálogo',
      'As fases'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/planta'
    }
  },
  {
    slug: 'pilha',
    nome: 'Pilha',
    frase: 'Estúdio com os serviços em blocos para atirar',
    zona: 3,
    descricao: 'Estúdio de marcas e sites em Lisboa (fictício). Os serviços são blocos com física que caem, se arrastam e se atiram, e continuam a ser links normais.',
    pontos: [
      'Física que pára quando tudo assenta',
      'Briefing em que se escolhem os blocos',
      'Fases, provas e mensagens na área de cliente'
    ],
    tecnologias: [
      'Matter.js',
      'Node.js',
      'Express 5',
      'JWT'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'Trabalhos',
      'Serviços',
      'Área de cliente'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/pilha'
    }
  },
  {
    slug: 'bairro',
    nome: 'Bairro',
    frase: 'Um estúdio num ambiente de trabalho antigo',
    zona: 3,
    descricao: 'Estúdio de design no Porto (fictício) em que cada página abre como uma janela: o portefólio é um explorador de ficheiros e os preços são uma folha que faz a conta.',
    pontos: [
      'Gestor de janelas próprio: arrastar, minimizar e maximizar',
      'Sem JavaScript funciona como um site normal',
      'Área de cliente com provas, mensagens e faturas'
    ],
    tecnologias: [
      'JavaScript',
      'Node.js',
      'Express 5',
      'JWT'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'As janelas',
      'O explorador',
      'A folha de preços'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/bairro'
    }
  },
  {
    slug: 'eclipse',
    nome: 'Eclipse',
    frase: 'Aplicação web para uma marca de vestuário',
    zona: 3,
    descricao: 'Plataforma multi-página para uma marca de vestuário independente, com coleções, lookbook, especificações de materiais e manifesto, minimalista e em dark mode nativo.',
    pontos: [],
    tecnologias: [
      'Next.js',
      'React',
      'Tailwind CSS'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial'
    ],
    ligacao: {
      texto: 'Ver site',
      url: 'https://eclipse-seven-delta.vercel.app'
    }
  },
  {
    slug: 'rotacao',
    nome: 'Rotação',
    frase: 'Loja de discos com um gira-discos 3D',
    zona: 4,
    descricao: 'Loja de vinil e salas de ensaio em Lisboa. A página inicial é um gira-discos em 3D: folheia-se o caixote, tira-se um disco, o vinil pousa no prato, o braço baixa e começa a tocar, com pré-escuta de 30 segundos de cada faixa.',
    pontos: [
      'Gira-discos e caixote em three.js, com a agulha a acompanhar a música',
      'Salas marcadas numa mesa de mistura, sem sobreposição de horários',
      'Backend completo: JWT, stock, encomendas e painel da loja'
    ],
    tecnologias: [
      'Node.js',
      'Express 5',
      'three.js',
      'Web Audio API',
      'JWT'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'Página do disco',
      'Salas de ensaio',
      'Parede da procura'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/rotacao'
    }
  },
  {
    slug: 'aura',
    nome: 'Aura Pods Ultra',
    frase: 'E-commerce imersivo com configurador 3D',
    zona: 4,
    descricao: 'Landing page de e-commerce para uns auscultadores futuristas. Combina um design editorial com renderização 3D em tempo real: acabamentos PBR personalizáveis, hotspots interativos e scrollytelling cinematográfico.',
    pontos: [
      'Configurador 3D em Three.js e React Three Fiber',
      'Síntese sonora com a Web Audio API',
      'Fluxo completo de carrinho e checkout em Next.js'
    ],
    tecnologias: [
      'Next.js',
      'React Three Fiber',
      'Three.js',
      'TypeScript',
      'Tailwind CSS'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial'
    ],
    ligacao: {
      texto: 'Ver site',
      url: 'https://projeto4-aura-pods-nu.vercel.app'
    }
  },
  {
    slug: 'folego',
    nome: 'Fôlego',
    frase: 'Yoga e respiração, com luz que respira',
    zona: 8,
    descricao: 'Estúdio de yoga e respiração em Cascais (fictício), com uma luz líquida no fundo que respira num ciclo de oito segundos. É só a parte visual, sem servidor de dados.',
    pontos: [
      'Shader próprio em WebGL, com uma cor por página',
      'Exercício guiado com quatro ritmos que comanda a luz',
      'Aulas mostradas pela linha do seu ritmo'
    ],
    tecnologias: [
      'WebGL',
      'GLSL',
      'JavaScript',
      'HTML & CSS'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'Respirar connosco',
      'Horário',
      'Retiros'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/folego'
    }
  },
  {
    slug: 'amparo',
    nome: 'Amparo',
    frase: 'Doações entre pessoas, desenhadas como um talão',
    zona: 8,
    descricao: 'Plataforma em que quem precisa pede ajuda para uma conta concreta e quem pode paga uma parte. É uma demonstração: não há pagamentos a sério.',
    pontos: [
      'Provas privadas e aviso quando se escreve um dado pessoal',
      'Comissões e condições à vista antes de confirmar',
      'Moderação com três verificações e permissões por pessoa'
    ],
    tecnologias: [
      'Node.js',
      'Express 5',
      'JWT',
      'Privacidade'
    ],
    contexto: 'Projeto pessoal, 2026',
    legendas: [
      'Página inicial',
      'Um pedido',
      'Doar',
      'Moderação'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/Sites/tree/main/amparo'
    }
  },
  {
    slug: 'ciclo',
    nome: 'CICLO',
    frase: 'App comunitária de economia circular',
    zona: 8,
    descricao: 'Protótipo para o ODS 11: uma biblioteca de coisas ao nível do bairro, um mapa de desperdício zero e um scanner que explica como reciclar cada embalagem.',
    pontos: [],
    tecnologias: [
      'Figma',
      'Mobile UI/UX',
      'Design System'
    ],
    contexto: 'ESMAD · PAPD, 2025',
    legendas: [
      'Capa do projeto'
    ],
    ligacao: {
      texto: 'Ver no Behance',
      url: 'https://www.behance.net/gallery/242387701/Ciclo-Recycling-and-Community-App'
    }
  },
  {
    slug: 'servicosgo',
    nome: 'ServiçosGo',
    frase: 'Plataforma de freelancers em microserviços',
    zona: 8,
    descricao: 'Arquitetura de microserviços para contratação de serviços: um API Gateway à frente de quatro serviços independentes, cada um com a sua base de dados, orquestrados com Docker Compose.',
    pontos: [],
    tecnologias: [
      'Docker',
      'Node.js',
      'FastAPI',
      'GraphQL',
      'PostgreSQL',
      'MongoDB'
    ],
    contexto: 'ESMAD · SIC, 2025',
    legendas: [
      'A arquitetura'
    ],
    ligacao: {
      texto: 'Ver o código',
      url: 'https://github.com/JoaoPreto1/SIC'
    }
  }
];

const ordem = (z) => zonas.findIndex((x) => x.id === z);
projetos.sort((a, b) => ordem(a.zona) - ordem(b.zona));

export const repositorio = {
  findAll: () => projetos,
  findBySlug: (slug) => projetos.find((p) => p.slug === slug) ?? null,
  findByZona: (id) => projetos.filter((p) => p.zona === id),
};
