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

// As estátuas, os bustos, as esculturas e as fontes vêm à parte. Entram no fim, para os outros sítios não mudarem de endereço
const arte = JSON.parse(fs.readFileSync(new URL('../../dados/esculturas.json', import.meta.url), 'utf8')).lista;
const perto = (a, b) => Math.hypot((a[0] - b[0]) * 83830, (a[1] - b[1]) * 111195) < 60;
for (const { n, t, c, a, d } of arte) {
  const mais = { ...(a && { autor: a }), ...(d && { feito: d }) }, ja = lugares.find((l) => l.tipo === 'Monumento' && slug(l.nome) === slug(n) && perto(l.centro, c));
  if (ja) Object.assign(ja, mais, { tipo: t });
  else lugares.push(indice({ id: slugUnico(n), classe: 'lugar', nome: n, tipo: t, freguesias: [], centro: c, conhecido: false, ...mais }));
}

// O dia a dia: supermercados, shoppings, farmácias, casas de banho e bebedouros
const dia = JSON.parse(fs.readFileSync(new URL('../../dados/diaadia.json', import.meta.url), 'utf8')).lista, shoppings = dia.filter((o) => o.t === 'Centro comercial');
// Algumas lojas vinham como centro comercial: só o são as que o mapa marca assim
for (const l of lugares) if (l.tipo === 'Centro comercial') {
  const s = shoppings.find((o) => o.n === l.nome && perto(l.centro, o.c));
  if (!s) l.tipo = /^livraria/i.test(l.nome) ? 'Livraria' : /^mercado/i.test(l.nome) ? 'Mercado' : 'Loja';
  else if (s.h) l.horario = s.h;
}
for (const { n, t, c, h, r, f, paga, rodas } of dia) if (t !== 'Centro comercial') lugares.push(indice({ id: slugUnico(n), classe: 'lugar', nome: n, tipo: t, freguesias: f ? [f] : [], centro: c, conhecido: false, ...(h && { horario: h }), ...(r && { morada: r }), ...(paga !== undefined && { paga }), ...(rodas !== undefined && { rodas }) }));

// Números de porta de cada rua, por ordem
export const portas = JSON.parse(fs.readFileSync(new URL('../../dados/portas.json', import.meta.url), 'utf8')).portas;

export const recolhido = cru.recolhido;
