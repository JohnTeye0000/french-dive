/* The sea: a half-resolution pixel canvas (sky, water gradient by depth, rays, snow, fish, boat) plus DOM labels
   (depth ruler, ambient captions, tier lines). The camera `cam` is in metres of HUD depth; 2 CSS px = 1 m. */
(function () {
  "use strict";
  const PX_M = 2, WL0 = 0;           // pixels per metre; waterline sits 100 m above HUD zero
  const WATER = [[0, "#1d5580"], [150, "#123a5e"], [350, "#0b1526"], [800, "#081020"], [1400, "#050a14"], [2600, "#03070f"], [5200, "#02050b"]];
  const SKY = ["#81cbe8", "#9ad6ef", "#b8e4f5", "#d8f0ff"];
  const AMBIENT = [
    [60, "light begins to fade", "L"], [200, "most sunlight stops here", "R"], [332, "deepest scuba dive ever, 332m", "R"], [385, "sperm whales hunt below here", "L"],
    [535, "emperor penguins dive this deep", "R"], [660, "pressure: 67x the surface", "L"], [800, "siphonophore drift zone", "R"], [1040, "THE MIDNIGHT ZONE", "L", 1],
    [1240, "anglerfish territory", "R"], [1550, "sperm whales duel giant squid here", "L"], [1850, "giant squid territory", "R"], [2150, "colossal squid eyes: football-sized", "L"],
    [2500, "the water is 2 deg C and utterly black", "R"], [3000, "THE ABYSSAL ZONE", "L", 1], [3800, "the Titanic rests here, 3,800m", "R"], [4400, "cusk eels patrol the plain", "L"],
    [4900, "the abyssal plain stretches out", "R"], [5500, "deeper than most submarines survive", "L"], [6000, "THE HADAL ZONE", "R", 1], [6500, "named for Hades. fitting.", "L"],
    [7000, "the trench floor", "R", 1],
    /* the dive never ends: below the trench floor the captions turn to French */
    [7600, "ici, tout est silence", "L"], [8200, "les verbes irréguliers rôdent", "R"], [8800, "le subjonctif gronde en dessous", "L"], [9400, "LES PROFONDEURS", "R", 1],
    [10000, "10 000 m. au-delà de toute carte", "L", 1], [10800, "attention: les faux amis mordent", "R"], [11600, "un accord oublié: une lente fuite", "L"],
    [12400, "LE PASSÉ SIMPLE", "R", 1], [13400, "les mots dérivent comme la neige marine", "L"], [14400, "plus profond que le plus-que-parfait", "R"], [15600, "L'ABÎME SANS FIN", "L", 1],
  ];
  const TIERS = [
    { id: "plankton", name: "PLANKTON", pts: 10, color: "#8fa3c4", ms: 3400, ease: "sine", mascot: "sad", blurb: "The easy one everybody gets." },
    { id: "tooclever", name: "TOO CLEVER", pts: 15, color: "#ff9f43", ms: 3000, ease: "cubic", mascot: "faint", blurb: "Quick, but is it the whole story?" },
    { id: "schooler", name: "SCHOOLER", pts: 30, color: "#4de3ff", ms: 3000, ease: "cubic", mascot: "celebrate", blurb: "Solid, swims with the school." },
    { id: "rare", name: "RARE", pts: 60, color: "#ff5252", ms: 3400, ease: "cubic", mascot: "roll", blurb: "Genuinely tricky. Nice pull." },
    { id: "deepcut", name: "DEEP CUT", pts: 85, color: "#9d7bff", ms: 4300, ease: "cubic", mascot: "punch", blurb: "True depth. Few go this deep." },
    { id: "krillion", name: "LA PERLE", pts: 100, color: "#ffd166", ms: 4600, ease: "cubic", mascot: "gild", blurb: "Parfait. The designated gem." },
  ];
  const MISS = { id: "miss", name: "MISS", pts: 0, color: "#5d739c", ms: 0, mascot: "sad", blurb: "never made it onto the reef." };

  const lerp = (a, b, t) => a + (b - a) * t;
  function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
  function mix(c1, c2, t) { const a = hex(c1), b = hex(c2); return [Math.round(lerp(a[0], b[0], t)), Math.round(lerp(a[1], b[1], t)), Math.round(lerp(a[2], b[2], t))]; }
  const bandCache = new Map();
  function waterColor(dw) {
    dw = Math.max(0, dw);
    const key = Math.min(Math.floor(dw / 5), 1100);
    if (bandCache.has(key)) return bandCache.get(key);
    const d = key * 5; let c = WATER[WATER.length - 1][1];
    for (let i = 0; i < WATER.length - 1; i++) {
      if (d >= WATER[i][0] && d <= WATER[i + 1][0]) { const t = (d - WATER[i][0]) / (WATER[i + 1][0] - WATER[i][0]); const m = mix(WATER[i][1], WATER[i + 1][1], t); c = "rgb(" + m.join(",") + ")"; break; }
    }
    bandCache.set(key, c); return c;
  }

  const S = { cam: 0, base: 0, target: 0, chipD: null, camV: 0, W: 0, H: 0, w2: 0, h2: 0, anchorY: 0, t0: performance.now(), lastCam: 0, anchorFrac: 0.754, mode: "home", reduce: false, bubbles: [], snow: [], lines: [], labels: new Map(), ticks: [], bestDepth: 0, kelp: [] };
  const sprites = {};

  function makeSprites() {
    sprites.cloud = [Sprites.cloud(5, 70, 1), Sprites.cloud(9, 46, 1), Sprites.cloud(14, 96, 1), Sprites.cloud(23, 60, 1)];
    sprites.sun = Sprites.sun(15, 2);
    sprites.boat = Sprites.boatFrames(3);
    sprites.bubble = Sprites.bubble(1);
    sprites.silo = {};
  }
  function silhouette(kind, bucket) {
    const key = kind + bucket;
    if (!sprites.silo[key]) {
      const f = Math.min(bucket / 7, 1);
      const col = "rgb(" + Math.round(lerp(14, 3, f)) + "," + Math.round(lerp(40, 8, f)) + "," + Math.round(lerp(66, 16, f)) + ")";
      const lit = "rgb(" + Math.round(lerp(26, 8, f)) + "," + Math.round(lerp(70, 18, f)) + "," + Math.round(lerp(104, 30, f)) + ")";
      sprites.silo[key] = Sprites.creature(kind, lit, col, 1);
    }
    return sprites.silo[key];
  }

  function resize() {
    const dpr = 1;
    S.W = innerWidth; S.H = innerHeight;
    S.w2 = Math.ceil(S.W / 2); S.h2 = Math.ceil(S.H / 2);
    S.cv.width = S.w2; S.cv.height = S.h2;
    S.cv.style.width = S.W + "px"; S.cv.style.height = S.H + "px";
    S.g.imageSmoothingEnabled = false;
    S.anchorY = Math.round(S.H * S.anchorFrac);
    S.snow = [];
    for (let i = 0; i < 64; i++) S.snow.push({ x: Math.random() * S.w2, y: Math.random() * S.h2, s: Math.random() < 0.25 ? 2 : 1, v: 2 + Math.random() * 4, ph: Math.random() * 6, par: 0.4 + Math.random() * 0.6 });
    document.documentElement.style.setProperty("--vh", S.H / 100 + "px");
  }

  function yOf(w) { return S.anchorY + (w - S.cam) * PX_M; }       // CSS px of a world depth
  const surfaceY = () => yOf(-WL0);

  /* ---------- labels (DOM) ---------- */
  function el(cls, html) { const d = document.createElement("div"); d.className = cls; if (html) d.innerHTML = html; return d; }
  function labelFor(key, build) {
    let o = S.labels.get(key);
    if (!o) { o = build(); S.world.appendChild(o); S.labels.set(key, o); }
    o._seen = S.frame; return o;
  }
  function updateLabels() {
    const top = S.cam - (S.anchorY / PX_M) - 40, bot = S.cam + ((S.H - S.anchorY) / PX_M) + 40;
    // ruler
    const first = Math.floor(top / 20) * 20, last = Math.ceil(bot / 20) * 20;
    for (let m = Math.max(first, 0); m <= last; m += 20) {
      const big = m % 100 === 0;
      const o = labelFor("t" + m, () => { const d = el("rt" + (big ? " big" : ""), big ? '<span class="m">' + m + "m</span>" : ""); d.style.position = "absolute"; return d; });
      o.style.transform = "translateY(" + yOf(m).toFixed(1) + "px)";
    }
    // ambient captions
    for (let i = 0; i < AMBIENT.length; i++) {
      const a = AMBIENT[i]; if (a[0] < top || a[0] > bot) continue;
      const o = labelFor("a" + i, () => el("wl " + a[2] + (a[3] ? " major" : ""), '<span class="cap">' + (a[2] === "L" ? '<span class="dash">──</span> ' + a[1] : a[1] + ' <span class="dash">──</span>') + "</span>"));
      o.style.transform = "translateY(" + yOf(a[0]).toFixed(1) + "px)";
    }
    // personal-best marker
    if (false && S.bestDepth > 20 && S.bestDepth > top && S.bestDepth < bot) {
      const o = labelFor("best", () => el("you", "<span>BEST</span>"));
      o.style.transform = "translateY(" + yOf(S.bestDepth).toFixed(1) + "px)";
    }
    // tier lines
    S.lines.forEach(L => { L.el.style.transform = "translateY(" + yOf(L.w).toFixed(1) + "px)"; if (!L.passed && S.chipD != null && S.chipD > L.w - 4) { L.passed = true; L.el.classList.add("passed"); if (S.onLine) S.onLine(L); } });
    // sweep stale labels
    S.labels.forEach((o, k) => { if (o._seen !== S.frame) { o.remove(); S.labels.delete(k); } });
  }

  /* ---------- canvas drawing ---------- */
  function draw(now) {
    const g = S.g, w2 = S.w2, h2 = S.h2, t = (now - S.t0) / 1000;
    const hy = surfaceY() / 2;                              // waterline in canvas px
    // sky
    const skyH = Math.max(0, Math.min(h2, Math.ceil(hy)));
    for (let y = 0; y < skyH; y += 4) {
      const f = Math.min(1, y / Math.max(1, hy));
      const i = Math.min(SKY.length - 1, Math.floor(f * SKY.length));
      g.fillStyle = SKY[i]; g.fillRect(0, y, w2, 4);
    }
    // water bands (6 canvas px = 12 CSS px each)
    const start = Math.max(0, Math.floor(hy));
    for (let y = start; y < h2; y += 3) {
      const wm = S.cam + ((y * 2 + 1) - S.anchorY) / PX_M;
      g.fillStyle = waterColor(wm + 60 + (y === start ? 0 : 0));
      g.fillRect(0, y, w2, 3);
    }
    if (hy < h2 && hy > -40) {
      // sun, clouds, boat only matter while the horizon is on screen
      if (hy > 0) {
        const sl = Math.max(0, (S.W - 1080) / 4), sw2 = Math.min(S.W, 1080) / 2;
        g.drawImage(sprites.sun, Math.round(w2 * 0.93 - sprites.sun.width / 2), Math.round(-sprites.sun.height * 0.45));
        const cl = sprites.cloud, drift = t * 2;
        [[0.12, 0.38, 0], [0.55, 0.22, 1], [0.86, 0.5, 2], [0.38, 0.62, 3], [0.7, 0.72, 0]].forEach((c, i) => {
          const sp = cl[c[2]], x = ((c[0] * w2 + drift * (0.6 + i * 0.22)) % (w2 + sp.width + 20)) - sp.width;
          g.globalAlpha = 0.95; g.drawImage(sp, Math.round(x), Math.round(hy * c[1] - sp.height / 2)); g.globalAlpha = 1;
        });
        const bob = Math.round(Math.sin(t * 1.4) * 1), bx = Math.round(sl + sw2 * 0.158), bf = sprites.boat[((Math.floor(t * 2) % 2) + 2) % 2];
        g.drawImage(bf, bx, Math.round(hy) - bf.height + 3 + bob);
        // sky haze above the water
        g.fillStyle = "rgba(216,240,255,.35)"; g.fillRect(0, Math.round(hy) - 3, w2, 3);
      }
      // surface foam row
      g.fillStyle = "rgba(220,242,255,.55)";
      for (let x = 0; x < w2; x += 6) g.fillRect(x + (Math.round(t * 6) % 6), Math.round(hy), 3, 1);
      g.fillStyle = "rgba(255,255,255,.18)"; g.fillRect(0, Math.round(hy) + 1, w2, 2);
    }
    // light rays
    const dwTop = Math.max(0, S.cam + 60);
    const rayA = Math.max(0, 1 - dwTop / 420) * 0.09;
    if (rayA > 0.003 && hy < h2) {
      const y0 = Math.max(0, hy), y1 = Math.min(h2, hy + h2 * 0.56 + Math.max(0, -hy + 0));
      const sway = Math.sin(t * 0.18) * 14;
      [[0.18, 26, 0.7], [0.5, 38, 1], [0.78, 22, 0.6]].forEach(r => {
        const x = r[0] * w2 + sway * r[2];
        g.fillStyle = "rgba(210,240,255," + (rayA * r[2]).toFixed(3) + ")";
        g.beginPath(); g.moveTo(x, y0); g.lineTo(x + r[1], y0); g.lineTo(x + r[1] - 52, y1); g.lineTo(x - 52 - 6, y1); g.closePath(); g.fill();
      });
    }
    // fish silhouettes in world chunks
    drawFish(g, t);
    // marine snow
    const camPx = S.camV * PX_M / 2;                        // canvas px per second the world rises
    g.fillStyle = "rgba(214,230,255,.55)";
    S.snow.forEach(p => {
      p.y += (p.v * 0.4 - camPx * p.par) * S.dt; p.x += Math.sin(t + p.ph) * 0.1;
      if (p.y < -2) p.y = h2 + 2; if (p.y > h2 + 2) p.y = -2;
      if (p.y > hy + 4) g.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s);
    });
    // bubbles near the krill
    S.bubbles = S.bubbles.filter(b => (b.life -= S.dt) > 0);
    S.bubbles.forEach(b => { b.y -= b.v * S.dt; b.x += Math.sin(t * 3 + b.ph) * 0.2; g.globalAlpha = Math.min(1, b.life); g.drawImage(sprites.bubble, Math.round(b.x), Math.round(b.y)); g.globalAlpha = 1; });
    // depth tint (very deep: faint vignette pulse)
    if (S.cam > 3000) { g.fillStyle = "rgba(60,20,90," + (0.03 + 0.02 * Math.sin(t * 0.5)).toFixed(3) + ")"; g.fillRect(0, 0, w2, h2); }
  }

  function drawFish(g, t) {
    const CH = 90, top = S.cam - (S.anchorY / PX_M) - 20, bot = S.cam + ((S.H - S.anchorY) / PX_M) + 20;
    for (let k = Math.floor(top / CH); k <= Math.floor(bot / CH); k++) {
      if (k < 0) continue;
      const r = Sprites.rng(k * 7919 + 13), n = 2 + Math.floor(r() * 3);
      const dw = k * CH + 60;
      for (let i = 0; i < n; i++) {
        const w = k * CH + r() * CH, x0 = r() * (S.w2 + 60), dir = r() < 0.5 ? -1 : 1, sp = 3 + r() * 9, roll = r();
        let kind = "fish";
        if (dw > 300 && roll > 0.55) kind = "jelly";
        if (dw > 900 && roll > 0.7) kind = "squid";
        if (dw > 1200 && roll > 0.82) kind = "angler";
        if (dw > 2500 && roll > 0.97) kind = "whale";
        const bucket = Math.min(7, Math.floor(dw / 600));
        const sp2 = silhouette(kind, bucket);
        const slow = (kind === "jelly" || kind === "squid") ? 0.35 : 1;
        const x = ((x0 + dir * sp * slow * t) % (S.w2 + 80) + (S.w2 + 80)) % (S.w2 + 80) - 40;
        const y = (S.anchorY + (w - S.cam) * PX_M) / 2 + (kind === "jelly" ? Math.sin(t * 1.2 + i) * 3 : Math.sin(t * 0.8 + i) * 1);
        if (y < -20 || y > S.h2 + 20) continue;
        if (y < surfaceY() / 2 + 6) continue;
        if (dir > 0 || kind === "jelly" || kind === "squid") g.drawImage(sp2, Math.round(x), Math.round(y));
        else { g.save(); g.translate(Math.round(x) + sp2.width, Math.round(y)); g.scale(-1, 1); g.drawImage(sp2, 0, 0); g.restore(); }
      }
    }
  }


  /* ---------- fx layer: bubbles, sparks, blood clouds, orbiting krill, glow (all in depth coordinates) ---------- */
  const FX = { cv: null, g: null, w: 0, h: 0, b: [], s: [], c: [], swarm: null, glow: null, last: 0 };
  const rnd = (a, b) => a + Math.random() * (b - a);
  function fxInit() {
    FX.cv = document.getElementById("fx"); if (!FX.cv) return; FX.g = FX.cv.getContext("2d");
    fxResize(); addEventListener("resize", fxResize);
  }
  function fxResize() {
    if (!FX.cv) return; const st = FX.cv.parentElement; FX.w = st.clientWidth; FX.h = st.clientHeight; S.fxW = FX.w;
    const dpr = Math.min(2, window.devicePixelRatio || 1); FX.cv.width = FX.w * dpr; FX.cv.height = FX.h * dpr; FX.cv.style.width = FX.w + "px"; FX.cv.style.height = FX.h + "px"; FX.g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function drawFx(now) {
    const g = FX.g; if (!g) return; const dt = S.dt, t = now / 1000;
    if (FX.w !== FX.cv.parentElement.clientWidth || FX.h !== FX.cv.parentElement.clientHeight) fxResize();
    g.clearRect(0, 0, FX.w, FX.h);
    if (S.reduce) { FX.b.length = FX.s.length = FX.c.length = 0; return; }
    // soft cyan glow around the sinking answer; schooler fish circle it
    if (FX.glow) {
      const gx = FX.glow.x, gy = yOf(FX.glow.d) - 32, gr = g.createRadialGradient(gx, gy, 6, gx, gy, 80);
      gr.addColorStop(0, "rgba(77,227,255,.14)"); gr.addColorStop(1, "rgba(77,227,255,0)"); g.fillStyle = gr; g.beginPath(); g.arc(gx, gy, 80, 0, 7); g.fill();
      if (FX.glow.fish) {
        [[-64, -26], [-88, 10], [64, -18], [88, 18], [-40, 34], [44, 38]].forEach((o, i) => {
          const fx = gx + o[0], fy = gy + o[1] + 6 + 6 * Math.sin(4 * t + i), f = o[0] > 0 ? -1 : 1;
          g.save(); g.translate(fx, fy); g.scale(f, 1); g.drawImage(FX.glow.fish, -16, -16, 32, 32); g.restore();
        });
      }
    }
    // orbiting krill (the gold answer)
    if (FX.swarm) {
      const W = FX.swarm, i = W.mode === "hold" ? 0.62 : 1, kc = document.getElementById("krill");
      const ax = W.fn ? W.fn().x : W.x, ay = yOf(W.fn ? W.fn().d : W.d);
      W.items.forEach(s => {
        const n = s.rad * i * (1 + 7 * W.e), x = ax + Math.cos(s.ang + t * s.w) * n * 1.12, y = ay + Math.sin(s.ang + t * s.w) * n * 0.62 + 4 * Math.sin(2.2 * t + s.ph), dir = -Math.sin(s.ang + t * s.w) * s.w > 0 ? 1 : -1;
        g.globalAlpha = Math.max(0, 0.92 - 1.15 * W.e); g.save(); g.translate(x, y); g.scale(dir, 1); g.drawImage(kc, -s.s * 0.75, -s.s / 2, s.s * 1.5, s.s); g.restore();
      });
      g.globalAlpha = 1;
    }
    // bubbles (rise in depth, wobble)
    for (let k = FX.b.length - 1; k >= 0; k--) {
      const b = FX.b[k]; b.d -= b.vd * dt; b.life -= dt; const y = yOf(b.d);
      if (b.life <= 0 || y < -30 || y > FX.h + 60) { FX.b.splice(k, 1); continue; }
      g.strokeStyle = "rgba(" + b.col + "," + Math.min(0.7, 0.5 * b.life) + ")"; g.lineWidth = 1.2; g.beginPath(); g.arc(b.x + 3 * Math.sin(3 * t + b.wob), y, b.r, 0, 7); g.stroke();
    }
    // dark red clouds
    for (let k = FX.c.length - 1; k >= 0; k--) {
      const c = FX.c[k]; c.t += dt; const u = c.t / c.life; if (u >= 1) { FX.c.splice(k, 1); continue; }
      c.vx *= 1 - 1.6 * dt; c.vd *= 1 - 1.6 * dt; c.x += c.vx * dt; c.d += c.vd * dt; const y = yOf(c.d), r = c.r * (0.4 + u);
      g.globalAlpha = 0.55 * (1 - u); const gr = g.createRadialGradient(c.x, y, 0, c.x, y, r); gr.addColorStop(0, "rgba(60,4,14,.95)"); gr.addColorStop(1, "rgba(20,0,6,0)"); g.fillStyle = gr; g.beginPath(); g.arc(c.x, y, r, 0, 7); g.fill();
    }
    g.globalAlpha = 1;
    // sparks
    for (let k = FX.s.length - 1; k >= 0; k--) {
      const p = FX.s[k]; p.t += dt; if (p.t > p.life) { FX.s.splice(k, 1); continue; }
      p.x += p.vx * dt; p.d += p.vd * dt; p.vx *= 1 - 2.4 * dt; p.vd *= 1 - 2.4 * dt; p.vd += -8 * dt;
      g.globalAlpha = 1 - p.t / p.life; g.fillStyle = p.color; g.fillRect(p.x - p.r / 2, yOf(p.d) - p.r / 2, p.r, p.r);
    }
    g.globalAlpha = 1;
  }
  const fxApi = {
    bubble(x, y, r, col, slow) { if (FX.b.length > 90 || S.reduce) return; FX.b.push({ x: x + rnd(-3, 3), d: depthAt(y), r, vd: slow ? rnd(5, 11) : rnd(14, 32), wob: rnd(0, 9), life: 4, col: col || "200,235,255" }); },
    burst(x, y, color, n, k) { const d = depthAt(y); for (let i = 0; i < n && FX.s.length < 260; i++) { const a = Math.random() * Math.PI * 2, sp = (30 + 130 * Math.random()) * k; FX.s.push({ x, d, vx: Math.cos(a) * sp, vd: Math.sin(a) * sp / 2, r: rnd(1.5, 4), life: rnd(0.6, 1.4), t: 0, color }); } },
    cloud(x, y, n) { const d = depthAt(y); for (let i = 0; i < n && FX.c.length < 30; i++) { const a = Math.random() * Math.PI * 2, sp = rnd(6, 60); FX.c.push({ x, d, vx: Math.cos(a) * sp, vd: Math.sin(a) * sp / 2, r: rnd(12, 44), life: rnd(1.2, 2.2), t: 0 }); } },
    gold(x, y, n) { const d = depthAt(y), cols = ["#ffd166", "#ffe9a8", "#ff5d8f", "#4de3ff"]; for (let i = 0; i < n && FX.s.length < 250; i++) FX.s.push({ x: x + rnd(-18, 18), d: d + rnd(-9, 9), vx: rnd(-24, 24), vd: rnd(-8, 20) / 2, r: 1.6 + 2.6 * Math.random(), life: 0.5 + 0.7 * Math.random(), t: 0, color: cols[(Math.random() * 4) | 0] }); },
    glow(o) { FX.glow = o || null; },
    swarm(o) { FX.swarm = o || null; },
    swarmItems(n) { const a = []; for (let i = 0; i < n; i++) a.push({ ang: Math.random() * Math.PI * 2, rad: 30 + 48 * Math.random(), w: (0.7 + 1.5 * Math.random()) * (Math.random() < 0.5 ? -1 : 1), ph: rnd(0, 9), s: 15 + 13 * Math.random() }); return a; },
    clear() { FX.b.length = FX.s.length = FX.c.length = 0; FX.glow = null; FX.swarm = null; },
  };
  function depthAt(y) { return S.cam + (y - S.anchorY) / PX_M; }       // depth under a screen y
  function frame(now) {
    S.dt = Math.min(0.1, (now - (S.prev || now)) / 1000); S.prev = now; S.frame = (S.frame || 0) + 1;
    /* camera: follows its target with exponential smoothing (rate 6/s) plus a slow 2.2 m bob, as the reference does */
    S.base += (S.target - S.base) * (1 - Math.exp(-6 * S.dt));
    S.cam = S.base + (S.reduce ? 0 : 2.2 * Math.sin(0.45 * (now - S.t0) / 1000));
    S.camV = S.dt > 0 ? (S.cam - S.lastCam) / S.dt : 0; S.lastCam = S.cam;
    if (!document.hidden) { draw(now); updateLabels(); if (S.onFrame) S.onFrame(S.dt, now); drawFx(now); }
    S.raf = requestAnimationFrame(frame);
  }

  /* ---------- public API ---------- */
  const Scene = {
    TIERS, MISS, AMBIENT, WL0, PX_M, FX: fxApi, depthAt,
    init(canvas, world, fore) {
      S.cv = canvas; S.g = canvas.getContext("2d", { alpha: false }); S.world = world; S.fore = fore; S.frame = 0;
      makeSprites(); resize(); addEventListener("resize", resize); this.buildKelp();
      S.cam = S.base = S.target = this.homeCam(); S.lastCam = S.cam; S.reduce = false; fxInit(); S.raf = requestAnimationFrame(frame);
    },
    homeCam() { return -WL0 - ((S.H * 0.607) - S.anchorY) / PX_M; },
    camFor(depth) { return depth + (S.anchorFrac - 0.257) * S.H / PX_M - WL0; },
    set passY(v) { S.passY = v; },
    get cam() { return S.cam; }, set cam(v) { S.target = v; },
    get target() { return S.target; }, set target(v) { S.target = v; }, snap(v) { S.target = S.base = S.cam = v; },
    set chipD(v) { S.chipD = v; }, get chipD() { return S.chipD; },
    get reduce() { return S.reduce; }, set reduce(v) { S.reduce = !!v; },
    yOf, stageW() { return S.fxW || S.W; },
    fx: null,
    get anchorY() { return S.anchorY; }, get W() { return S.W; }, get H() { return S.H; },
    setBest(m) { S.bestDepth = m; },
    set onLine(f) { S.onLine = f; }, set onFrame(f) { S.onFrame = f; },
    surfaceY,
    bubbleAtKrill(n, px, py) { const cx = (px == null ? S.W / 2 : px) / 2, cy = (py == null ? S.anchorY : py) / 2; for (let i = 0; i < (n || 1); i++) S.bubbles.push({ x: cx + (Math.random() * 14 - 7), y: cy + Math.random() * 8, v: 10 + Math.random() * 14, ph: Math.random() * 6, life: 1.6 + Math.random() }); },
    addTierLines(startDepth) {
      this.clearTierLines();
      TIERS.forEach(T => {
        if (T.pts <= 0) return;
        const o = el("tl", '<span class="tag2" style="--tc:' + T.color + '"></span>'); o.style.setProperty("--tc", T.color);
        const tag = o.querySelector(".tag2"); const ic = Sprites.creature("fish", T.color, "#0b1526", 1); tag.appendChild(ic); tag.appendChild(document.createTextNode(T.name + " · " + T.pts));
        o.style.transitionDelay = (90 * S.lines.length) + "ms";
        S.world.appendChild(o); S.lines.push({ el: o, w: startDepth + T.pts * 10, tier: T.id, color: T.color, passed: false });
        requestAnimationFrame(() => requestAnimationFrame(() => o.classList.add("on")));
      });
    },
    clearTierLines() { S.lines.forEach(L => L.el.remove()); S.lines = []; },
    /* landing fades the line of the tier you hit; the rest fade when the next round starts */
    fadeTier(id) { S.lines.forEach(L => { if (L.tier === id) { L.el.style.transitionDelay = "0ms"; L.el.style.transitionDuration = ".5s"; L.el.classList.remove("on"); } }); },
    fadeTierLines() { const ls = S.lines; S.lines = []; ls.forEach(L => { L.el.style.transitionDelay = "0ms"; L.el.style.transitionDuration = ".6s"; L.el.classList.remove("on"); setTimeout(() => L.el.remove(), 650); }); },
    buildKelp() {
      S.fore.innerHTML = "";
      const defs = [[0.0, 3, 120, 0], [0.06, 9, 80, 1], [0.9, 5, 130, 2], [0.96, 11, 84, 3]];
      defs.forEach(d => {
        const c = Sprites.kelp(d[1], d[2], 3, d[3] % 2 ? "#0b2a3d" : "#08202f");
        c.style.cssText = "position:absolute;bottom:-4px;left:" + (d[0] * 100) + "%;transform-origin:50% 100%;animation:sway " + (3.6 + d[3]) + "s ease-in-out infinite alternate;";
        S.fore.appendChild(c); S.kelp.push(c);
      });
      if (!document.getElementById("swayCss")) { const s = document.createElement("style"); s.id = "swayCss"; s.textContent = "@keyframes sway{from{transform:skewX(-3deg)}to{transform:skewX(4deg)}}"; document.head.appendChild(s); }
    },
    kelpAlpha(cam) { const a = Math.max(0, Math.min(1, 1 - (cam - 100) / 500)); S.fore.style.opacity = a; },
    setMode(m) { S.mode = m; },
    resize,
    easeInOutSine: t => -(Math.cos(Math.PI * t) - 1) / 2,
    easeInOutCubic: t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  };
  window.Scene = Scene;
})();
