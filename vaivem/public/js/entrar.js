// Cada coisa nova só entra na cena depois de a placa gráfica ter o desenho dela pronto. Antes, a página parava à espera.
const ESPERA = 3000;

/** Faz as cenas aceitar coisas novas sem parar a página. `preparar` chama-se a cada imagem, antes de o mapa se desenhar. */
export function entradas(cenas, redesenhar) {
  const porPreparar = new Map(), fora = new Map();
  const temDesenho = (o) => { let ha = false; o.traverse((x) => { ha ||= !!x.material; }); return ha; };
  let ligado = false;
  for (const cena of cenas) {
    const por = cena.add.bind(cena), tirar = cena.remove.bind(cena);
    fora.set(cena, por);
    cena.add = (...lista) => {
      for (const o of lista) { if (ligado && temDesenho(o)) porPreparar.set(o, { cena, voltas: 0 }); else por(o); }
      if (porPreparar.size) redesenhar();
      return cena;
    };
    cena.remove = (...lista) => { for (const o of lista) if (!porPreparar.delete(o)) tirar(o); return cena; };
  }
  const entra = (o, q) => { if (porPreparar.get(o) !== q) return; porPreparar.delete(o); fora.get(q.cena)(o); redesenhar(); };
  return {
    ligar() { ligado = true; },
    preparar(r3, camara) {
      for (const [o, q] of porPreparar) {
        // Espera duas imagens: é nelas que cada coisa recebe as cores, e isso muda o desenho
        if (++q.voltas < 3) redesenhar();
        if (q.voltas !== 3) continue;
        const pronto = () => entra(o, q);
        r3.compileAsync(o, camara, q.cena).then(pronto, pronto); setTimeout(pronto, ESPERA);
      }
    },
  };
}
