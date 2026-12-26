// Todos os sons são gerados no momento. Não há ficheiros de áudio.
const NOTAS = { 'dó': 261.6, 'ré': 293.7, mi: 329.6, 'fá': 349.2, sol: 392, 'lá': 440, si: 493.9 };
const ao = (a, b) => a + Math.random() * (b - a);

export class Som {
  constructor() { this.pronto = false; this.volume = 0.8; }
  ligar() {
    if (this.pronto) { this.c.resume(); return; }
    const c = (this.c = new (window.AudioContext || window.webkitAudioContext)());
    this.geral = c.createGain(); this.geral.gain.value = this.volume;
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 8; this.saida = c.createGain(); this.saida.gain.value = 0.55; this.geral.connect(comp).connect(this.saida).connect(c.destination);
    const n = c.sampleRate * 2; this.ruido = c.createBuffer(1, n, c.sampleRate); const d = this.ruido.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    // Eco de casa grande e vazia
    const ir = c.createBuffer(2, c.sampleRate * 4.5, c.sampleRate); for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); let b = 0; for (let i = 0; i < q.length; i++) { const v = i / q.length; b += ((Math.random() * 2 - 1) - b) * (1 - v * 0.85); q[i] = b * Math.pow(1 - v, 2.6); } }
    this.eco = c.createConvolver(); this.eco.buffer = ir; const e = c.createGain(); e.gain.value = 0.7; this.eco.connect(e).connect(this.geral);
    this.ambiente(); this.pronto = true; this.proximo = c.currentTime + 6;
  }
  definirVolume(v) { this.volume = v; if (this.pronto) this.geral.gain.setTargetAtTime(v, this.c.currentTime, 0.05); }
  pausar(p) { if (this.pronto) p ? this.c.suspend() : this.c.resume(); }
  fechar() { if (this.pronto) { this.pronto = false; this.c.close(); } }
  fonte(loop = false) { const s = this.c.createBufferSource(); s.buffer = this.ruido; s.loop = loop; return s; }
  filtro(tipo, f, q = 1) { const b = this.c.createBiquadFilter(); b.type = tipo; b.frequency.value = f; b.Q.value = q; return b; }
  ganho(v = 0) { const g = this.c.createGain(); g.gain.value = v; return g; }
  osc(tipo, f, destino) { const o = this.c.createOscillator(); o.type = tipo; o.frequency.value = f; o.connect(destino); o.start(); return o; }
  onda(f, forca, alvo) { const g = this.ganho(forca); this.osc('sine', f, g); g.connect(alvo); }
  ambiente() {
    // Fundo: notas graves quase iguais, a baterem umas nas outras
    const f = this.filtro('lowpass', 210, 3); this.fundo = this.ganho(0.04);
    for (const q of [36.7, 37.2, 55, 58.3, 73.4, 77.9, 110.6]) this.osc('sawtooth', q, f); this.onda(0.043, 95, f.frequency); f.connect(this.fundo).connect(this.geral); this.fundo.connect(this.eco);
    // Vento com um assobio que parece voz
    const v = this.fonte(true), a = this.filtro('bandpass', 340, 1.3), ag = this.ganho(0.07), b = this.filtro('bandpass', 640, 26), bg = this.ganho(0.32); this.onda(0.07, 170, a.frequency); this.onda(0.11, 130, b.frequency); this.onda(0.053, 0.2, bg.gain);
    v.connect(a).connect(ag).connect(this.geral); v.connect(b).connect(bg).connect(this.eco); v.start();
    // Chuva nas janelas e no telhado
    const ch = this.fonte(true), c1 = this.filtro('highpass', 1400, 0.4), c2 = this.filtro('lowpass', 5200, 0.4); this.chuva = this.ganho(0.02); ch.connect(c1).connect(c2).connect(this.chuva).connect(this.geral); ch.start(0, 0.7);
    // Cordas agudas e respiração: só aparecem quando há perigo
    this.cordas = this.ganho(0); const cf = this.filtro('bandpass', 1500, 0.8), tr = this.ganho(0.6); this.onda(11.3, 0.4, tr.gain); for (let i = 0; i < 9; i++) this.osc('sawtooth', 980 * 2 ** (i / 24) * (1 + Math.random() * 0.004), cf); cf.connect(tr).connect(this.cordas); this.cordas.connect(this.geral); this.cordas.connect(this.eco);
    this.folego = this.ganho(0); const r = this.fonte(true), rf = this.filtro('bandpass', 900, 1.6), rg = this.ganho(0.5); this.onda(0.42, 0.5, rg.gain); this.onda(0.42, 420, rf.frequency); r.connect(rf).connect(rg).connect(this.folego).connect(this.geral); r.start();
    // O arrastar das figuras, no sítio onde elas estão
    this.pan = this.c.createPanner(); this.pan.panningModel = 'HRTF'; this.pan.refDistance = 1.8; this.pan.rolloffFactor = 1;
    this.raspa = this.ganho(0); this.raspa1 = this.filtro('bandpass', 2300, 6); const s = this.fonte(true), s2 = this.filtro('bandpass', 620, 8), am = this.ganho(0.6); const tg = this.ganho(0.5); this.osc('square', 6.1, tg); tg.connect(am.gain);
    s.connect(this.raspa1).connect(am); s.connect(s2).connect(am); am.connect(this.raspa).connect(this.pan); this.pan.connect(this.geral); this.pan.connect(this.eco); s.start();
  }
  ouvinte(p, dir) {
    if (!this.pronto) return; const l = this.c.listener, t = this.c.currentTime;
    if (l.positionX) { l.positionX.setTargetAtTime(p.x, t, 0.02); l.positionY.setTargetAtTime(p.y, t, 0.02); l.positionZ.setTargetAtTime(p.z, t, 0.02); l.forwardX.setTargetAtTime(dir.x, t, 0.02); l.forwardY.setTargetAtTime(dir.y, t, 0.02); l.forwardZ.setTargetAtTime(dir.z, t, 0.02); }
    else { l.setPosition(p.x, p.y, p.z); l.setOrientation(dir.x, dir.y, dir.z, 0, 1, 0); }
  }
  figura(p, mexe, pano) {
    if (!this.pronto) return; const t = this.c.currentTime; this.pan.positionX.setTargetAtTime(p.x, t, 0.03); this.pan.positionY.setTargetAtTime(0.4, t, 0.03); this.pan.positionZ.setTargetAtTime(p.z, t, 0.03);
    this.raspa1.frequency.setTargetAtTime(pano ? 900 : 2300, t, 0.05); this.raspa.gain.setTargetAtTime(mexe ? (pano ? 1.3 : 2.2) : 0, t, mexe ? 0.05 : 0.015);
  }
  // Chamado a cada quadro: a música segue o perigo e, de vez em quando, a casa responde
  perigo(k, calma) {
    if (!this.pronto) return; const t = this.c.currentTime; this.fundo.gain.setTargetAtTime(calma ? 0.025 : 0.05 + k * 0.07, t, 0.8); this.cordas.gain.setTargetAtTime(k * k * 0.085, t, 0.35); this.folego.gain.setTargetAtTime(Math.max(0, k - 0.35) * 0.3, t, 0.5);
    if (calma || t < this.proximo) return; this.proximo = t + ao(5, 13) * (1 - k * 0.4);
    const l = ['arco', 'arco', 'pancada', 'gemido', 'vozes', 'emCima', 'range', 'coro', 'cantiga', 'unhas', 'pingos']; let e; do e = l[Math.floor(Math.random() * l.length)]; while (e === this.anterior); this.anterior = e; this[e]();
  }
  // Uma voz com altura a deslizar, posta num lado qualquer
  desliza({ tipo = 'sawtooth', de, ate, vol, dur, f, q = 4, lado = ao(-0.9, 0.9), treme = 0, atraso = 0 }) {
    if (!this.pronto) return; const c = this.c, t = c.currentTime + atraso, o = c.createOscillator(), b = this.filtro('bandpass', f ?? de * 2, q), g = this.ganho(0), p = c.createStereoPanner(); o.type = tipo; p.pan.value = lado;
    o.frequency.setValueAtTime(de, t); o.frequency.exponentialRampToValueAtTime(ate, t + dur); if (treme) { const l = c.createOscillator(), lg = this.ganho(treme); l.frequency.value = ao(4.5, 6.5); l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + dur); }
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * 0.45); g.gain.linearRampToValueAtTime(0, t + dur); o.connect(b).connect(g).connect(p); p.connect(this.eco); const seco = this.ganho(0.35); p.connect(seco).connect(this.geral); o.start(t); o.stop(t + dur + 0.05);
  }
  arco() { const b = ao(420, 980), lado = ao(-0.9, 0.9); for (const k of [1, 1.06, 1.414]) this.desliza({ de: b * k, ate: b * k * ao(0.86, 1.2), vol: 0.11, dur: ao(2.6, 4.6), f: 1900, q: 3, lado, treme: 9 }); }
  pancada() { const n = Math.random() < 0.5 ? 1 : 3; for (let i = 0; i < n; i++) { this.nota(48, 0.55, 0.7, 'sine', i * 0.62, 0.004); setTimeout(() => this.sopro('lowpass', 260, 2, 0.6, 0.22, 0.9), i * 620); } }
  gemido() { const b = ao(190, 300); for (const [f, v] of [[700, 0.24], [1150, 0.12]]) this.desliza({ de: b * 1.1, ate: b * 0.68, vol: v, dur: 2.8, f, q: 7, lado: 0.6, treme: 8 }); }
  vozes() { const lado = Math.random() < 0.5 ? -1 : 1; for (let i = 0; i < 9; i++) setTimeout(() => this.sopro('bandpass', ao(1300, 4200), 5, 0.5, ao(0.08, 0.26), 0.25, undefined, lado), i * ao(95, 150)); }
  emCima() { for (let i = 0; i < 5; i++) setTimeout(() => { this.nota(66, 0.2, 0.2); this.sopro('lowpass', 190, 3, 0.5, 0.16, 0.7, undefined, -0.8 + i * 0.4); }, i * 560); }
  range() { const b = ao(150, 260); for (let i = 0; i < 4; i++) this.desliza({ de: b * (1 + i * 0.07), ate: b * (1.35 + i * 0.1), vol: 0.2, dur: 0.55, f: 1100, q: 9, lado: -0.5, atraso: i * 0.4, treme: 22 }); }
  coro() { for (const k of [1, 1.0595, 1.189, 1.498]) for (const f of [620, 1040]) this.desliza({ de: 220 * k, ate: 220 * k * 0.985, vol: 0.055, dur: 6, f, q: 6, treme: 3 }); }
  // Uma criança a cantarolar a cantiga da caixa, desafinada e longe
  cantiga() { const lado = ao(-0.8, 0.8); ['mi', 'sol', 'fá', 'ré', 'dó'].forEach((n, i) => { const f = NOTAS[n] * 1.5 * (1 - i * 0.012); for (const [b, v] of [[820, 0.16], [1500, 0.08]]) this.desliza({ tipo: 'triangle', de: f * 0.96, ate: f, vol: v, dur: 0.95, f: b, q: 3, lado, treme: 5, atraso: i * 0.8 }); }); }
  unhas() { const lado = Math.random() < 0.5 ? -0.8 : 0.8; for (let i = 0; i < 4; i++) this.desliza({ de: ao(1700, 2300), ate: ao(2600, 3300), vol: 0.09, dur: 0.6, f: 3100, q: 12, lado, treme: 130, atraso: i * 0.13 }); }
  pingos() { for (let i = 0; i < 5; i++) this.nota(ao(900, 1500), 0.05, 0.12, 'sine', i * ao(0.7, 1)); }
  trovao() { for (let i = 0; i < 4; i++) setTimeout(() => this.sopro('lowpass', ao(90, 210), 0.8, ao(0.9, 1.6), ao(1.2, 2.8), 0.9, 48, ao(-0.5, 0.5)), i * ao(120, 420)); this.sopro('bandpass', 900, 0.5, 0.45, 0.35, 0.9, 200); }
  // Um som de um só uso, vindo de um ponto da casa
  em(x, z, atraso, { f, q = 1.4, vol, dur, tipo = 'lowpass' }) {
    if (!this.pronto) return; const c = this.c, t = c.currentTime + atraso, s = this.fonte(), b = this.filtro(tipo, f, q), g = this.ganho(0), p = c.createPanner(); p.panningModel = 'HRTF'; p.refDistance = 2.4; p.rolloffFactor = 0.9; p.positionX.value = x; p.positionY.value = 0.1; p.positionZ.value = z;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(b).connect(g).connect(p); p.connect(this.geral); const e = this.ganho(0.55); p.connect(e).connect(this.eco); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }
  // Pés de loiça no escuro, de um sítio para outro. A correr, cada vez mais perto (ou a afastarem-se)
  passos(de, para, n, dura) {
    for (let i = 0; i < n; i++) { const k = i / Math.max(1, n - 1), x = de.x + (para.x - de.x) * k + (i % 2 ? 0.18 : -0.18), z = de.z + (para.z - de.z) * k, t = dura * (k * 0.94) + ao(0, 0.02); this.em(x, z, t, { f: 210, q: 2.2, vol: 2.6, dur: 0.17 }); this.em(x, z, t + 0.012, { f: 1900, q: 3, vol: 1.5, dur: 0.05, tipo: 'bandpass' }); if (i % 3 === 1) this.em(x, z, t + 0.05, { f: 3300, q: 7, vol: 0.8, dur: 0.1, tipo: 'bandpass' }); }
  }
  bafo(x, z, atraso = 0) { this.em(x, z, atraso, { f: 1150, q: 1.6, vol: 1.7, dur: 0.75, tipo: 'bandpass' }); this.em(x, z, atraso + 0.1, { f: 480, q: 4, vol: 1.6, dur: 0.6, tipo: 'bandpass' }); }
  estala(v = 1) { for (let i = 0; i < 5; i++) { const t = i * ao(0.018, 0.05); this.nota(ao(700, 2600), 0.09 * v, 0.03, 'square', t, 0.001); } this.sopro('bandpass', 1500, 2, 0.7 * v, 0.06, 0.5); }
  // Tudo se cala um instante antes do grito
  silencio(s) { if (!this.pronto) return; const g = this.geral.gain, t = this.c.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(this.volume * 0.12, t, 0.03); g.setTargetAtTime(this.volume, t + s, 0.008); }
  grito() {
    if (!this.pronto) return; const c = this.c, t = c.currentTime, d = c.createWaveShaper(), curva = new Float32Array(512); for (let i = 0; i < 512; i++) curva[i] = Math.tanh(((i / 256) - 1) * 5); d.curve = curva; const g = this.ganho(0); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.75, t + 0.02); g.gain.setValueAtTime(0.75, t + 0.75); g.gain.exponentialRampToValueAtTime(0.001, t + 1.55); d.connect(g); g.connect(this.geral); g.connect(this.eco);
    for (const [f, v] of [[520, 0.35], [787, 0.3], [1130, 0.24], [1490, 0.2]]) { const o = c.createOscillator(), og = this.ganho(v), m = c.createOscillator(), mg = this.ganho(f * 0.13); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 0.7, t); o.frequency.exponentialRampToValueAtTime(f * 1.75, t + 0.16); o.frequency.exponentialRampToValueAtTime(f * 0.8, t + 1.5); m.type = 'square'; m.frequency.value = ao(38, 71); m.connect(mg).connect(o.frequency); o.connect(og).connect(d); for (const q of [o, m]) { q.start(t); q.stop(t + 1.6); } }
    this.sopro('bandpass', 2600, 0.6, 1.6, 1.3, 0.8, 700); this.nota(33, 1, 2.2, 'sine', 0, 0.004); this.nota(41, 0.8, 1.6, 'triangle', 0, 0.004);
  }
  arrastada() { for (let i = 0; i < 3; i++) setTimeout(() => this.sopro('bandpass', 420, 1.2, 0.9, 0.4, 0.7, 210), i * 260); this.nota(39, 0.7, 1.1, 'sine', 0.02); }
  sopro(tipo, f, q, vol, dur, eco = 0.3, f2, lado = 0) {
    if (!this.pronto) return; const t = this.c.currentTime, s = this.fonte(), b = this.filtro(tipo, f, q), g = this.ganho(0), p = this.c.createStereoPanner(); p.pan.value = lado;
    if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.012, dur / 4)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(b).connect(g).connect(p); p.connect(this.geral); if (eco) { const e = this.ganho(eco); p.connect(e).connect(this.eco); } s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }
  nota(f, vol, dur, tipo = 'sine', atraso = 0, ataque = 0.005) {
    if (!this.pronto) return; const t = this.c.currentTime + atraso, o = this.c.createOscillator(), g = this.ganho(0); o.type = tipo; o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + ataque); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(this.geral); g.connect(this.eco); o.start(t); o.stop(t + dur + 0.05);
  }
  passo(madeira, correr) { const v = correr ? 0.4 : 0.2; this.sopro('lowpass', madeira ? 260 : 560, 1.6, v, 0.15, 0.5); this.sopro('bandpass', madeira ? 800 : 2300, 1.5, v * 0.25, 0.05, 0.4); if (madeira && Math.random() < 0.09) this.desliza({ de: 170, ate: 240, vol: 0.12, dur: 0.5, f: 900, q: 9, lado: 0, treme: 20 }); }
  // Papel velho a estalar, uma nota funda e alguém a ler baixinho por cima do teu ombro
  papel() {
    for (let i = 0; i < 26; i++) setTimeout(() => this.sopro('bandpass', ao(1600, 7000), ao(1, 5), ao(0.08, 0.36), ao(0.012, 0.06), 0.35, undefined, ao(-0.4, 0.4)), i < 17 ? ao(0, 380) : ao(450, 720));
    for (const f of [51.9, 55, 77.8]) this.nota(f, 0.3, 3.6, 'triangle', 0.12, 0.03); this.nota(415, 0.05, 3, 'sine', 0.2, 0.4); this.nota(440, 0.05, 3, 'sine', 0.2, 0.4); setTimeout(() => this.vozes(), 850);
  }
  azulejo(certo) { for (const f of certo ? [2100, 3370, 5200] : [1450, 2300]) this.nota(f, 0.06, certo ? 0.35 : 0.12); this.sopro('highpass', 3000, 1, 0.14, 0.04); if (certo) this.nota(61.7, 0.3, 1.6, 'triangle', 0.05, 0.02); }
  partir() { for (let i = 0; i < 16; i++) this.nota(1300 + Math.random() * 4600, 0.1, ao(0.2, 0.8), 'sine', Math.random() * 0.55); this.sopro('highpass', 1700, 1, 0.8, 0.4, 0.9); this.nota(44, 0.5, 1.2); }
  sino() { for (const a of [0, 2.1]) [[82, 0.4, 7], [164.6, 0.22, 5], [195, 0.17, 4.5], [246, 0.12, 3], [331, 0.1, 2.2]].forEach(([f, v, d]) => this.nota(f, v, d, 'sine', a)); this.sopro('lowpass', 500, 1, 0.4, 0.1); }
  coracao(v) { for (const [a, k] of [[0, 1], [0.19, 0.7]]) { this.nota(48, v * k, 0.2, 'sine', a, 0.015); this.nota(96, v * k * 0.35, 0.1, 'sine', a, 0.01); } }
  sussurro() { this.vozes(); }
  avistada(k = 1) { for (const f of [233, 247, 349, 370, 988, 1046]) this.nota(f, 0.13 * k, 2.2, 'sawtooth', 0, 0.012); this.nota(41, 0.7 * k, 1.8); this.sopro('bandpass', 1800, 0.8, 0.5 * k, 0.5, 0.9, 300); }
  apaga() { this.sopro('bandpass', 700, 0.8, 0.8, 0.5, 0.6, 160); this.nota(36, 0.6, 1.2, 'sine', 0, 0.02); }
  susto() { for (const f of [196, 208, 277, 294, 415, 440, 622, 659, 1244, 1318]) { this.nota(f * 2, 0.12, 1.9, 'sawtooth', 0, 0.006); } this.desliza({ de: 1500, ate: 420, vol: 0.9, dur: 1.5, f: 1700, q: 1, lado: 0, treme: 90 }); this.sopro('bandpass', 2500, 0.5, 1.4, 1.4, 0.9, 400); this.nota(34, 1, 2, 'sine', 0, 0.005); }
  lencol() { this.sopro('lowpass', 1400, 0.8, 0.9, 0.7, 0.6, 200); this.avistada(0.8); }
  acende() { this.sopro('bandpass', 3000, 0.8, 0.25, 0.35, 0.1, 900); }
  chave() { [3100, 4200, 3700].forEach((f, i) => this.nota(f, 0.06, 0.25, 'sine', i * 0.07)); this.nota(58, 0.35, 2, 'triangle', 0.1); }
  porta() { this.range(); this.sopro('lowpass', 220, 4, 0.9, 1.8, 0.8, 90); this.nota(52, 0.4, 1.6, 'triangle', 1.5, 0.01); }
  trancada() { this.sopro('lowpass', 400, 2, 0.6, 0.09, 0.6); setTimeout(() => this.sopro('lowpass', 350, 2, 0.55, 0.09, 0.6), 130); }
  revirar() { for (const a of [0, 0.22, 0.5, 0.78]) setTimeout(() => this.sopro('bandpass', 500 + Math.random() * 900, 1.4, 0.5, 0.16, 0.5), a * 1000); this.nota(70, 0.2, 0.5, 'triangle'); }
  tique() { this.sopro('bandpass', 2600, 6, 0.6, 0.03, 0.5); this.nota(190, 0.12, 0.08); }
  cravo(n, vol = 0.12) { const f = NOTAS[n]; for (const [k, v] of [[1, 1], [2, 0.6], [3, 0.4], [1.004, 0.7]]) this.nota(f * k, vol * v, 1.5, 'sawtooth', 0, 0.002); this.sopro('highpass', 4000, 1, 0.1, 0.02); }
  caixinha(notas, passo = 0.7) { notas.forEach((n, i) => { const f = NOTAS[n] * 4 * (1 - i * 0.006); this.nota(f, 0.13, 2.4, 'sine', i * passo); this.nota(f * 2.76, 0.035, 0.8, 'sine', i * passo); this.nota(f * 1.018, 0.05, 2, 'sine', i * passo + 0.03); }); }
}
