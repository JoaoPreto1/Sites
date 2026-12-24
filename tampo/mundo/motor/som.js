// Todo o som é feito aqui, sem ficheiros. Começa desligado.
let ctx; let mestre; let branco;
export const som = { ligado: false, ambiente: () => {} };

function preparar() {
  ctx = new AudioContext();
  mestre = ctx.createGain();
  mestre.gain.value = 0;
  mestre.connect(ctx.destination);
  branco = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const d = branco.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
export function ligarSom(v) {
  if (v && !ctx) { preparar(); som.ambiente(); }
  som.ligado = v;
  if (!ctx) return;
  if (v) ctx.resume();
  mestre.gain.setTargetAtTime(v ? 0.8 : 0, ctx.currentTime, 0.25);
  if (!v) setTimeout(() => { if (!som.ligado) ctx.suspend(); }, 1500);
}

// Ruído contínuo filtrado (vento, lume, água). Devolve o volume, para se mudar com a distância.
export function continuo({ tipo = 'lowpass', freq = 400, q = 0.7, volume = 0.1, ondula = 0, ritmo = 0.1 } = {}) {
  const f = ctx.createBufferSource();
  f.buffer = branco;
  f.loop = true;
  const b = ctx.createBiquadFilter();
  b.type = tipo; b.frequency.value = freq; b.Q.value = q;
  const g = ctx.createGain();
  g.gain.value = volume;
  if (ondula) {
    const o = ctx.createOscillator(); const og = ctx.createGain();
    o.frequency.value = ritmo; og.gain.value = freq * ondula;
    o.connect(og).connect(b.frequency); o.start();
  }
  f.connect(b).connect(g).connect(mestre);
  f.start();
  return { volume: (v) => g.gain.setTargetAtTime(v, ctx.currentTime, 0.2) };
}
export function sopro({ freq = 900, q = 1, volume = 0.1, dura = 0.12, tipo = 'bandpass', ate } = {}) {
  if (!som.ligado) return;
  const t = ctx.currentTime;
  const f = ctx.createBufferSource();
  f.buffer = branco;
  const b = ctx.createBiquadFilter();
  b.type = tipo; b.frequency.value = freq; b.Q.value = q;
  if (ate) b.frequency.exponentialRampToValueAtTime(ate, t + dura);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(volume, t + Math.min(0.02, dura / 4));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dura);
  f.connect(b).connect(g).connect(mestre);
  f.start(t, Math.random() * 2, dura + 0.05);
}
export function nota({ freq = 440, ate, volume = 0.12, dura = 0.4, tipo = 'sine', quando = 0 } = {}) {
  if (!som.ligado) return;
  const t = ctx.currentTime + quando;
  const o = ctx.createOscillator();
  o.type = tipo;
  o.frequency.setValueAtTime(freq, t);
  if (ate) o.frequency.exponentialRampToValueAtTime(ate, t + dura);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(volume, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dura);
  o.connect(g).connect(mestre);
  o.start(t);
  o.stop(t + dura + 0.05);
}
