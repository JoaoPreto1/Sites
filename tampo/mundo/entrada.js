import { entrar, parar } from './motor/arranque.js';
import { montar } from './cena/mundo.js';

export const abrirMundo = (canvas, painel, dados, op) => entrar(canvas, painel, dados, montar, op);
export { parar };
