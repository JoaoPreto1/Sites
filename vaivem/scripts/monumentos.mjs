// Constrói os monumentos uma vez e grava-os prontos em dados/monumentos/, para o telemóvel não ter de os montar.
// Cada obra é um ficheiro com os seus triângulos já juntos por material; o indice.json diz onde fica e que materiais usa.
// Correr outra vez sempre que se mexer em scripts/monumentos/.
import fs from 'node:fs';
import zlib from 'node:zlib';
import { createHash } from 'node:crypto';
import * as T from 'three';
import { ferramentas, cidade } from './monumentos/cidade.js';
import { antigos } from './monumentos/antigos.js';
import { marques } from './monumentos/marques.js';
import { covelo } from './monumentos/covelo.js';
import { xz } from '../public/js/metrico.js';

const mat = (cor, { side = T.FrontSide, ...extra } = {}) => Object.assign(new T.MeshLambertMaterial({ color: cor, side, ...(({ pintura, ...x }) => x)(extra) }), { receita: { cor, ...(side === T.DoubleSide && { dois: 1 }), ...extra } });
let grupo;
const obras = [], obra = (id, f) => { grupo = new T.Group(); f(); obras.push([id, grupo]); };
const uso = { T, mat, xz, obra, onde: () => grupo };
Object.assign(uso, ferramentas(uso));
cidade(uso); antigos(uso);
marques(uso, JSON.parse(fs.readFileSync(new URL('../dados/pormenor.json', import.meta.url))).objetos);
covelo(uso, JSON.parse(fs.readFileSync(new URL('./covelo.json', import.meta.url))).objetos);

const receitas = [], qualReceita = (m) => { const k = JSON.stringify(m.receita), i = receitas.indexOf(k); return i < 0 ? receitas.push(k) - 1 : i; };
const pasta = new URL('../dados/monumentos/', import.meta.url), indice = {};
let total = 0, vertices = 0, peso = 0;
// Guardar só a diferença para o anterior, eixo a eixo e byte a byte, comprime muito melhor
const seguido = (a, largura, passo = 1) => { const n = a.length / passo, b = Buffer.alloc(a.length * largura); for (let e = 0; e < passo; e++) { let u = 0; for (let i = 0; i < n; i++) { const v = a[i * passo + e], d = (v - u) >>> 0; u = v; for (let k = 0; k < largura; k++) b[(e * largura + k) * n + i] = (d >>> (8 * k)) & 255; } } return b; };
fs.rmSync(pasta, { recursive: true, force: true }); fs.mkdirSync(pasta);
for (const [id, g] of obras) {
  g.updateMatrixWorld(true);
  const por = new Map();
  g.traverse((o) => { if (o.isMesh) { const r = qualReceita(o.material); por.has(r) ? por.get(r).push(o) : por.set(r, [o]); } });
  const caixa = new T.Box3().setFromObject(g), c = caixa.getCenter(new T.Vector3()), t = caixa.getSize(new T.Vector3());
  // Cada coordenada cabe em 16 bits: num monumento de 400 m, o erro fica abaixo de um centímetro
  const passo = Math.max(t.x, t.y, t.z, 1) / 2 / 32767, malhas = [], partes = [];
  for (const [r, l] of por) {
    const comUv = !!JSON.parse(receitas[r]).pintura, sitios = new Map(), pos = [], nor = [], uv = [], ind = [], v = new T.Vector3();
    for (const o of l) {
      const x = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld), p = x.attributes.position, n = x.attributes.normal, u = x.attributes.uv;
      for (let i = 0; i < p.count; i += 3) {
        const tres = [0, 1, 2].map((k) => {
          const a = [(p.getX(i + k) - c.x) / passo, (p.getY(i + k) - c.y) / passo, (p.getZ(i + k) - c.z) / passo].map(Math.round);
          v.fromBufferAttribute(n, i + k).normalize();
          const b = [v.x, v.y, v.z].map((q) => Math.round(q * 127)), w = comUv ? [u.getX(i + k), u.getY(i + k)] : [], chave = [...a, ...b, ...w].join();
          let q = sitios.get(chave);
          if (q === undefined) { q = pos.length / 3; sitios.set(chave, q); pos.push(...a); nor.push(...b); uv.push(...w); }
          return q;
        });
        // Triângulos sem área não se veem
        const [a, b, d] = tres.map((q) => pos.slice(q * 3, q * 3 + 3).join());
        if (a !== b && b !== d && a !== d) ind.push(...tres);
      }
    }
    total += ind.length / 3; vertices += pos.length / 3;
    malhas.push([r, pos.length / 3, ind.length, ...(comUv ? [1] : [])]);
    partes.push(seguido(pos, 2, 3), seguido(nor, 1, 3), seguido(ind, pos.length / 3 > 65535 ? 4 : 2), ...(comUv ? [Buffer.from(Float32Array.from(uv).buffer)] : []));
  }
  if (!malhas.length) { indice[id] = { malhas }; continue; }
  const f = zlib.gzipSync(Buffer.concat(partes), { level: 9 });
  fs.writeFileSync(new URL(`${id}.bin.gz`, pasta), f); peso += f.length;
  indice[id] = { v: createHash('sha1').update(f).digest('hex').slice(0, 8), c: c.toArray().map((q) => +q.toFixed(3)), t: t.toArray().map((q) => +q.toFixed(3)), passo, malhas };
}
fs.writeFileSync(new URL('indice.json', pasta), JSON.stringify({ receitas: receitas.map((r) => JSON.parse(r)), obras: indice }));
console.log(`${obras.length} obras, ${total} triângulos, ${vertices} vértices, ${receitas.length} materiais, ${Math.round(peso / 1024)} KB`);
