// Modo só transportes: mapa plano, sem casas nem relevo. Abre mais depressa e gasta menos bateria.
const CHAVE = 'vaivem:so-transportes', ESCONDER = ['encostas', 'casas', 'historia', 'telhados', 'caminhos'];
export const lembrado = () => { try { return localStorage.getItem(CHAVE) === '1'; } catch { return false; } };
export function soTransportes({ mapa, caixa, monumentos, luz, aoMudar }) {
  let ligado = false;
  const antes = {};
  function por(v, { guardar = true, mexer = true } = {}) {
    if (v === ligado) return;
    ligado = caixa.checked = v;
    if (guardar) try { localStorage.setItem(CHAVE, v ? '1' : '0'); } catch { /* vale até fechar a página */ }
    document.body.classList.toggle('so-transportes', v);
    const camadas = [...ESCONDER, ...mapa.getStyle().layers.filter((l) => l.source === 'pormenor').map((l) => l.id)];
    for (const c of camadas) if (mapa.getLayer(c)) {
      if (v) antes[c] = mapa.getLayoutProperty(c, 'visibility') ?? 'visible';
      mapa.setLayoutProperty(c, 'visibility', v ? 'none' : antes[c] ?? 'visible');
    }
    // Sem casas há espaço para as paragens aparecerem mais cedo
    mapa.setLayerZoomRange('paragens', v ? 13.6 : 15, 24); mapa.setLayerZoomRange('paragens-nomes', v ? 15.6 : 16.4, 24);
    if (v) { mapa.jumpTo({ pitch: 0, bearing: 0 }); mapa.setMaxPitch(0); } else mapa.setMaxPitch(78);
    luz.plano(v); monumentos.plano(v);
    if (!v && mexer) mapa.easeTo({ pitch: 50, duration: 700 });
    aoMudar(v);
  }
  caixa.onchange = () => por(caixa.checked);
  return { por, get ligado() { return ligado; } };
}
