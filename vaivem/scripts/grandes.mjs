// Edifícios que não são casas nem prédios: shoppings, hospitais, torres e outros que se conhecem de longe.
// A chave é a identificação no OpenStreetMap. k: tipo de fachada; alto em metros; cor da parede; marca: cor da faixa e do letreiro.
export const [LOJA, VIDRACA, FITAS, PARQUE, CHAPA, VARANDAS, PASTILHA] = [9, 10, 11, 12, 13, 14, 15];
export const GRANDES = {
  r16708133: { k: LOJA, alto: 15, cor: '#d9cfbd', marca: '#b4312c', letreiro: 'NorteShopping', lugares: true },
  w487686305: { k: LOJA, alto: 15, cor: '#e0c49c', marca: '#c2571f', letreiro: 'GaiaShopping' },
  w263679031: { k: LOJA, alto: 17, cor: '#c67a55', marca: '#8c3f28', letreiro: 'ArrábidaShopping', vidro: ['w1530575821'], altos: ['w1530575824', 'w1530575825', 'w1530575826', 'w1530575829'] },
  w106466605: { k: LOJA, alto: 15, cor: '#d8d3c6', marca: '#2f7f79', letreiro: 'Parque Nascente' },
  w36411085: { k: LOJA, alto: 21, cor: '#d3d1cb', marca: '#4b5a63', letreiro: 'Alameda Shop & Spot', obra: 'oval' },
  w571755517: { k: FITAS, alto: 15, cor: '#b89f84', marca: '#7b3f2c', letreiro: 'Brasília' },
  w337413389: { k: FITAS, alto: 18, cor: '#d2ad99', marca: '#8b4b45', letreiro: 'Shopping Cidade do Porto' },
  w99238812: { k: LOJA, alto: 12, cor: '#d5d8cc', marca: '#4c7a4a', letreiro: 'Gaia Jardim' },
  w440117110: { k: LOJA, alto: 9, cor: '#e3e1da', marca: '#38658c', letreiro: 'Campus São João' },
  w54369569: { k: VIDRACA, alto: 37, cor: '#35b493', marca: '#0f8a4a', letreiro: 'El Corte Inglés', obra: 'corte' },
  w128248156: { k: FITAS, alto: 8, cor: '#d2bd94', marca: '#8a6d3a', letreiro: 'Mercado Bom Sucesso', obra: 'bomsucesso' },
  w228886730: { k: VIDRACA, alto: 24, cor: '#9fb8c0' },
  r6547280: { k: PASTILHA, alto: 28, cor: '#e2cfbb', marca: '#4c5b66', letreiro: 'Hospital de São João' },
  w128828724: { k: PARQUE, alto: 28, cor: '#cfcac0', obra: 'silo' },
  w1224989183: { k: PARQUE, alto: 10, cor: '#cbc8c0' },
  w1224989238: { k: LOJA, alto: 12, cor: '#d6cdbb' },
  w972835112: { k: VIDRACA, alto: 30, cor: '#5e7078', obra: 'cruzeiros' },
  // Rampas brancas do terminal
  w972835118: { k: 5, cor: '#f1efe8', teto: '#e4e1d8' }, w972835113: { k: 5, cor: '#f1efe8', teto: '#e4e1d8' }, w972835114: { k: 5, cor: '#f1efe8', teto: '#e4e1d8' },
  w227716463: { k: 3, alto: 18, cor: '#d2c7ae', obra: 'marques' },
  w332930928: { k: FITAS, alto: 6, cor: '#ece8de', obra: 'planetario' },
  r19377849: { k: PARQUE, alto: 8.5, cor: '#d5d2ca', relva: true },
  r18347138: { k: FITAS, alto: 62, cor: '#8f8b84' },
  w1019590415: { k: VIDRACA, cor: '#8a7462' },
  w1228509541: { k: VIDRACA, cor: '#7d95a3' },
};
// Lojas grandes que têm sempre a mesma cor
const MARCAS = [[/continente/i, '#d6202a'], [/pingo doce/i, '#3d8b37'], [/lidl/i, '#0b57a4'], [/mercadona/i, '#0a7a48'], [/auchan|jumbo/i, '#d9232e'], [/aldi/i, '#10366f'], [/minipre|dia\b/i, '#d3222a'], [/intermarch/i, '#d7282f'], [/leroy/i, '#5a9a2b'], [/brico/i, '#c8322b'], [/conforama/i, '#d3202b'], [/spar/i, '#1c7a43'], [/makro/i, '#1c3f7c']];
const LOJAS = /^(supermarket|mall|department_store|doityourself|trade|furniture|electronics|variety_store|wholesale|toys|sports)$/;
/** Que fachada tem um edifício, quando não chega chamar-lhe casa ou prédio. `mapa` são as lojas que estão lá dentro. */
export function moderno(t, { k, s, andares, sorte, dentro, caves, telha, centro }) {
  const e = t['building:part'] && !/^(yes|public)$/.test(t['building:part']) ? t['building:part'] : t.building ?? '', loja = LOJAS.test(t.shop ?? '') ? t.name ?? '' : s > 380 && (andares ?? (centro ? 9 : 1)) < 4 ? dentro : null;
  if (telha || t.heritage || t.historic || k === 3 || k === 7 || k === 8 || caves) return null;
  if (loja !== null && loja !== undefined && s > 380) { const m = MARCAS.find(([r]) => r.test(loja)); return { k: LOJA, marca: m?.[1] ?? '#5b6670', letreiro: loja.length < 26 ? loja : '' }; }
  if (/^(car|car_repair)$/.test(t.shop ?? '') && s > 500) return { k: VIDRACA, marca: '#39424a', letreiro: (t.name ?? '').length < 26 ? t.name : '' };
  if (/parking/.test(e) || (t.amenity === 'parking' && t.building)) return { k: PARQUE };
  if (e === 'greenhouse') return { k: VIDRACA, estufa: true };
  if (/hospital|clinic/.test(`${e} ${t.amenity ?? ''}`) && s > 350) return { k: FITAS };
  if (/^(office|commercial)$/.test(e) && (andares ?? 0) >= 4) return { k: sorte < 0.65 ? VIDRACA : FITAS };
  if (/industrial|warehouse|hangar|manufacture/.test(e) && s > 260) return { k: CHAPA };
  if (k > 1) return null;
  if ((andares ?? 0) >= 7) return { k: sorte < 0.6 ? VARANDAS : PASTILHA };
  if ((andares ?? 0) >= 4 && k === 1) return { k: sorte < 0.35 ? VARANDAS : sorte < 0.7 ? PASTILHA : 1 };
  return null;
}
