// Num ecrã muito nítido, desenhar todos os pontos gasta bateria sem se notar. Começa no razoável e baixa se o aparelho não acompanhar.
export function nitidez(mapa, movel) {
  const maximo = Math.min(devicePixelRatio, movel ? 2 : 2.5), degraus = [maximo * (movel ? 0.8 : 1), maximo * (movel ? 0.66 : 0.8), maximo * (movel ? 0.55 : 0.64)].filter((v, i) => !i || v >= 0.9);
  let n = 0;
  try { n = Math.min(degraus.length - 1, +sessionStorage.getItem('vaivem:nitidez') || 0); } catch { /* começa no máximo */ }
  const por = () => { if (Math.abs(mapa.getPixelRatio() - degraus[n]) > 0.01) mapa.setPixelRatio(degraus[n]); };
  por();
  let antes = 0, tempos = [];
  // Só conta enquanto a cidade se mexe: parada, o mapa desenha devagar de propósito
  mapa.on('render', () => {
    const agora = performance.now(), d = agora - antes;
    antes = agora;
    if (!mapa.isMoving() || document.hidden || d > 400) return;
    tempos.push(d);
    if (tempos.length < 45) return;
    const meio = tempos.sort((a, b) => a - b)[22];
    tempos = [];
    if (meio > 34 && n < degraus.length - 1) { n++; por(); try { sessionStorage.setItem('vaivem:nitidez', n); } catch { /* fica só nesta página */ } }
  });
  return { degraus, qual: () => degraus[n] };
}
