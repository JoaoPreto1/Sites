// O que se descobre à volta do lago. Os textos são os mesmos na cena 3D e nas páginas.
const seguinte = { id: 'seguinte', texto: 'Quadro seguinte' };
export const PONTOS = [
  {
    id: 'galeria', sala: true, nome: 'Galeria', tipo: '6 sites', titulo: 'Galeria', sub: 'A sala grande, aberta para a água',
    texto: ['Uma parede comprida virada a sul, com o lago refletido no chão. Aqui estão os sites que mais gostei de fazer.'],
    factos: [], acoes: [seguinte, { id: 'luz', texto: 'Fazer anoitecer' }],
  },
  {
    id: 'redonda', sala: true, nome: 'Sala redonda', tipo: '4 apps', titulo: 'Sala redonda', sub: 'Ferramentas para usar todos os dias',
    texto: ['Uma parede em curva e um telhado com um buraco no meio, por onde entra o sol. São projetos com contas, listas e trabalho para despachar.'],
    factos: [], acoes: [seguinte],
  },
  {
    id: 'cubo', sala: true, nome: 'Cubo de vidro', tipo: '3 em 3D', titulo: 'Cubo de vidro', sub: 'Sites com objetos que se mexem',
    texto: ['Cada quadro tem ao lado uma peça que vem do próprio site: um disco, uma chave de quarto e uma luz que respira.'],
    factos: [], acoes: [seguinte, { id: 'girar', texto: 'Pôr o disco a tocar' }],
  },
  {
    id: 'terracos', sala: true, nome: 'Terraços', tipo: '10 sites', titulo: 'Terraços', sub: 'Dez sites ao ar livre, em cinco degraus',
    texto: ['Sobe pelo meio, com um quadro de cada lado. Lá em cima há sombra e duas cadeiras com vista para o lago.'],
    factos: [], acoes: [seguinte],
  },
  {
    id: 'cais', nome: 'Cais', pino: 'Cais: livro de visitas', tipo: 'livro de visitas', titulo: 'Livro de visitas', sub: 'Cada mensagem é um barco de papel',
    texto: ['Escreve qualquer coisa e dobra a folha. Os barcos que andam aqui à volta são de quem já passou: toca num para o ler.'],
    factos: [], acoes: [],
  },
  {
    id: 'pedras', nome: 'Pedras', pino: 'Monte de pedras', tipo: 'para atirar', titulo: 'Pedras lisas', sub: 'Boas para fazer ricochete',
    texto: ['Escolhe uma e atira-a rente à água. Umas saltam três vezes, outras seis.'],
    factos: [], acoes: [{ id: 'atirar', texto: 'Atirar uma pedra' }],
  },
  {
    id: 'arvore', nome: 'Árvore do ilhéu', tipo: 'para abanar', titulo: 'Árvore do ilhéu', sub: 'Tem a ilha só para ela',
    texto: ['Larga folhas o dia todo. Se a abanares, larga-as todas de uma vez, e voltam a crescer enquanto não estás a olhar.'],
    factos: [], acoes: [{ id: 'abanar', texto: 'Abanar a árvore' }],
  },
].map((p) => ({ ...p, ligacao: null }));
