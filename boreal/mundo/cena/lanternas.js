import { THREE, TOQUE, aCada, cena, instancias, tempo } from '../motor/base.js';
import { dizer, h } from '../motor/painel.js';
import { nota } from '../motor/som.js';

// As mensagens que as pessoas deixam, cada uma com a sua lanterna na margem do lago
export async function pintarLanternas({ altura, lago, lanterna }) {
  const lugares = [];
  for (let i = 0; i < 40; i++) {
    const a = 1.05 + ((i % 2 ? -1 : 1) * Math.ceil(i / 2)) * 0.062;
    let d = 20;
    const p = (q) => [14 + Math.cos(a) * q, -46 + Math.sin(a) * q];
    while (altura(...p(d)) < 0.14) d += 0.2;
    d += (i % 3) * 0.6;
    lugares.push(p(d));
  }
  let mensagens = [];
  try { mensagens = (await (await fetch('/api/lanternas')).json()).lanternas; } catch { /* sem rede, o lago fica sem mensagens */ }
  mensagens = mensagens.slice(0, 40);
  const mtx = lugares.map(([x, z], i) => new THREE.Matrix4().compose(new THREE.Vector3(x, altura(x, z) - 0.02, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), i * 1.7), new THREE.Vector3(1, 1, 1)));
  const corpos = instancias(lanterna, mtx);
  const luzes = new THREE.InstancedMesh(new THREE.SphereGeometry(0.075, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff' }), 40);
  luzes.frustumCulled = false;
  const halo = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,170,80,.75)'); g.addColorStop(0.4, 'rgba(255,140,50,.22)'); g.addColorStop(1, 'rgba(255,120,30,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  // a luz de cada lanterna na neve é só uma mancha pintada, para não pesar
  const mg = new THREE.PlaneGeometry(3.6, 3.6);
  mg.rotateX(-Math.PI / 2);
  const manchas = new THREE.InstancedMesh(mg, new THREE.MeshBasicMaterial({ map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -12 }), 40);
  manchas.frustumCulled = false;
  manchas.renderOrder = 5;
  cena.add(corpos, luzes, manchas);
  const m = new THREE.Matrix4();
  const e = 0.6;
  lugares.forEach(([x, z], i) => {
    luzes.setMatrixAt(i, m.makeTranslation(x, altura(x, z) + 0.18, z));
    const n = new THREE.Vector3(altura(x - e, z) - altura(x + e, z), 2 * e, altura(x, z - e) - altura(x, z + e)).normalize();
    manchas.setMatrixAt(i, m.compose(new THREE.Vector3(x, Math.max(0.03, altura(x, z)) + 0.07, z), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n), new THREE.Vector3(1, 1, 1)));
  });
  const contar = () => { for (const o of [...corpos.children, luzes, manchas]) o.count = mensagens.length; };
  contar();
  const cor = new THREE.Color();
  aCada(() => {
    for (let i = 0; i < mensagens.length; i++) { const f = 0.85 + 0.15 * Math.sin(tempo.t * 2.3 + i * 2.1); luzes.setColorAt(i, cor.setRGB(8 * f, 4.4 * f, 1.6 * f)); }
    if (luzes.instanceColor) luzes.instanceColor.needsUpdate = true;
  });

  const inicio = Date.now();
  const [px, pz] = lugares[0];
  const fora = new THREE.Vector3(px - 14, 0, pz + 46).normalize();
  const lista = h('ul', { class: 'mensagens' });
  const pintar = () => lista.replaceChildren(...mensagens.map((q) => h('li', { class: q.minha ? 'minha' : '' }, h('p', {}, q.texto), h('small', {}, q.minha ? `${q.nome}, por aprovar` : q.nome))));
  return {
    quantas: () => mensagens.length,
    pino: new THREE.Vector3(px, altura(px, pz) + 1.1, pz),
    vista: { de: new THREE.Vector3(px + 5.4, altura(px + 5.4, pz + 3.4) + (TOQUE ? 2 : 1.6), pz + 3.4), para: new THREE.Vector3(px - 1.5, 0.2, pz - 1.5) },
    fora,
    zona(el) {
      const erro = h('p', { class: 'erro', role: 'alert' });
      const nome = h('input', { name: 'nome', maxlength: '40', required: true, autocomplete: 'given-name' });
      const texto = h('textarea', { name: 'texto', maxlength: '120', rows: '2', required: true });
      const mel = h('input', { name: 'website', tabindex: '-1', autocomplete: 'off', class: 'mel', 'aria-hidden': 'true' });
      const f = h('form', { class: 'form' }, h('label', {}, 'Nome', nome), h('label', {}, 'Mensagem, até 120 letras', texto), mel, erro, h('button', { type: 'submit' }, 'Acender a lanterna'));
      f.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        erro.textContent = '';
        try {
          const r = await fetch('/api/lanternas', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nome: nome.value, texto: texto.value, website: mel.value, startedAt: inicio }) });
          const d = await r.json();
          if (!r.ok) { erro.textContent = d.details?.[0]?.message ?? d.error; return; }
          mensagens = [{ ...d.lanterna, minha: true }, ...mensagens].slice(0, 40);
          contar();
          pintar();
          f.replaceWith(h('p', { class: 'feito' }, 'Está acesa. Os outros veem-na depois de ser aprovada.'));
          nota({ freq: 660, dura: 0.6 });
          nota({ freq: 990, dura: 0.9, quando: 0.12 });
          dizer('A tua lanterna está acesa na margem.');
        } catch { erro.textContent = 'Não foi possível enviar. Vê a ligação e tenta outra vez.'; }
      });
      pintar();
      el.append(f, lista);
    },
  };
}
