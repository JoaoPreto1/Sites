// Onde estás: pede autorização, mostra o ponto com a margem de erro e acompanha-te enquanto andas.
// A posição fica no aparelho: o servidor nunca a recebe.
const ZONA = (c) => c.longitude > -8.78 && c.longitude < -8.44 && c.latitude > 41.07 && c.latitude < 41.27, CHAVE = 'vaivem:posicao';
const lembrar = (v) => { try { localStorage.setItem(CHAVE, v); } catch { /* vale até fechar a página */ } }, lembrado = () => { try { return localStorage.getItem(CHAVE); } catch { return null; } };
const PORQUE = { 1: 'O browser não tem autorização para ver a tua posição. Toca no cadeado ao lado do endereço, ou abre as definições da app no telemóvel, e permite a localização.', 2: 'O aparelho não conseguiu saber onde estás. Vê se a localização está ligada.', 3: 'Está a demorar a saber onde estás. Tenta outra vez perto de uma janela ou na rua.' };

export function posicao({ pegar, botao, convite, dizer, mover, livre }) {
  let guarda = null, ultima = null, ponto = null, roda = null, seguindo = false, mapa = null, esperas = [], ligado = false;
  const estado = () => { botao.setAttribute('aria-pressed', seguindo); botao.classList.toggle('ligado', ligado); };
  const centro = () => [ultima.longitude, ultima.latitude];
  const tamanho = () => { if (!roda) return; const m = (40075016 * Math.cos((ultima.latitude * Math.PI) / 180)) / (512 * 2 ** mapa.getZoom()), d = Math.min(1600, (ultima.accuracy * 2) / m), e = roda.getElement(); e.style.width = e.style.height = `${d}px`; e.hidden = d < 34; };
  async function mostrar() {
    const { mapa: m, ml } = await pegar();
    if (!ultima) return;
    if (!mapa) { mapa = m; mapa.on('zoom', tamanho); mapa.on('dragstart', () => { if (seguindo) { seguindo = false; estado(); } }); }
    if (!ponto) {
      const feito = (c) => Object.assign(document.createElement('div'), { className: c });
      roda = new ml.Marker({ element: feito('eu-erro'), pitchAlignment: 'map' }).setLngLat(centro()).addTo(mapa);
      ponto = new ml.Marker({ element: feito('eu') }).setLngLat(centro()).addTo(mapa);
    }
    ponto.setLngLat(centro()); roda.setLngLat(centro()); tamanho();
  }
  function chegou({ coords }) {
    const nova = !ultima;
    if (!ZONA(coords)) { desligar(); return falhou({ message: 'Estás fora da zona do mapa, que só mostra o Porto e à volta.' }); }
    ultima = coords; ligado = true; lembrar('sim'); estado();
    mostrar().then(() => { if (seguindo && !nova && livre() && !mapa.isMoving()) mapa.easeTo({ center: centro(), duration: 900 }); });
    for (const [ok] of esperas) ok(centro());
    esperas = [];
  }
  function falhou(e) {
    // Já se sabe onde está: um falhanço pelo meio não apaga o ponto
    if (ultima && e.code !== 1) return;
    if (e.code === 1) desligar();
    const erro = new Error(PORQUE[e.code] ?? e.message);
    for (const [, mal] of esperas) mal(erro);
    esperas = [];
  }
  function ligar() {
    if (guarda !== null) return;
    // Primeiro uma posição rápida pelas redes, depois a do GPS, que demora mais
    navigator.geolocation.getCurrentPosition(chegou, () => {}, { enableHighAccuracy: false, timeout: 8000, maximumAge: 120_000 });
    guarda = navigator.geolocation.watchPosition(chegou, falhou, { enableHighAccuracy: true, timeout: 25_000, maximumAge: 4000 });
  }
  function desligar() {
    if (guarda !== null) navigator.geolocation.clearWatch(guarda);
    guarda = null; ligado = seguindo = false; ultima = null;
    ponto?.remove(); roda?.remove(); ponto = roda = null; estado();
  }
  /** A posição neste momento; pede autorização se ainda não a tiver. */
  function agora() {
    if (!isSecureContext) return Promise.reject(new Error('Neste endereço o browser não deixa ver a posição: tem de começar por https.'));
    if (!navigator.geolocation) return Promise.reject(new Error('Este browser não sabe dizer onde estás.'));
    convite.hidden = true;
    if (ultima) return Promise.resolve(centro());
    dizer('À procura da tua posição…');
    return new Promise((ok, mal) => { esperas.push([(c) => { dizer(); ok(c); }, mal]); ligar(); });
  }
  async function ir() { try { const c = await agora(); seguindo = true; estado(); await pegar(); mover({ center: c, zoom: Math.max(16.4, mapa?.getZoom() ?? 0), pitch: 50 }); } catch (e) { dizer(e.message); } }
  botao.onclick = () => { if (seguindo) { desligar(); lembrar('nao'); dizer('Deixei de mostrar onde estás.'); } else ir(); };
  convite.querySelector('[data-sim]').onclick = ir;
  convite.querySelector('[data-nao]').onclick = () => { convite.hidden = true; lembrar('nao'); botao.focus({ preventScroll: true }); };
  // Com o ecrã apagado não vale a pena gastar bateria
  document.addEventListener('visibilitychange', () => { if (document.hidden && guarda !== null) { navigator.geolocation.clearWatch(guarda); guarda = null; } else if (!document.hidden && ligado) ligar(); });
  /** Ao abrir: quem já autorizou vê logo o ponto; num telemóvel, a quem nunca respondeu pergunta-se uma vez. */
  async function comecar({ movel, voar }) {
    if (!isSecureContext || !navigator.geolocation || lembrado() === 'nao') return;
    const p = await navigator.permissions?.query({ name: 'geolocation' }).catch(() => null);
    if (p?.state === 'granted') { if (voar) await ir(); else await agora().catch(() => dizer()); } else if (movel && p?.state !== 'denied') convite.hidden = false;
  }
  return { agora, comecar, qual: () => (ultima ? centro() : null) };
}
