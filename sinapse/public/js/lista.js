import { aplicarModo, guardarModo, outroModo } from './tema.js';

document.getElementById('trocar').addEventListener('click', () => {
  const modo = outroModo();
  aplicarModo(modo);
  guardarModo(modo);
});
