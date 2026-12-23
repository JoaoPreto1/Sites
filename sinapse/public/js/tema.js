// Guarda o modo e diz ao servidor qual é, para a próxima página já sair certa.
export function guardarModo(modo) {
  document.cookie = `modo=${modo}; path=/; max-age=31536000; samesite=lax`;
}
export function aplicarModo(modo) {
  document.body.dataset.modo = modo;
  for (const e of document.querySelectorAll('.tinta')) delete e.dataset.modo;
  document.getElementById('outro-modo').textContent = modo === 'fios' ? 'vidro' : 'fios';
  document.querySelector('meta[name="theme-color"]').content = modo === 'fios' ? '#000000' : '#ffc21a';
}
export const outroModo = () => (document.body.dataset.modo === 'fios' ? 'vidro' : 'fios');
