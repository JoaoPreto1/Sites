// Separadores acessíveis: clique ou setas esquerda/direita, Home e End. O separador aberto fica no endereço (#…)
export function separadores(raiz, { aoMudar } = {}) {
  const lista = raiz.querySelector('[role=tablist]');
  if (!lista) return;
  const tabs = [...lista.querySelectorAll('[role=tab]')];
  const abrir = (tab, foco = true) => {
    for (const t of tabs) {
      const ativo = t === tab;
      t.setAttribute('aria-selected', String(ativo));
      t.tabIndex = ativo ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !ativo;
    }
    if (foco) tab.focus();
    history.replaceState(null, '', `#${tab.id.replace('sep-', '')}`);
    aoMudar?.(tab.id.replace('sep-', ''));
  };
  lista.addEventListener('click', (e) => {
    const t = e.target.closest('[role=tab]');
    if (t) abrir(t);
  });
  lista.addEventListener('keydown', (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const alvo = { ArrowRight: tabs[(i + 1) % tabs.length], ArrowLeft: tabs[(i - 1 + tabs.length) % tabs.length], Home: tabs[0], End: tabs.at(-1) }[e.key];
    if (alvo) {
      e.preventDefault();
      abrir(alvo);
    }
  });
  const inicial = tabs.find((t) => t.id === `sep-${location.hash.slice(1)}`);
  if (inicial) abrir(inicial, false);
  return { abrir: (k) => abrir(tabs.find((t) => t.id === `sep-${k}`)) };
}
