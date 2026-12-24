import { site } from './sites.js';

const abrir = (slug, texto = 'Abrir o projeto') => ({ url: site(slug).url, texto });

// O que se descobre em cima da mesa. Os textos são os mesmos na cena 3D e nas páginas.
export const PONTOS = [
  {
    id: 'computador', site: 'vaivem', nome: 'Computador', pino: 'Computador: Vaivém', tipo: 'Vaivém', titulo: 'Vaivém', sub: 'O Porto em 3D, com os autocarros em direto',
    texto: ['As ruas e a planta dos edifícios vêm do OpenStreetMap. Os autocarros da STCP andam em direto, o metro e os comboios seguem o horário oficial.', 'No ecrã cabem outros sites. Troca-os aqui em baixo e depois sobe pelas teclas.'],
    factos: [['Tipo', 'mapa interativo'], ['Feito em', 'dezembro de 2026']], acoes: [{ id: 'trocar', texto: 'Trocar o ecrã' }], ligacao: abrir('vaivem'),
  },
  {
    id: 'tabuleiro', site: 'roque', nome: 'Tabuleiro', pino: 'Tabuleiro: Roque', tipo: 'Roque', titulo: 'Roque', sub: 'Um clube de xadrez em Braga',
    texto: ['Torneios que se emparelham sozinhos, aulas, mesas para reservar e partidas verdadeiras para rever num tabuleiro 3D. O clube é inventado.', 'Aqui as peças são do tamanho de estátuas. Joga lance a lance até as brancas fazerem o roque.'],
    factos: [['Tipo', 'site de um clube'], ['Abertura na mesa', 'Italiana']], acoes: [{ id: 'jogar', texto: 'Jogar o lance seguinte' }], ligacao: abrir('roque'),
  },
  {
    id: 'maquina', site: 'lente', nome: 'Máquina fotográfica', pino: 'Máquina: Lente', tipo: 'Lente', titulo: 'Lente Studio', sub: 'Um estúdio de fotografia no Porto',
    texto: ['Portefólio, pedidos de orçamento e galerias privadas: cada cliente vê só as suas fotografias e escolhe as favoritas para retoque. O estúdio é inventado.', 'Esta máquina dispara mesmo. A fotografia mostra a mesa vista da objetiva.'],
    factos: [['Tipo', 'site com área de cliente'], ['Feito em', 'novembro de 2026']], acoes: [{ id: 'disparar', texto: 'Disparar' }], ligacao: abrir('lente'),
  },
  {
    id: 'leitor', site: 'rotacao', nome: 'Leitor de cassetes', pino: 'Leitor: Rotação', tipo: 'Rotação', titulo: 'Rotação', sub: 'Uma loja de discos em Lisboa',
    texto: ['Folheia-se o caixote, põe-se um disco no prato em 3D e ouve-se antes de levar. No piso de baixo há salas de ensaio para marcar. A loja é inventada.', 'A cassete tem uma música feita só para esta mesa. Há quem não resista a dançar.'],
    factos: [['Tipo', 'loja com gira-discos 3D'], ['Feito em', 'novembro de 2026']], acoes: [{ id: 'tocar', texto: 'Carregar no play' }], ligacao: abrir('rotacao'),
  },
  {
    id: 'relogio', site: 'pulso', nome: 'Relógio', pino: 'Relógio: Pulso', tipo: 'Pulso', titulo: 'Pulso', sub: 'Treinos em casa que funcionam sem rede',
    texto: ['Oito perguntas fazem um plano à medida. Depois instala-se no telemóvel e acompanha o treino série a série, mesmo sem internet.', 'O mostrador está certo: marca a hora do teu aparelho.'],
    factos: [['Tipo', 'app instalável'], ['Feito em', 'dezembro de 2026']], acoes: [{ id: 'cronometro', texto: 'Contar 30 segundos' }], ligacao: abrir('pulso'),
  },
  {
    id: 'candeeiro', site: 'folego', nome: 'Candeeiro', pino: 'Candeeiro: Fôlego', tipo: 'Fôlego', titulo: 'Fôlego', sub: 'Um estúdio de yoga e respiração',
    texto: ['A página é uma luz líquida que enche e esvazia ao ritmo de quem respira. O estúdio é inventado.', 'O candeeiro faz o mesmo: quatro segundos a encher, seis a esvaziar. Resulta melhor de noite.'],
    factos: [['Inspirar', '4 segundos'], ['Expirar', '6 segundos']], acoes: [{ id: 'respirar', texto: 'Respirar com a luz' }, { id: 'noite', texto: 'Fazer noite' }], ligacao: abrir('folego'),
  },
  {
    id: 'enciclopedia', nome: 'Enciclopédia', pino: 'Enciclopédia', tipo: 'todos os sites', titulo: 'Enciclopédia dos sites', sub: 'Todos os projetos, do mais novo ao mais antigo',
    texto: ['Cada volume guarda um site deste repositório. A maior parte é de negócios inventados, feitos para experimentar uma ideia de cada vez.'],
    factos: [], acoes: [], ligacao: { url: '/sites', texto: 'Ver em página' },
  },
  {
    id: 'bloco', nome: 'Bloco amarelo', pino: 'Bloco amarelo', tipo: 'bilhetes', titulo: 'Deixa um bilhete', sub: 'Escreve no bloco, que eu leio',
    texto: ['Uma ideia, um erro que encontraste ou só um olá. O bilhete vai para a gaveta e só o dono da mesa o lê.'],
    factos: [], acoes: [], ligacao: null,
  },
].map((p) => ({ ...p, fontes: [] }));
