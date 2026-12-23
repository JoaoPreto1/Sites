import { pessoa } from '../config/pessoa.js';

const codigo = (pasta) => `${pessoa.repositorio}/tree/main/${pasta}`;

// `zona` é o número gravado na malha do cérebro; `ponto` é onde a linha do nome toca.
// `aberta` diz se a viagem até ao projeto já está feita.
const projetos = [
  {
    slug: 'vaivem',
    nome: 'Vaivém',
    area: 'Hipocampo',
    zona: 6,
    ponto: [0.47, -0.42, 0.2],
    aberta: true,
    frase: 'O Porto em 3D, com os autocarros em direto',
    descricao: 'O Porto visto de cima, com as ruas e os edifícios verdadeiros. Os autocarros da STCP andam em direto, o metro e os comboios seguem o horário, e dá para recuar no tempo e ver as pontes que já desapareceram.',
    porque: 'Está no hipocampo, a parte do cérebro que guarda os caminhos.',
    codigo: codigo('vaivem'),
    tecnologias: ['MapLibre GL', 'three.js', 'Node.js', 'Express'],
    dados: 'Ruas e edifícios do OpenStreetMap. Autocarros e horários dos dados abertos do Porto.',
    imagens: [
      { ficheiro: 'vaivem-cidade', nome: 'A cidade', alt: 'O Porto em 3D com o Douro, a Ponte Luiz I e os telhados de telha' },
      { ficheiro: 'vaivem-metro', nome: 'O metro', alt: 'Um metro da linha D a atravessar a Ponte Luiz I' },
      { ficheiro: 'vaivem-1825', nome: 'Em 1825', alt: 'O Douro em 1825, com a Ponte das Barcas entre a Ribeira e Gaia' },
      { ficheiro: 'vaivem-janela', nome: 'À janela', alt: 'A vista da frente do metro a caminho de Santo Ovídio' },
    ],
  },
  {
    slug: 'roque', nome: 'Roque', area: 'Córtex pré-frontal', zona: 0, ponto: [0.42, 0.26, 0.66],
    frase: 'Clube de xadrez com um tabuleiro 3D',
    descricao: 'Um clube de xadrez em Braga (fictício). O título da página é o lance que está no tabuleiro, e o torneio emparelha a ronda seguinte sozinho.',
  },
  {
    slug: 'lanternas', nome: 'Lanternas', area: 'Área da linguagem', zona: 5, ponto: [0.6, 0.04, 0.4],
    frase: 'Aprender chinês, um traço de cada vez',
    descricao: 'Um site pessoal para aprender chinês em português, com cinco lanternas em 3D, uma aula guiada por dia e escrita traço a traço.',
  },
  {
    slug: 'pulso', nome: 'Pulso', area: 'Córtex motor', zona: 1, ponto: [0.46, 0.45, 0.09],
    frase: 'Planos de treino para fazer em casa',
    descricao: 'Planos de treino em casa (fictício). Abre com um telemóvel e um relógio em 3D ligados por um fio de luz, e funciona sem rede.',
  },
  {
    slug: 'zenite', nome: 'Zénite', area: 'Córtex visual', zona: 3, ponto: [0.36, 0.06, -0.76],
    frase: 'Planetário com a Lua desta noite',
    descricao: 'Um planetário em Coimbra (fictício). Abre com a Lua desta noite em 3D, na fase certa, e os lugares escolhem-se num mapa da sala.',
  },
  {
    slug: 'rotacao', nome: 'Rotação', area: 'Córtex auditivo', zona: 4, ponto: [0.62, -0.12, 0],
    frase: 'Loja de discos com um gira-discos 3D',
    descricao: 'Uma loja de discos com salas de ensaio em Lisboa (fictícia). O gira-discos em 3D toca excertos dos álbuns.',
  },
  {
    slug: 'folego', nome: 'Fôlego', area: 'Tronco cerebral', zona: 8, ponto: [0.07, -0.76, -0.22],
    frase: 'Yoga e respiração, com luz que respira',
    descricao: 'Um estúdio de yoga e respiração (fictício), com uma luz líquida que ocupa o ecrã e respira ao ritmo do exercício.',
  },
].map((p) => ({ aberta: false, codigo: codigo(p.slug), ...p }));

export const repositorio = {
  findAll: () => projetos,
  findBySlug: (slug) => projetos.find((p) => p.slug === slug) ?? null,
  findAbertos: () => projetos.filter((p) => p.aberta),
};
