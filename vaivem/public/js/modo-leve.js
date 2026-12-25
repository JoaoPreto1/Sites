// Modo leve: tira da cidade o que é só enfeite, para o telemóvel andar mais solto e gastar menos.
const CHAVE = 'vaivem:leve', LENTO = 'vaivem:lento', SEMANA = 7 * 864e5;
/** Liga-se à mão, ou sozinho com pouca bateria ou quando o aparelho não acompanha. A escolha da pessoa manda sempre. */
export function modoLeve({ caixa, nota, aoMudar }) {
  let escolha = null, ligado = false;
  try { escolha = localStorage.getItem(CHAVE); } catch { /* sem memória */ }
  const por = (v, porque = '') => { nota.textContent = porque; if (v === ligado) return; ligado = caixa.checked = v; aoMudar(v); };
  const sozinho = (porque) => { if (escolha === null && !ligado) por(true, porque); };
  caixa.onchange = () => { escolha = caixa.checked ? '1' : '0'; try { localStorage.setItem(CHAVE, escolha); } catch { /* vale até fechar a página */ } por(caixa.checked); };
  if (escolha === '1') por(true);
  // Se há pouco tempo não acompanhou, abre logo leve em vez de voltar a travar; passada uma semana, tenta outra vez
  try { if (Date.now() - localStorage.getItem(LENTO) < SEMANA) sozinho('Liguei-o porque da última vez o mapa andou devagar.'); } catch { /* sem memória */ }
  navigator.getBattery?.().then((b) => { const ver = () => { if (b.level <= 0.2 && !b.charging) sozinho('Liguei-o porque tens pouca bateria.'); }; ver(); b.addEventListener('levelchange', ver); }).catch(() => {});
  return { get ligado() { return ligado; }, lento() { try { localStorage.setItem(LENTO, Date.now()); } catch { /* vale até fechar a página */ } sozinho('Liguei-o porque o mapa estava a andar devagar.'); } };
}
