// Todos os sons são gerados no momento. Não há ficheiros de áudio.
export class Som {
  constructor() { this.pronto = false; this.volume = 0.8; }
  ligar() {
    if (this.pronto) { this.c.resume(); return; }
    const c = (this.c = new (window.AudioContext || window.webkitAudioContext)());
    this.geral = c.createGain(); this.geral.gain.value = this.volume;
    const comp = c.createDynamicsCompressor(); this.geral.connect(comp).connect(c.destination);
    const n = c.sampleRate * 2; this.ruido = c.createBuffer(1, n, c.sampleRate); const d = this.ruido.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const ir = c.createBuffer(2, c.sampleRate * 2.6, c.sampleRate); for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 3.2); }
    this.eco = c.createConvolver(); this.eco.buffer = ir; const e = c.createGain(); e.gain.value = 0.5; this.eco.connect(e).connect(this.geral);
    this.ambiente(); this.pronto = true;
  }
  definirVolume(v) { this.volume = v; if (this.pronto) this.geral.gain.setTargetAtTime(v, this.c.currentTime, 0.05); }
  pausar(p) { if (this.pronto) p ? this.c.suspend() : this.c.resume(); }
  fonte(loop = false) { const s = this.c.createBufferSource(); s.buffer = this.ruido; s.loop = loop; return s; }
  filtro(tipo, f, q = 1) { const b = this.c.createBiquadFilter(); b.type = tipo; b.frequency.value = f; b.Q.value = q; return b; }
  ganho(v = 0) { const g = this.c.createGain(); g.gain.value = v; return g; }
  ambiente() {
    const c = this.c; this.tensao = this.ganho(0.05); const f = this.filtro('lowpass', 170, 2);
    for (const q of [41.2, 41.5, 61.9, 82.1]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = q; o.connect(f); o.start(); } f.connect(this.tensao).connect(this.geral);
    const v = this.fonte(true), vf = this.filtro('bandpass', 320, 1.4), vg = this.ganho(0.045), l = c.createOscillator(), lg = this.ganho(150); l.frequency.value = 0.07; l.connect(lg).connect(vf.frequency); l.start(); v.connect(vf).connect(vg).connect(this.geral); v.start();
    // Loiça a raspar, colocada no espaço
    this.pan = c.createPanner(); this.pan.panningModel = 'HRTF'; this.pan.refDistance = 1.6; this.pan.rolloffFactor = 1.1;
    this.raspa = this.ganho(0); const r = this.fonte(true), r1 = this.filtro('bandpass', 2300, 5), r2 = this.filtro('bandpass', 760, 7), t = c.createOscillator(), tg = this.ganho(0.5), am = this.ganho(0.6);
    t.type = 'square'; t.frequency.value = 7.3; t.connect(tg).connect(am.gain); t.start(); r.connect(r1).connect(am); r.connect(r2).connect(am); am.connect(this.raspa).connect(this.pan); this.pan.connect(this.geral); this.pan.connect(this.eco); r.start();
  }
  ouvinte(p, dir) {
    if (!this.pronto) return; const l = this.c.listener, t = this.c.currentTime;
    if (l.positionX) { l.positionX.setTargetAtTime(p.x, t, 0.02); l.positionY.setTargetAtTime(p.y, t, 0.02); l.positionZ.setTargetAtTime(p.z, t, 0.02); l.forwardX.setTargetAtTime(dir.x, t, 0.02); l.forwardY.setTargetAtTime(dir.y, t, 0.02); l.forwardZ.setTargetAtTime(dir.z, t, 0.02); }
    else { l.setPosition(p.x, p.y, p.z); l.setOrientation(dir.x, dir.y, dir.z, 0, 1, 0); }
  }
  dama(p, mexe, tensao) {
    if (!this.pronto) return; const t = this.c.currentTime;
    this.pan.positionX.setTargetAtTime(p.x, t, 0.03); this.pan.positionY.setTargetAtTime(0.4, t, 0.03); this.pan.positionZ.setTargetAtTime(p.z, t, 0.03);
    this.raspa.gain.setTargetAtTime(mexe ? 1.5 : 0, t, mexe ? 0.06 : 0.02); this.tensao.gain.setTargetAtTime(0.05 + tensao * 0.17, t, 0.6);
  }
  // Rajada de ruído filtrado
  sopro(tipo, f, q, vol, dur, eco = 0.3, f2) {
    if (!this.pronto) return; const t = this.c.currentTime, s = this.fonte(), b = this.filtro(tipo, f, q), g = this.ganho(0);
    if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.012, dur / 4)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(b).connect(g); g.connect(this.geral); if (eco) { const e = this.ganho(eco); g.connect(e).connect(this.eco); } s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }
  nota(f, vol, dur, tipo = 'sine', atraso = 0, ataque = 0.005) {
    if (!this.pronto) return; const t = this.c.currentTime + atraso, o = this.c.createOscillator(), g = this.ganho(0); o.type = tipo; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + ataque); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(this.geral); g.connect(this.eco); o.start(t); o.stop(t + dur + 0.05);
  }
  passo(madeira, correr) { const v = correr ? 0.34 : 0.17; this.sopro('lowpass', madeira ? 300 : 640, 1.4, v, 0.13, 0.25); this.sopro('bandpass', madeira ? 900 : 2300, 1.5, v * 0.25, 0.05, 0.2); }
  papel() { this.sopro('highpass', 2600, 0.7, 0.15, 0.24, 0.1); this.sopro('bandpass', 4200, 1, 0.12, 0.12, 0.1); }
  azulejo(certo) { for (const f of certo ? [2100, 3370, 5200] : [1450, 2300]) this.nota(f, 0.06, certo ? 0.35 : 0.12); this.sopro('highpass', 3000, 1, 0.12, 0.04); }
  partir() { for (let i = 0; i < 9; i++) this.nota(1500 + Math.random() * 4200, 0.09, 0.2 + Math.random() * 0.5, 'sine', Math.random() * 0.4); this.sopro('highpass', 2000, 1, 0.5, 0.35, 0.8); }
  sino() { [[98, 0.3, 7], [196.6, 0.18, 5], [233, 0.13, 4], [293, 0.1, 3], [392, 0.08, 2.2]].forEach(([f, v, d]) => this.nota(f, v, d)); this.sopro('lowpass', 500, 1, 0.3, 0.1); }
  coracao(v) { for (const [a, k] of [[0, 1], [0.17, 0.7]]) { this.nota(52, v * k, 0.16, 'sine', a, 0.02); } }
  sussurro() { for (let i = 0; i < 4; i++) setTimeout(() => this.sopro('bandpass', 1500 + Math.random() * 2400, 4, 0.4, 0.22, 0.2), i * 150); }
  susto() { for (const f of [196, 208, 277, 294, 415, 440, 622]) this.nota(f * 2, 0.11, 1.5, 'sawtooth', 0, 0.01); this.sopro('bandpass', 2500, 0.6, 0.9, 1.1, 0.8, 500); this.nota(38, 0.7, 1.4, 'sine', 0, 0.01); }
  acende() { this.sopro('bandpass', 3000, 0.8, 0.25, 0.35, 0.1, 900); }
  chave() { [3100, 4200, 3700].forEach((f, i) => this.nota(f, 0.06, 0.25, 'sine', i * 0.07)); }
  porta() { this.sopro('lowpass', 220, 4, 0.8, 1.6, 0.6, 90); this.nota(70, 0.25, 1.2, 'sawtooth', 0.2, 0.3); }
  trancada() { this.sopro('lowpass', 400, 2, 0.5, 0.09); setTimeout(() => this.sopro('lowpass', 350, 2, 0.45, 0.09), 130); }
  caixinha() { [659, 784, 988, 880, 784, 659, 740, 587, 659].forEach((f, i) => { this.nota(f, 0.07, 1.8, 'sine', i * 0.36); this.nota(f * 3, 0.018, 0.7, 'sine', i * 0.36); }); }
}
