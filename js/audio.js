/* Tiny WebAudio synth: every sound is generated here (no audio files). Starts on the first user gesture. */
(function () {
  "use strict";
  let ctx = null, master = null, enabled = true, vol = 0.6, drone = null;
  function ensure() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return ctx; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = vol * 0.35; master.connect(ctx.destination);
    return ctx;
  }
  function tone(freq, t0, dur, type, gain, slideTo) {
    if (!ensure() || !enabled) return;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "square"; o.frequency.setValueAtTime(freq, ctx.currentTime + t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + t0 + dur);
    g.gain.setValueAtTime(0.0001, ctx.currentTime + t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.3, ctx.currentTime + t0 + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t0 + dur);
    o.connect(g); g.connect(master); o.start(ctx.currentTime + t0); o.stop(ctx.currentTime + t0 + dur + 0.02);
  }
  function noise(t0, dur, f0, f1, gain) {
    if (!ensure() || !enabled) return;
    const n = Math.floor(ctx.sampleRate * dur), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = ctx.createBufferSource(); s.buffer = b;
    const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.setValueAtTime(f0, ctx.currentTime + t0); f.frequency.exponentialRampToValueAtTime(f1, ctx.currentTime + t0 + dur);
    const g = ctx.createGain(); g.gain.value = gain || 0.4;
    s.connect(f); f.connect(g); g.connect(master); s.start(ctx.currentTime + t0);
  }
  const Sfx = {
    unlock() { ensure(); },
    setEnabled(v) { enabled = !!v; if (!v) this.stopDrone(); },
    setVolume(v) { vol = v; if (master) master.gain.value = v * 0.35; },
    click() { tone(660, 0, 0.05, "square", 0.18); },
    select() { tone(520, 0, 0.04, "square", 0.14); tone(780, 0.04, 0.05, "square", 0.12); },
    tick(hot) { tone(hot ? 880 : 440, 0, 0.05, "square", hot ? 0.2 : 0.1); },
    count(n) { tone(n === 0 ? 880 : 440, 0, n === 0 ? 0.3 : 0.12, "square", 0.22); },
    dive() { noise(0, 0.5, 2400, 200, 0.5); tone(300, 0, 0.35, "sine", 0.25, 90); },
    land(tier) { const base = { plankton: 330, tooclever: 392, schooler: 440, rare: 523, deepcut: 587, krillion: 659 }[tier] || 440;
      [0, 4, 7, 12].slice(0, tier === "plankton" ? 2 : tier === "krillion" ? 4 : 3).forEach((s, i) => tone(base * Math.pow(2, s / 12), i * 0.09, 0.18, "square", 0.2)); },
    gold() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.08, 0.3, "triangle", 0.25)); },
    miss() { tone(180, 0, 0.3, "sawtooth", 0.2, 70); noise(0, 0.25, 600, 120, 0.25); },
    line() { tone(1200, 0, 0.05, "square", 0.08); },
    toast() { tone(700, 0, 0.06, "square", 0.1); },
    drone(depthFrac) {
      if (!ensure() || !enabled) return;
      if (!drone) {
        const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
        o.type = "sawtooth"; o2.type = "sine"; o.frequency.value = 55; o2.frequency.value = 82.5; f.type = "lowpass"; f.frequency.value = 220; g.gain.value = 0;
        o.connect(f); o2.connect(f); f.connect(g); g.connect(master); o.start(); o2.start(); drone = { g, f, o, o2 };
      }
      drone.g.gain.linearRampToValueAtTime(0.05 + 0.05 * depthFrac, ctx.currentTime + 0.8);
      drone.f.frequency.linearRampToValueAtTime(260 - 140 * depthFrac, ctx.currentTime + 0.8);
      drone.o.frequency.linearRampToValueAtTime(55 - 20 * depthFrac, ctx.currentTime + 0.8);
    },
    stopDrone() { if (drone && ctx) { drone.g.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5); } },
  };
  window.Sfx = Sfx;
})();
