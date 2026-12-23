import { ficha } from './mapa.service.js';
import { fichaParagem, fichaLinha, proximos } from './paragens.service.js';
import { fichaEstacao, fichaMetro, proximosMetro } from './metro.service.js';
import { fichaGare, fichaComboios, proximosComboios } from './comboios.service.js';
import { historiaPorId } from '../data/historia.js';

/** A ficha de qualquer coisa que se abre no painel. */
export async function fichaDe(classe, id) {
  if (!/^[a-z0-9-]{1,120}$/.test(id)) return null;
  if (classe === 'rua' || classe === 'lugar' || classe === 'porta') return ficha(classe, id);
  if (classe === 'metro') return fichaMetro(id);
  if (classe === 'estacao') { const e = fichaEstacao(id); return e && { ...e, ...proximosMetro(id) }; }
  if (classe === 'comboio') return fichaComboios(id);
  if (classe === 'gare') { const g = fichaGare(id); return g && { ...g, ...proximosComboios(id) }; }
  if (classe === 'linha') return fichaLinha(id);
  if (classe === 'historia') { const h = historiaPorId.get(id); return h ? { ...h, classe } : null; }
  if (classe === 'paragem') { const p = fichaParagem(id); return p && { ...p, ...(await proximos(id)) }; }
  return null;
}
