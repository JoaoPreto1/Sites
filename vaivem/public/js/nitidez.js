// Num ecrã muito nítido, desenhar todos os pontos gasta bateria sem se notar. Começa no razoável e baixa se o aparelho não acompanhar.
/** O tempo do meio das últimas imagens. Muito aos solavancos sabe-se logo em 12; o resto precisa de 45. */
export function ritmo(tempos) {
  const n = tempos.length;
  if (n !== 12 && n < 45) return {};
  const meio = [...tempos].sort((a, b) => a - b)[n >> 1], grave = meio > 85;
  return n >= 45 || grave ? { meio, grave } : {};
}
export function nitidez(mapa, movel, aoLento = () => {}) {
  const maximo = Math.min(devicePixelRatio, movel ? 2 : 2.5), degraus = [maximo * (movel ? 0.8 : 1), maximo * (movel ? 0.66 : 0.8), maximo * (movel ? 0.55 : 0.64)].filter((v, i) => !i || v >= 0.9);
  let n = 0, leve = false, devagar = 0;
  // Um aparelho que ontem não acompanhou não precisa de o voltar a provar hoje
  try { n = Math.min(degraus.length - 1, +(movel ? localStorage : sessionStorage).getItem('vaivem:nitidez') || 0); } catch { /* começa no máximo */ }
  const qual = () => degraus[leve ? degraus.length - 1 : n];
  const por = () => { if (Math.abs(mapa.getPixelRatio() - qual()) > 0.01) mapa.setPixelRatio(qual()); };
  const lembrar = () => { try { (movel ? localStorage : sessionStorage).setItem('vaivem:nitidez', n); } catch { /* fica só nesta página */ } };
  por();
  // Enquanto a cidade se levanta, qualquer telemóvel anda aos solavancos: só se avalia depois
  let antes = 0, tempos = [], primeira = true, aberta = false;
  setTimeout(() => { aberta = true; }, 25_000);
  mapa.on('movestart', () => { primeira = true; });
  // Só conta enquanto a cidade se mexe: parada, o mapa desenha devagar de propósito
  mapa.on('render', () => {
    const agora = performance.now(), d = agora - antes;
    antes = agora;
    if (!aberta || !mapa.isMoving() || document.hidden || d > 3000) return;
    // A primeira imagem de cada gesto conta o tempo em que esteve parado
    if (primeira) { primeira = false; return; }
    tempos.push(d);
    const { meio, grave } = ritmo(tempos);
    if (!meio) return;
    tempos = [];
    if (grave) { n = degraus.length - 1; por(); lembrar(); return aoLento(); }
    // Já no mínimo e ainda aos solavancos: só tirando coisas da cidade
    if (meio > 34 && n === degraus.length - 1 && ++devagar === 2) aoLento();
    if (meio > 34 && n < degraus.length - 1) { n++; por(); lembrar(); }
  });
  return { aberto() { setTimeout(() => { aberta = true; }, 4000); }, degraus, qual, leve(v) { leve = v; por(); } };
}
