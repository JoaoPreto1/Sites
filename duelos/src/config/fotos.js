// Fotografias do Wikimedia Commons, todas com licença livre. O crédito aparece junto de cada foto e no rodapé.
// "foco" diz onde fica o centro do recorte na vertical (0 = topo, 0.5 = meio).
export const FOTOS = {
  messi: {
    ficheiro: 'Lionel-Messi-Argentina-2022-FIFA-World-Cup_sharpness.jpg',
    autor: 'Hossein Zohrevand',
    licenca: 'CC BY 4.0',
    alt: 'Lionel Messi com a camisola 10 da Argentina, no Mundial de 2022',
    foco: 0.2,
  },
  ronaldo: {
    ficheiro: 'Cristiano_Ronaldo_with_Al_Nassr,_19_September_2023_-_83.jpg',
    autor: 'Mehrdad Esfahani',
    licenca: 'CC BY 4.0',
    alt: 'Cristiano Ronaldo a correr em campo, de equipamento azul-escuro',
    foco: 0.25,
  },
  federer: {
    ficheiro: 'Roger_Federer_2012_Doha.jpg',
    autor: 'Doha Stadium Plus Qatar',
    licenca: 'CC BY 2.0',
    alt: 'Roger Federer num torneio de ténis em Doha, em 2012',
    foco: 0.3,
  },
  nadal: {
    ficheiro: 'Rafael_Nadal_French_Open_2017.jpg',
    autor: 'François Goglins',
    licenca: 'CC BY-SA 4.0',
    alt: 'Rafael Nadal em Roland Garros, em 2017',
    foco: 0.3,
  },
  francesinha: {
    ficheiro: 'Francesinha_in_Porto.jpg',
    autor: 'Jaherrero',
    licenca: 'CC BY-SA 4.0',
    alt: 'Francesinha num prato fundo, coberta de molho, no Porto',
    foco: 0.45,
  },
  bifana: {
    ficheiro: 'Porto-style_Bifana_sandwich.jpg',
    autor: 'Siliconred',
    licenca: 'CC BY-SA 4.0',
    alt: 'Bifana no pão, com carne de porco às tiras, num prato',
    foco: 0.6,
  },
  nata: {
    ficheiro: 'Pastel_de_nata_(18616473070).jpg',
    autor: 'fw42',
    licenca: 'CC BY 2.0',
    alt: 'Pastéis de nata acabados de sair do forno',
    foco: 0.5,
  },
  berlim: {
    ficheiro: 'Bola_de_Berlim.jpg',
    autor: 'mapa mundi',
    licenca: 'CC BY-SA 2.0',
    alt: 'Bola de Berlim recheada de creme, polvilhada com açúcar',
    foco: 0.5,
  },
  sardinha: {
    ficheiro: 'Sardinhas_assadas.jpg',
    autor: 'Duarte Briz',
    licenca: 'CC BY-SA 4.0',
    alt: 'Sardinhas assadas no prato',
    foco: 0.5,
  },
  bacalhau: {
    ficheiro: 'Bacalhau_com_natas.jpg',
    autor: 'Fpenteado',
    licenca: 'CC0',
    alt: 'Bacalhau com natas gratinado num tabuleiro',
    foco: 0.5,
  },
};

// Recorte 4:5 (retrato). Larguras geradas: 320, 480, 800 e 1200 px (só até à largura do original)
export const LARGURAS = [320, 480, 800, 1200];
export const fotoExiste = (nome) => Object.hasOwn(FOTOS, nome);
export const creditoFoto = (nome) => {
  const f = FOTOS[nome];
  return f ? `${f.autor}, ${f.licenca}, Wikimedia Commons` : '';
};
