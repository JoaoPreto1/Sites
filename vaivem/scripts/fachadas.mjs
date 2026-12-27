// Fachadas vistas em fotografias, casa a casa: a cor da parede, a da telha quando não é a normal, e o desenho.
// Desenho: 1 varandas em todas as janelas, 2 sem varandas, 3 varandas e azulejo, 4 azulejo sem varandas.
// As plantas e a ordem são do OpenStreetMap. A cor é a da fotografia, por aproximação; algumas casas já podem ter sido pintadas.
export const FACHADAS = {
  /* Muro dos Bacalhoeiros, de poente para nascente. Fotografia de Diego Delso, 2012 (CC BY-SA 3.0) */
  226919054: ['#e4ddd2', 1], 226919058: ['#a39a8c', 1], 226919055: ['#b08d7f', 1], 226919057: ['#d9a93a', 1], 226919060: ['#dca83a', 1],
  226919063: ['#d3a093', 1], 226919056: ['#9d9a95', 3], 1079535128: ['#dcd5c7', 2], 1079535127: ['#e2ddd2', 1], 210565201: ['#b4c1dc', 3], 226918512: ['#e0b035', 1],
  /* Cais da Estiva. Fotografias de Diego Delso, 2012, e Jakub Hałun, 2025 (CC BY 4.0) */
  210555962: ['#f0eee8', 2], 210562942: ['#ddd9cd', 1], 1079535111: ['#45403f', 2], 1079535112: ['#cfc4ac', 1], 1079535115: ['#b5472f', 1], 1079535114: ['#e6e0d2', 1],
  1079535117: ['#d9ac4a', 1], 1079535113: ['#8f8a86', 1], 1079535116: ['#e1dccf', 1], 1079535110: ['#dcd6ca', 1], 210562941: ['#c9b98a', 1], 210559676: ['#d8b861', 1],
  1079535064: ['#bcb39d', 1], 210559679: ['#3a3f52', 1], 1079535063: ['#e2a9a6', 1], 210559674: ['#b9bfa0', 3], 210559678: ['#a9a3b8', 3], 210559675: ['#b7b6bf', 3],
  210559677: ['#e9e8e6', 1], 1079535048: ['#e3d09a', 3], 1079535049: ['#c4a19b', 1], 210558069: ['#f0c277', 2],
  /* Praça da Ribeira */
  210737726: ['#a9b0a0', 3], 481473700: ['#8b9cc0', 3], 210737714: ['#d9b765', 1], 210737722: ['#4f9184', 1], 210737733: ['#a93040', 2], 210737725: ['#e6e2da', 1], 210737731: ['#9b2f37', 2],
  /* Cais da Ribeira, por cima do muro */
  704953610: ['#96232d', 2], 459637349: ['#c9b782', 3], 704953603: ['#a27488', 1], 210549011: ['#dfbf62', 1], 704953602: ['#b9a7a2', 2], 459633866: ['#9c98a0', 3], 459633864: ['#dcc67a', 1],
  459637349: ['#5b5e6b', 2], 226828719: ['#5b5e6b', 2], 226828727: ['#d8c47c', 4], 226828689: ['#dccb93', 1], 226828718: ['#cfae5a', 1], 226828721: ['#aeb4b4', 1],
  704953599: ['#8fa0b5', 1], 704953600: ['#cbb98c', 1], 704953597: ['#dcd3bd', 1], 210736439: ['#d2b25c', 1], 210736440: ['#a4b0ba', 1], 210736437: ['#c98f45', 1], 210736434: ['#93a2b3', 1],
  210732422: ['#dcb04a', 2], 210732415: ['#dcb04a', 2], 210732426: ['#dcb04a', 2], 210732424: ['#dcb04a', 2], 210732420: ['#dcb04a', 2],
  210732425: ['#99383a', 2], 210732407: ['#e0b64f', 2], 210732406: ['#e0b64f', 2], 210732418: ['#e0b64f', 2], 210732421: ['#e0b64f', 2], 210732405: ['#99383a', 2], 210732408: ['#e0b64f', 2],
  210732416: ['#b0a59b', 1], 210732412: ['#a89c94', 1], 704953589: ['#a79d92', 1], 210732410: ['#8f877f', 1], 704953590: ['#7c3b3a', 1], 210732414: ['#9c2f2f', 1], 210732413: ['#7d83a6', 1], 210732427: ['#7d83a6', 1],
  1079535160: ['#a9b79a', 2], 210547636: ['#d9ac4c', 2],
  /* Rua das Flores: museu e casas junto à igreja da Misericórdia. Fotografias da Wikimedia Commons, 2015 e 2020 (CC BY-SA 4.0) */
  210912343: ['#c3dcc8', 2], 210912318: ['#d9a55e', 1], 473893078: ['#b9bdcc', 3], 210584504: ['#c97f72', 1],
  /* Rua de Santa Catarina: o prédio turquesa, o vizinho, o Majestic e o gaveto vermelho. Wikimedia Commons, 2026 (CC0) */
  223618875: ['#4fa9a6', 1], 707420051: ['#a08d7f', 1], 223619900: ['#eceae6', 1], 365042798: ['#eceae6', 1], 223619898: ['#e4e0d8', 1], 213580066: ['#c4574c', 1], 707420053: ['#c4574c', 1],
};
// Nas outras casas destas duas ruas as fotografias só mostram o tom geral: a cor sai dos tons que lá se veem, sempre igual para cada casa.
export const RUAS = [
  { nome: 'Rua das Flores', entre: [41.1410, 41.1460], tons: ['#d8cdb4', '#cbbd9d', '#d9c58e', '#c9c6bd', '#b9bdc6', '#d6b27a', '#e6e1d5', '#b8a992'], desenhos: [1, 1, 3, 1, 3] },
  { nome: 'Rua de Santa Catarina', entre: [41.1455, 41.1512], tons: ['#e6e0d2', '#d8cfbd', '#cfc3a6', '#c2bcb2', '#e9e6de', '#d5bd86', '#b7bfc4', '#b9a08c'], desenhos: [1, 1, 2, 1, 3] },
];
