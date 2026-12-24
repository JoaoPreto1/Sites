// Os sites deste repositório, do mais novo para o mais antigo
const PASTA = 'https://github.com/JoaoPreto1/Sites/tree/main/';
export const SITES = [
  ['cadeira-vazia', 'Cadeira Vazia', 'Uma hora desmarcada é oferecida à lista de espera e passa em cadeia', 'dezembro de 2026', 'app'],
  ['sinapse', 'Sinapse', 'Portefólio dentro de um cérebro 3D, com uma viagem pelas veias', 'dezembro de 2026', '3D'],
  ['vaivem', 'Vaivém', 'O Porto em 3D, com os autocarros em direto', 'dezembro de 2026', '3D'],
  ['roque', 'Roque', 'Clube de xadrez com torneios e um tabuleiro 3D', 'dezembro de 2026', '3D'],
  ['turno', 'Turno', 'Escalas para restaurantes, com trocas de turno e horas de descanso', 'dezembro de 2026', 'app'],
  ['lanternas', 'Lanternas', 'Aprender chinês, da primária à universidade, também sem rede', 'dezembro de 2026', 'app'],
  ['pulso', 'Pulso', 'Treinos em casa à medida, numa app que funciona sem rede', 'dezembro de 2026', 'app'],
  ['linha', 'Linha', 'Alfaiataria por medida, com um pano em 3D que cede ao rato', 'dezembro de 2026', '3D'],
  ['duelos', 'Duelos', 'Votações com dois tubos que enchem com os votos', 'novembro de 2026', 'app'],
  ['cume', 'Cume', 'Expedições de montanha, com a subida contada ao rolar', 'novembro de 2026', 'site'],
  ['zenite', 'Zénite', 'Planetário e observatório, com a Lua desta noite em 3D', 'novembro de 2026', '3D'],
  ['arriba', 'Arriba', 'Hotel em Sagres, com um quadro de chaves em 3D', 'novembro de 2026', '3D'],
  ['pilha', 'Pilha', 'Estúdio de marcas, com serviços em blocos para arrastar', 'novembro de 2026', 'site'],
  ['folego', 'Fôlego', 'Yoga e respiração, com uma luz líquida que respira', 'novembro de 2026', '3D'],
  ['amparo', 'Amparo', 'Doações entre pessoas, desenhadas como um talão', 'novembro de 2026', 'app'],
  ['freixo', 'Freixo de Espada à Cinta', 'Proposta de redesign do site de uma câmara municipal', 'novembro de 2026', 'site'],
  ['planta', 'Planta', 'Atelier de arquitetura, com a página inicial em forma de planta', 'novembro de 2026', 'site'],
  ['fechadura', 'Fechadura', 'Escape rooms no Porto, com um site que abre trancado', 'novembro de 2026', 'site'],
  ['bairro', 'Bairro', 'Estúdio de design, como um ambiente de trabalho antigo', 'novembro de 2026', 'site'],
  ['rotacao', 'Rotação', 'Loja de discos e salas de ensaio, com um gira-discos 3D', 'novembro de 2026', '3D'],
  ['cepa', 'Cepa', 'Garrafeira no Porto, desenhada como uma carta de vinhos', 'novembro de 2026', 'site'],
  ['lente', 'Lente Studio', 'Estúdio de fotografia, com galerias privadas para clientes', 'novembro de 2026', 'site'],
  ['mare', 'Maré', 'Casas de férias em Lagos, com reservas diretas', 'novembro de 2026', 'site'],
].map(([slug, nome, frase, quando, tipo]) => ({ slug, nome, frase, quando, tipo, url: PASTA + slug }));
export const site = (slug) => SITES.find((s) => s.slug === slug);
