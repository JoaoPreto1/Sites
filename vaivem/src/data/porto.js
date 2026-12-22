import fs from 'node:fs';
import { slug, palavras, LIGACAO } from '../utils/texto.js';

const cru = JSON.parse(fs.readFileSync(new URL('../../dados/porto.json', import.meta.url), 'utf8'));
const usados = new Set();

function slugUnico(nome, freguesia) {
  const base = slug(nome) || 'sem-nome';
  let s = base;
  if (usados.has(s) && freguesia) s = `${base}-${slug(freguesia.split(',')[0])}`;
  for (let n = 2; usados.has(s); n++) s = `${base}-${n}`;
  usados.add(s);
  return s;
}

const VIAS = [
  [/^(cicl(ovia|áve))/i, 'Ciclovia'], [/^escad/i, 'Escadas'], [/^(jardim|parque)/i, 'Caminho'],
  [/^avenida/i, 'Avenida'], [/^(praça|praceta)/i, 'Praça'], [/^largo/i, 'Largo'], [/^travessa/i, 'Travessa'],
  [/^(beco|viela)/i, 'Viela'], [/^calçada/i, 'Calçada'], [/^alameda/i, 'Alameda'], [/^(ponte|viaduto)/i, 'Ponte ou viaduto'],
  [/^(cais|passeio|esplanada)/i, 'Passeio'], [/^túnel/i, 'Túnel'], [/^rotunda/i, 'Rotunda'],
];
const tipoDeVia = (r) => VIAS.find(([re]) => re.test(r.n))?.[1] ?? (r.k === 'motorway' ? 'Via rápida' : 'Rua');

const indice = (o) => {
  const p = palavras(o.nome);
  return { ...o, todas: p, fortes: p.filter((x) => !LIGACAO.has(x)) };
};

// As maiores ficam primeiro, para ganharem o endereço curto quando há nomes repetidos
export const ruas = [...cru.ruas]
  .sort((a, b) => b.m - a.m)
  .map((r) => indice({ id: slugUnico(r.n, r.f[0]), classe: 'rua', nome: r.n, tipo: tipoDeVia(r), freguesias: r.f, metros: r.m, centro: r.c, via: r.k, linhas: r.g }));

usados.clear();
export const lugares = [...cru.lugares]
  .sort((a, b) => b.w - a.w)
  .map((l) => indice({ id: slugUnico(l.n, l.f), classe: 'lugar', nome: l.n, tipo: l.t, freguesias: l.f ? [l.f] : [], centro: l.c, conhecido: l.w === 1 }));

export const recolhido = cru.recolhido;
