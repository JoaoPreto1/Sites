import { entrarNivel } from './gravacao.js';
import * as um from './nivel1.js';
import { correr } from './nivel.js';
import { caves } from './caves.js';
import { cemiterio } from './cemiterio.js';

// Um motor, três níveis. O primeiro tem regras só dele; o segundo e o terceiro partilham nivel.js
export const iniciar = ({ nivel = 1, ...o }) => { entrarNivel(nivel); return nivel === 1 ? um.iniciar(o) : correr(nivel === 2 ? caves : cemiterio, o); };
