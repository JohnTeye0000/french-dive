/* FRENCH - the endless dive: game flow, question picking, scoring, pages. */
(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const app = $("app");
  const Q = (window.FR_QUESTIONS || []).filter(q => q.b.reduce((n, p) => n + p[1].length, 0) <= 900), TOPICS = window.FR_TOPICS || [];
  const BYID = {}; Q.forEach(q => { BYID[q.id] = q; });
  const TOPIC_NAME = {}; TOPICS.forEach(t => { TOPIC_NAME[t[0]] = t[1]; });
  const PALETTE = ["#8fa3c4", "#4de3ff", "#ff9f43", "#ffd166", "#ff5d8f", "#9d7bff", "#ff5252"];
  const TOPIC_COLOR = {}; TOPICS.forEach((t, i) => { TOPIC_COLOR[t[0]] = PALETTE[i % PALETTE.length]; });
  const TIERS = Scene.TIERS, MISS = Scene.MISS;
  const TIER_BASE = { 1: 20, 2: 45, 3: 70, 4: 95, 5: 105 };
  const MODES = {
    endless: { label: "ENDLESS DIVE", sub: "endless mix · every question" },
    topic: { label: "TOPIC DIVE", sub: "one topic · harder questions sink deeper" },
    exam: { label: "EXAM DIVE", sub: "20 questions · scored at the surface" },
    weak: { label: "WEAK AREAS", sub: "the questions you keep missing" },
    fresh: { label: "UNATTEMPTED", sub: "questions you have never seen" },
    random: { label: "RANDOM MIX", sub: "no difficulty ramp · pure shuffle" },
  };
  const EXAM_N = 20;

  const S = { mode: "endless", topic: null, run: null, q: null, phase: "home", timer: null, paused: false, sel: -1, order: [], dep: 0, scoreShown: 0, landD: null, tm: [], krillFrames: null, krillTick: 0 };

  /* ---------- small helpers ---------- */
  const fmt = n => Math.round(n).toLocaleString("en-US");
  function h(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function screen(name) { S.phase = name; app.dataset.screen = name; }
  function toast(msg) { const t = h("div", "toast", msg); app.appendChild(t); Sfx.toast(); setTimeout(() => t.remove(), 2500); }
  function rngSeed() { return (Math.random() * 4294967295) >>> 0; }
  function shuffle(a, r) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function iconBtn(btn, name) { btn.innerHTML = ""; btn.appendChild(Sprites.icon(name, "#e8f1ff", 2)); }
  function tierOf(points) { let t = TIERS[0]; TIERS.forEach(x => { if (points >= x.pts) t = x; }); return t; }
  function codeLines(q) { return q.b.reduce((n, p) => n + (p[0] === "c" ? p[1].split("\n").length : 0), 0); }
  function secondsFor(q) {
    const set = Store.settings().timer;
    if (set === "off") return 0;
    if (set !== "auto") return +set;
    return Math.min(60, 25 + Math.max(0, codeLines(q) - 3) * 3 + (q.o.some(o => o.length > 60) ? 5 : 0));
  }

  /* ---------- krill sprite ---------- */
  function buildKrill() {
    S.krillArt = Sprites.krillArt(Store.settings().skin, 128);
    drawKrill();
  }
  function drawKrill() {
    const c = $("krill"), g = c.getContext("2d"); g.clearRect(0, 0, c.width, c.height);
    g.imageSmoothingEnabled = false; if (S.krillArt) g.drawImage(S.krillArt, 0, 0);
  }
  function mascot(cls) { const k = $("krill"); k.className = ""; void k.offsetWidth; if (cls) k.classList.add(cls); }

  /* ---------- HUD ---------- */
  function hudDots() {
    const run = S.run, box = $("hDots"); box.innerHTML = "";
    const n = run ? run.rounds.length : 0, start = Math.floor(n / 7) * 7;
    for (let i = 0; i < 7; i++) {
      const idx = start + i, d = h("i");
      if (run && idx < run.rounds.length) d.className = run.rounds[idx].miss ? "miss" : "done";
      else if (run && idx === run.rounds.length && S.phase !== "landed") d.className = "cur";
      box.appendChild(d);
    }
    $("hPc").textContent = run ? (run.mode === "exam" ? "PROMPT " + Math.min(n + 1, EXAM_N) + " OF " + EXAM_N : "PROMPT " + (n + (S.phase === "landed" ? 0 : 1)) + " · SET " + (Math.floor(n / 7) + 1)) : "PROMPT 1";
  }
  /* score counts up over 700 ms (quartic ease-out); the gold tier overshoots and slams */
  let scoreTok = 0;
  function setScore(to, slam, instant) {
    const el = $("hScore"), from = S.scoreShown, tok = ++scoreTok; S.scoreShown = to;
    if (instant || from === to || Scene.reduce) { el.textContent = fmt(to); }
    else {
      const ms = slam ? 1100 : 700, t0 = performance.now();
      (function step(now) {
        if (tok !== scoreTok) return;
        const n = Math.min((now - t0) / ms, 1), o = 1 - Math.pow(1 - n, 4);
        el.textContent = fmt(n < 1 ? from + (to - from) * (slam && o < 0.9 ? 1.06 * o : o) : to);
        if (n < 1) requestAnimationFrame(step); else if (slam) { el.classList.add("slam"); later(() => el.classList.remove("slam"), 520); }
      })(t0);
    }
  }
  function renderDepth() { const t = fmt(S.dep) + "m", e = $("hDepth"); if (e.textContent !== t) e.textContent = t; }
  function crankTo(to) {       // gold landing: the depth number cranks up in 8 ticks
    const from = S.dep; let i = 0;
    const iv = setInterval(() => { i++; S.dep = Math.round(from + (to - from) * (1 - Math.pow(1 - i / 8, 2))); const e = $("hDepth"); e.classList.remove("crank"); void e.offsetWidth; e.classList.add("crank"); if (i >= 8) { clearInterval(iv); S.dep = to; } }, 110);
    S.tm.push(iv);
  }
  function later(fn, ms) { const id = setTimeout(fn, ms); S.tm.push(id); return id; }
  function clearLater() { S.tm.forEach(id => { clearTimeout(id); clearInterval(id); }); S.tm = []; }
  /* ---------- picking questions ---------- */
  function poolFor(run) {
    const st = id => Store.stat(id);
    if (run.mode === "topic" && run.opts && run.opts.ids) return run.opts.ids.map(id => BYID[id]).filter(Boolean);
    if (run.mode === "topic" && run.opts && run.opts.parts) return Q.filter(q => q.t === "examsim" && run.opts.parts.includes(Lesson.partOf(q)));
    if (run.mode === "topic") return Q.filter(q => q.t === run.topic);
    if (run.mode === "fresh") return Q.filter(q => !st(q.id));
    if (run.mode === "weak") {
      const weakTopics = new Set();
      TOPICS.forEach(t => { const m = topicMastery(t[0]); if (m.attempts >= 5 && m.acc < 0.6) weakTopics.add(t[0]); });
      const wrong = Q.filter(q => { const s = st(q.id); return s && (s.ok === 0 || (s.a >= 2 && s.c / s.a < 0.6)); });
      const set = new Set(wrong.map(q => q.id));
      return Q.filter(q => set.has(q.id) || (weakTopics.has(q.t) && !st(q.id)));
    }
    return Q;
  }
  function topicMastery(t) {
    let a = 0, c = 0, seen = 0, total = 0;
    Q.forEach(q => { if (q.t !== t) return; total++; const s = Store.stat(q.id); if (s) { seen++; a += s.a; c += s.c; } });
    return { total, seen, attempts: a, acc: a ? c / a : 0 };
  }
  const isOrdered = run => run.mode === "topic" && (run.topic === "examsim" || !!(run.opts && (run.opts.ids || run.opts.parts)));
  function pickQuestion() {
    const run = S.run;
    if (run.mode === "exam") { return run.examList[run.rounds.length] || null; }
    run.fromRetry = false;
    const dueI = run.retry.findIndex(r => r.due <= run.rounds.length);
    if (dueI >= 0) { run.fromRetry = true; return BYID[run.retry.splice(dueI, 1)[0].id]; }
    if (isOrdered(run)) { /* worksheet parts and mistake drills are played in order */
      if (!run.pool) run.pool = poolFor(run);
      if (run.ptr < run.pool.length) return run.pool[run.ptr++];
      if (run.retry.length) { run.fromRetry = true; return BYID[run.retry.shift().id]; }
      return null;
    }
    if (!run.pool) run.pool = poolFor(run);
    let cand = run.pool.filter(q => !run.recent.includes(q.id));
    if (!cand.length) { run.recent = run.recent.slice(-Math.floor(run.pool.length / 2)); cand = run.pool.filter(q => !run.recent.includes(q.id)); }
    if (!cand.length) return null;
    if (run.mode === "random") return cand[Math.floor(Math.random() * cand.length)];
    let target = 1 + 4 * (1 - Math.exp(-run.depth / 6000));
    const last = run.rounds.slice(-3);
    if (last.length === 3 && last.every(r => !r.miss)) target += 0.6;
    if (run.rounds.slice(-2).length === 2 && run.rounds.slice(-2).every(r => r.miss)) target -= 0.8;
    if (run.mode === "topic") target = Math.max(1, Math.min(5, target + 0.3));
    let total = 0; const w = cand.map(q => {
      const s = Store.stat(q.id);
      let x = Math.exp(-Math.abs(q.d - target) * 0.9);
      if (!s) x *= 1.5; else if (s.ok === 0) x *= 1.4; else if (s.ok === 1 && s.a >= 2) x *= 0.6;
      total += x; return x;
    });
    let r = Math.random() * total;
    for (let i = 0; i < cand.length; i++) { r -= w[i]; if (r <= 0) return cand[i]; }
    return cand[cand.length - 1];
  }
  function buildExam() {
    const by = {}; Q.forEach(q => (by[q.t] = by[q.t] || []).push(q));
    const rnd = Math.random, list = [];
    const tops = Object.keys(by);
    const weights = tops.map(t => Math.sqrt(by[t].length));
    const sum = weights.reduce((a, b) => a + b, 0);
    tops.forEach((t, i) => { const n = Math.max(0, Math.round(EXAM_N * weights[i] / sum)); shuffle(by[t].slice(), rnd).slice(0, n).forEach(q => list.push(q)); });
    while (list.length < EXAM_N) { const q = Q[Math.floor(rnd() * Q.length)]; if (!list.includes(q)) list.push(q); }
    list.length = EXAM_N;
    list.sort((a, b) => a.d - b.d + (rnd() - 0.5) * 1.2);
    return list;
  }

  /* ---------- dive lifecycle ---------- */
  function startDive(mode, topic, opts) {
    Sfx.unlock(); Sfx.click();
    S.mode = mode; S.topic = topic || null;
    const run = { mode, topic: topic || null, opts: opts || {}, ptr: 0, retry: [], tries: {}, depth: 0, score: 0, rounds: [], recent: [], correct: 0, streak: 0, bestStreak: 0, t0: Date.now() };
    if (mode === "exam") run.examList = buildExam();
    S.run = run;
    const pool = mode === "exam" ? run.examList : poolFor(run);
    if (!pool.length) {
      toast(mode === "fresh" ? "you have seen every question. mixed dive instead" : mode === "weak" ? "no weak spots yet. mixed dive instead" : "no questions here yet");
      S.mode = "endless"; run.mode = "endless"; run.pool = Q;
    }
    Store.bumpDive(); clearLater(); killSink(); S.dep = 0; S.landD = null; $("landed").style.transform = "";
    $("hDepth").textContent = "0m"; setScore(0, false, true); hudDots();
    closePanels();
    krillReset(); mascot("");
    panCam(Scene.camFor(0), 3000);
    Sfx.drone(0);
    nextRound(true);
  }
  /* =====================================================================================
     THE DIVE: camera, krill follow, answer chip sink, tier lines, per-tier effects.
     Motion constants (durations, easings, shake curves, smoothing rates) follow the reference.
     Depth is in metres, 2 px per metre; the camera chases `target` (rate 6/s) with a slow bob.
     ===================================================================================== */
  const lerp = (a, b, t) => a + (b - a) * t, rnd = (a, b) => a + Math.random() * (b - a);
  const stageW = () => $("stage").clientWidth;
  const vX = () => stageW() / 2 - (stageW() < 700 ? 24 : 0);
  const egCam = e => e + (Scene.anchorY / innerHeight - 0.5) * innerHeight / 2;      // camera that centres depth e mid-screen
  const EASE = { sine: Scene.easeInOutSine, cubic: Scene.easeInOutCubic };
  const outCubic = e => 1 - Math.pow(1 - e, 3);
  let D = null, panTok = 0;                                                         // D: the sink in progress

  /* camera pans (cubic in-out on the target; the camera itself smooths on top) */
  function panCam(to, ms) {
    const from = Scene.target, t0 = performance.now(), tok = ++panTok;
    (function pan(now) { if (tok !== panTok) return; const p = Math.min(1, (now - t0) / ms); Scene.cam = from + (to - from) * Scene.easeInOutCubic(p); if (p < 1) requestAnimationFrame(pan); })(t0);
  }

  /* krill: eases toward a goal that depends on the phase (rate 2.6/s, 3.4 perched, 4.6 orbiting) */
  const K = { x: 0, y: 0, rot: 0, mode: "round", orbit: null, perch: null, gold: false, lastB: 0, lastG: 0, e: 0 };
  function krillReset() {
    const n = stageW(); K.mode = "round"; K.orbit = K.perch = null; K.x = n * 0.72; K.y = Scene.yOf(0) + 105; K.rot = 0; K.gold = false; K.e = 0;
    const w = $("krillWrap"); w.classList.remove("gold", "gilding"); w.style.opacity = 1; Scene.FX.swarm(null);
  }
  function krillGoal(t) {
    const n = stageW(), H = innerHeight;
    if (K.orbit) return { x: K.orbit.x + 44 * Math.cos(1.5 * t) * (1 + 3.5 * K.e), y: Scene.yOf(K.orbit.d) + 24 * Math.sin(1.5 * t) * (1 + 3.5 * K.e), rot: 18 * Math.sin(1.5 * t), k: 4.6 };
    if (K.perch && K.perch.isConnected) { const r = K.perch.getBoundingClientRect(), s = $("stage").getBoundingClientRect(); return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2, rot: 0, k: 3.4, perched: true }; }
    if (K.mode === "plunge" && D) return { x: Math.min(vX() + 95, n - 44), y: Scene.yOf(D.eL) - 14, rot: 24, k: 2.6 };
    if (K.mode === "landed") return { x: 0.16 * n, y: 0.236 * H, rot: -8, k: 2.6 };
    /* round: hover above the answer block so the shrimp never covers an option */
    const o = $("opts"), s = $("stage").getBoundingClientRect();
    let y = 0.754 * H;
    if (o && o.offsetParent !== null) { const r = o.getBoundingClientRect(); if (r.height > 0) y = Math.min(y, r.top - s.top - (innerWidth >= 700 ? 52 : 40)); }
    return { x: Math.max(40, 0.044 * n), y: Math.max(y, 0.4 * H), rot: 0, k: 2.6 };
  }
  function krillTick(dt, t) {
    const g = krillGoal(t), a = 1 - Math.exp(-g.k * dt);
    K.x += (g.x - K.x) * a; K.y += (g.y - K.y) * a; K.rot += (g.rot - K.rot) * a;
    const bob = Math.sin(1.7 * t) * (g.perched ? 3 : 6), kh = innerWidth >= 700 ? 44 : 32;
    $("krillWrap").style.transform = "translate3d(" + (K.x - kh).toFixed(1) + "px," + (K.y - kh + bob).toFixed(1) + "px,0) rotate(" + (K.rot + Math.sin(1.1 * t) * (g.perched ? 1.5 : 4)).toFixed(2) + "deg)";
    if (Scene.reduce) return;
    if (t - K.lastB > 2.2 + Math.random()) { K.lastB = t; Scene.FX.bubble(K.x + 20, K.y + bob - 8, 1.5 + 2 * Math.random()); }
    if (K.gold && t - K.lastG > 0.55) { K.lastG = t; Scene.FX.gold(K.x, K.y + bob + 4, 1); }
  }
  let reactTm = 0;
  function react(cls, ms) { mascot(cls); clearTimeout(reactTm); if (cls && ms) reactTm = setTimeout(() => $("krill").classList.remove(cls), ms); }

  /* screen effects */
  function shake() { app.classList.remove("shake"); void app.offsetWidth; app.classList.add("shake"); later(() => app.classList.remove("shake"), 520); }
  function zap() { const c = $("crt"); c.classList.remove("zap"); void c.offsetWidth; c.classList.add("zap"); }
  function flashFx(color, times, ms) {
    const f = $("flash"); let n = 0;
    const go = () => { f.style.transition = "none"; f.style.background = color; f.style.opacity = ".42"; requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transition = "opacity " + ms + "ms ease-out"; f.style.opacity = "0"; })); if (++n < times) later(go, 2.1 * ms); };
    go();
  }
  function spot(x, y, r) { const d = $("dim"), l = r || 66; d.style.background = "radial-gradient(circle at " + x + "px " + y + "px, transparent " + l + "px, rgba(2,4,10,.72) " + (l + 90) + "px, rgba(2,4,10,.96) " + (l + 260) + "px)"; }
  function ticketSwarm(dur) {
    const n = stageW(), H = innerHeight, cnt = n < 700 ? 8 : 11, st = $("stage");
    for (let i = 0; i < cnt; i++) {
      const el = Sprites.creature("fish", "#4de3ff", "#0b1526", 2); el.className = "swarm"; el.style.width = el.style.height = "54px"; st.appendChild(el);
      const l = i % 2 === 0, a = l ? -70 : n + 70, b = l ? n + 70 : -70, y0 = 0.42 * H + rnd(-130, 130), delay = 110 * i, len = rnd(1300, 2000), f = l ? 1 : -1;
      el.animate([{ transform: "translate(" + a + "px," + y0 + "px) scaleX(" + f + ")" }, { transform: "translate(" + (a + b) / 2 + "px," + (0.42 * H + rnd(-30, 30)) + "px) scaleX(" + f + ") rotate(" + rnd(-14, 14) + "deg)", offset: 0.5 }, { transform: "translate(" + b + "px," + (y0 + rnd(-60, 60)) + "px) scaleX(" + f + ")" }], { duration: len, delay, easing: "cubic-bezier(.45,.05,.55,.95)", fill: "both" });
      setTimeout(() => el.remove(), Math.min(delay + len + 100, dur + 1400));
    }
  }

  /* the sink: the answer chip falls from 90 m below to the tier depth; camera, krill, bubbles and tier lines follow it */
  function startSink(tier, from, chipText) {
    ++panTok; killSink();
    const chip = document.createElement("div"); chip.id = "chip"; chip.className = "px sm"; chip.textContent = chipText; chip.style.setProperty("--cc", tier.color);
    const gold = tier.id === "krillion"; if (gold) chip.classList.add("gold");
    $("world").appendChild(chip);
    const h = from + 90, d = from + tier.pts * 10;
    D = { tier, from, h, d, eL: h, eC: 0, chip, t0: performance.now(), dur: tier.ms * (Scene.reduce ? 0.3 : 1), ease: EASE[tier.ease] || EASE.cubic, dep0: S.dep, done: null };
    Scene.chipD = h; K.mode = "plunge";
    Scene.FX.glow({ x: vX(), d: h, fish: tier.id === "schooler" ? Sprites.creature("fish", "#4de3ff", "#0b1526", 1) : null });
    const id = tier.id;
    if (id === "plankton") react("sad", D.dur + 800);
    else if (id === "tooclever") { flashFx("rgba(255,159,67,.7)", 3, 130); shake(); react("faint", 2400); ticketSwarm(D.dur); }
    else if (id === "rare") { flashFx("rgba(255,82,82,.4)", 1, 220); Scene.FX.cloud(vX(), Scene.yOf(h), 10); react("", 0); }
    else if (id === "deepcut") { $("dim").classList.add("on"); react("", 0); }
    else if (id === "krillion") {
      flashFx("rgba(255,209,102,.45)", 1, 180); react("", 0); K.e = 0;
      Scene.FX.swarm({ items: Scene.FX.swarmItems(stageW() < 700 ? 14 : 20), mode: "follow", e: 0, fn: () => ({ x: vX() + (D ? D.eC : 0), d: D ? D.eL : h }) });
    } else react("", 0);
  }
  function killSink() {
    if (D && D.chip) D.chip.remove(); D = null; Scene.chipD = null; Scene.FX.glow(null);
    const c = document.getElementById("chip"); if (c) c.remove();
  }
  function sinkTick(dt, now) {
    const p = Math.min(1, (now - D.t0) / D.dur), u = D.ease(p), id = D.tier.id;
    D.eL = lerp(D.h, D.d, u); Scene.chipD = D.eL; Scene.target = egCam(D.eL + 30);
    let rot;
    if (id === "plankton") { D.eC = 36 * Math.sin(7 * u) * (1 - 0.25 * u); rot = 0.55 * D.eC; }
    else if (id === "tooclever") { D.eC = 7 * Math.sin(42 * u) + rnd(-2, 2); rot = rnd(-3, 3); }
    else if (id === "krillion") { D.eC = Math.sin(24 * u) * (1 - u) * 26; rot = 0.5 * D.eC; }
    else { D.eC = Math.sin(16 * u) * (1 - u) * 14; rot = 0.4 * D.eC; }
    const y = Scene.yOf(D.eL), x = vX() + D.eC;
    D.chip.style.transform = "translate3d(calc(-50% + " + D.eC.toFixed(2) + "px)," + y.toFixed(1) + "px,0) rotate(" + rot.toFixed(2) + "deg)";
    const g = Scene.FX; const f = Math.min(2, dt * 60);                         // spawn odds are per 60 fps frame
    if (!Scene.reduce) {
      if (id === "plankton") { if (Math.random() < 0.25 * f) g.bubble(x + rnd(-30, 30), y, 1.2 + 1.8 * Math.random(), "143,163,196", true); }
      else if (id === "rare") { if (Math.random() < 0.09 * f) g.cloud(x + rnd(-20, 20), y - 10, 3); }
      else if (id === "krillion") { if (Math.random() < 0.5 * f) g.bubble(x + rnd(-30, 30), y, 1.5 + 2 * Math.random()); }
      else if (id === "deepcut") { spot(x, y); if (Math.random() < 0.3 * f) g.bubble(x + rnd(-20, 20), y, 1 + 2 * Math.random()); }
      else if (Math.random() < 0.6 * f) g.bubble(x + rnd(-34, 34), y + rnd(-8, 4), 1.5 + 2.5 * Math.random());
    }
    g.glow({ x, d: D.eL, fish: id === "schooler" ? (g._fish || (g._fish = Sprites.creature("fish", "#4de3ff", "#0b1526", 1))) : null });
    if (id !== "krillion") { S.dep = lerp(D.dep0, D.d, u); }
    if (p >= 1) { const fin = D; killSink(); fin.done(fin); }
  }
  function nextRound(first) {
    const run = S.run; if (!run) return; hideLesson();
    if (run.mode === "exam" && run.rounds.length >= EXAM_N) return finish();
    const q = pickQuestion(); if (!q) { if (!isOrdered(run)) toast("pool exhausted"); return finish(); }
    S.q = q; run.recent.push(q.id); if (run.recent.length > 60) run.recent.shift();
    // options (shuffled when the wording never refers to other options)
    const idx = q.o.map((_, i) => i); if (q.x) shuffle(idx, Sprites.rng(rngSeed()));
    S.order = idx; S.sel = -1;
    renderCard(q); renderOptions(q);
    $("card").classList.remove("out"); $("card").style.display = "";
    killSink(); K.mode = "round"; K.orbit = null; $("krillWrap").style.opacity = 1;
    if (first) Scene.clearTierLines(); else {
      Scene.fadeTierLines(); const ld = $("landed"); ld.classList.add("fade"); later(() => { ld.classList.remove("fade"); ld.style.transform = ""; }, 650);
      $("dim").classList.remove("on"); react("", 0); panCam(Scene.camFor(run.depth), 2200);
    }
    S.landD = null;
    screen("intro"); hudDots(); fitDock();
    let n = 3; const pn = $("pillN"); pn.textContent = n; Sfx.count(n);
    clearInterval(S.pre);
    S.pre = setInterval(() => {
      if (S.phase !== "intro") return clearInterval(S.pre);
      n--; if (n > 0) { pn.textContent = n; Sfx.count(n); return; }
      clearInterval(S.pre); Sfx.count(0); screen("prompt"); hudDots(); startTimer(secondsFor(q));
    }, 1000);
  }

  function renderCard(q) {
    const box = $("cardIn"); box.innerHTML = "";
    const r = h("div", "round"); r.appendChild(h("span", "", "PROMPT " + (S.run.rounds.length + 1) + (S.run.fromRetry ? " · RETRY" : "") + (isOrdered(S.run) && S.run.pool ? " · " + Math.min(S.run.ptr, S.run.pool.length) + "/" + S.run.pool.length : "")));
    const lvl = h("em", "", (TOPIC_NAME[q.t] || q.t).toUpperCase() + " · LVL " + q.d); r.appendChild(lvl); box.appendChild(r);
    const st = h("div", "stem");
    q.b.forEach(p => { if (p[0] === "c") st.appendChild(h("pre", "code", p[1])); else st.appendChild(h("p", "", p[1])); });
    box.appendChild(st);
    box.appendChild(h("div", "hint", "▼ harder questions sink deeper ▼"));
    $("card").classList.toggle("wide", codeLines(q) > 8);
  }
  function renderOptions(q) {
    const box = $("opts"); box.innerHTML = "";
    S.order.forEach((oi, pos) => {
      const b = h("button", "opt"); b.dataset.pos = pos;
      b.appendChild(h("span", "k", "ABCDE"[pos])); b.appendChild(h("span", "t", q.o[oi]));
      b.addEventListener("click", () => selectOpt(pos));
      box.appendChild(b);
    });
    $("btnDive").disabled = true;
    const pk = $("pick"); pk.textContent = Store.settings().tapAnswer ? "tap an answer to dive" : "pick an answer · A–E"; pk.className = "input ph";
  }
  function fitDock() { requestAnimationFrame(() => { const d = $("dock"); document.documentElement.style.setProperty("--dock-h", d.offsetHeight + "px"); fitCard(); }); }
  /* make the whole question visible: move the card up, then shrink the type, before ever scrolling */
  function fitCard() {
    const card = $("card"), st = card.querySelector(".stem"); if (!st) return;
    const H = innerHeight, avail = H - $("dock").offsetHeight - 12, minTop = innerWidth < 700 ? 122 : 84;
    const codes = [...st.querySelectorAll(".code")], pars = [...st.querySelectorAll("p")];
    card.style.top = ""; st.style.maxHeight = "none"; st.style.fontSize = ""; codes.forEach(c => { c.style.fontSize = ""; c.style.lineHeight = ""; });
    const base = parseFloat(getComputedStyle(st).fontSize), cbase = codes.length ? parseFloat(getComputedStyle(codes[0]).fontSize) : 0;
    let k = 0;
    for (;;) {
      const top = card.offsetTop, hgt = card.offsetHeight;
      if (top + hgt <= avail) break;
      if (minTop + hgt <= avail) { card.style.top = Math.max(minTop, avail - hgt) + "px"; break; }
      card.style.top = minTop + "px";
      if (k >= 24) { st.style.maxHeight = Math.max(80, avail - minTop - (hgt - st.offsetHeight)) + "px"; break; }
      const small = innerWidth < 700;
      k++; st.style.fontSize = Math.max(small ? 12 : 16, base - k * 1.5) + "px"; codes.forEach(c => { c.style.fontSize = Math.max(small ? 8 : 14, cbase - k * 1.25) + "px"; c.style.lineHeight = small && k > 8 ? "1" : ""; });
    }
  }
  function selectOpt(pos) {
    if (S.phase !== "prompt" || S.paused) return;
    S.sel = pos; Sfx.select();
    document.querySelectorAll(".opt").forEach(o => o.classList.toggle("sel", +o.dataset.pos === pos));
    $("btnDive").disabled = false;
    const pk = $("pick"); pk.textContent = "ABCDE"[pos] + " · " + S.q.o[S.order[pos]].replace(/\s*\n\s*/g, " ⏎ "); pk.className = "input has";
    if (Store.settings().tapAnswer) submit(false);
  }

  /* ---------- timer ---------- */
  function startTimer(sec) {
    clearInterval(S.timer); S.total = sec; S.t0 = performance.now(); S.remain = sec * 1000; S.lastWhole = null;
    const son = $("sonar"), fuse = $("fuse"), fi = $("fuseI");
    son.classList.remove("hot"); fuse.classList.remove("hot");
    if (!sec) { $("sonarN").textContent = "∞"; fi.style.transform = "scaleX(1)"; return; }
    S.endAt = performance.now() + sec * 1000;
    S.timer = setInterval(() => {
      if (S.paused || S.phase !== "prompt") return;
      S.remain = Math.max(0, S.endAt - performance.now());
      const whole = Math.ceil(S.remain / 1000);
      $("sonarN").textContent = whole; fi.style.transform = "scaleX(" + (S.remain / (sec * 1000)).toFixed(3) + ")";
      const hot = whole <= 5; son.classList.toggle("hot", hot); fuse.classList.toggle("hot", hot); $("edge").classList.toggle("on", hot && whole > 0);
      if (whole !== S.lastWhole) { S.lastWhole = whole; if (hot && whole > 0) Sfx.tick(true); }
      if (S.remain <= 0) { clearInterval(S.timer); submit(true); }
    }, 100);
  }
  function stopTimer() { clearInterval(S.timer); $("edge").classList.remove("on"); }

  /* ---------- answering ---------- */
  function submit(timedOut) {
    if (S.phase !== "prompt") return;
    const q = S.q, run = S.run;
    if (!timedOut && S.sel < 0) return;
    stopTimer();
    const spent = S.total ? (S.total * 1000 - S.remain) : (performance.now() - S.t0);
    const chosenOrig = timedOut ? -1 : S.order[S.sel];
    const ok = !timedOut && chosenOrig === q.a;
    const frac = S.total ? Math.max(0, S.remain / (S.total * 1000)) : 0.6;
    let tier = MISS, pts = 0;
    if (ok) { const raw = TIER_BASE[q.d] * (0.5 + 0.5 * frac); tier = tierOf(raw); pts = tier.pts; }
    Store.record(q.id, ok, spent);
    const rec = { id: q.id, t: q.t, d: q.d, miss: !ok, tier: tier.id, pts, ms: Math.round(spent), timeout: !!timedOut };
    rec.pick = timedOut ? null : q.o[chosenOrig]; rec.retry = !!run.fromRetry;
    run.rounds.push(rec); run.n = run.rounds.length;
    if (!ok && run.mode !== "exam") { const k = run.tries[q.id] || 0; if (k < 2) { run.tries[q.id] = k + 1; run.retry.push({ id: q.id, due: run.rounds.length + 3 }); } }
    if (ok) { run.correct++; run.streak++; run.bestStreak = Math.max(run.bestStreak, run.streak); } else run.streak = 0;
    const from = run.depth; run.depth += pts * 10; run.score += pts;
    document.querySelectorAll(".opt").forEach(o => {
      const pos = +o.dataset.pos, oi = S.order[pos]; o.classList.toggle("ok", oi === q.a); o.classList.toggle("bad", !ok && pos === S.sel);
    });
    // submit: zap, burst of bubbles from the answer box, card falls away, dock drops, then the sink (or a miss)
    zap(); Sfx.dive();
    { const ir = $("pick").getBoundingClientRect(), sr = $("stage").getBoundingClientRect(); for (let i = 0; i < 12; i++) Scene.FX.bubble(ir.left - sr.left + rnd(0, ir.width), ir.top - sr.top + rnd(0, ir.height), 2 + 3 * Math.random()); }
    const card = $("card"); card.classList.add("out"); screen("sink");
    later(() => { card.style.display = "none"; }, 650);
    const chipText = timedOut ? "TIME'S UP" : "“" + trunc(q.o[chosenOrig]) + "”";
    Scene.FX.burst(vX(), Scene.yOf(from + 60), "#4de3ff", 12, 0.6);
    if (ok) {
      Scene.addTierLines(from); Scene.onLine = L => { Sfx.line(); if (D && L.tier !== D.tier.id) Scene.FX.burst(vX(), Scene.yOf(L.w), L.color, 7, 0.5); };
      startSink(tier, from, chipText); Sfx.sink && Sfx.sink();
      D.done = () => land(rec, tier, from);
    } else {
      Sfx.miss(); shake(); zap(); flashFx("rgba(61,79,110,.5)", 1, 200); react("sad", 2600);
      later(() => land(rec, MISS, from), 900);
    }
  }
  function trunc(s) { s = s.replace(/\s*\n\s*/g, " ⏎ "); return s.length > 26 ? s.slice(0, 25) + "…" : s; }

  /* what happens the moment each tier touches down */
  function landFx(tier, d) {
    const n = stageW(), x = vX(), y = Scene.yOf(d), id = tier.id, F = Scene.FX;
    Sfx.drone(Math.min(1, d / 7000));
    if (id === "miss") return;
    if (id === "plankton") { F.burst(x, y, "#8fa3c4", 8, 0.4); }
    else if (id === "tooclever") { flashFx("rgba(255,159,67,.6)", 2, 130); shake(); F.burst(x, y, tier.color, 18, 0.7); }
    else if (id === "schooler") { F.burst(x, y, tier.color, 22, 0.8); }
    else if (id === "rare") { F.cloud(x, y, 22); F.burst(x, y, tier.color, 26, 0.9); shake(); flashFx("rgba(255,82,82,.45)", 1, 240); }
    else if (id === "deepcut") { spot(x, y, 200); F.burst(x, y, tier.color, 18, 0.7); later(() => $("dim").classList.remove("on"), 2300); }
    else if (id === "krillion") {
      K.orbit = { x, d }; K.e = 0; flashFx("rgba(255,209,102,.35)", 1, 220); react("celebrate", 1250);
      const sw = { items: F.swarmItems(n < 700 ? 14 : 20), mode: "hold", e: 0, x, d }; F.swarm(sw);
      later(() => {
        K.gold = true; const w = $("krillWrap"); w.classList.add("gold"); w.classList.remove("gilding"); void w.offsetWidth; w.classList.add("gilding"); later(() => w.classList.remove("gilding"), 1200);
        F.burst(K.x, K.y, "#ffd166", 16, 0.7); F.gold(K.x, K.y, 12);
        const t0 = performance.now(); (function ex(now) { const p = Math.min(1, (now - t0) / 1500); sw.e = K.e = outCubic(p); if (p < 1) requestAnimationFrame(ex); else { F.swarm(null); K.orbit = null; K.e = 0; } })(t0);
        setScore(S.run.score, true);
        later(() => crankTo(S.run.depth), 350);
        later(() => { K.perch = document.querySelector("#landIn .land-ic"); }, 900);
      }, 1000);
    }
  }
  /* ---------- the lesson sheet: translation, why, trick and new words after every question ---------- */
  let lessonTm = 0;
  function hideLesson() { clearTimeout(lessonTm); const l = $("lesson"); l.classList.remove("show", "up"); $("landed").classList.remove("tight"); }
  function toggleLesson(open) {
    const l = $("lesson"), b = $("btnLesson"); l.classList.toggle("show", open);
    if (open) { void l.offsetWidth; l.classList.add("up"); } else l.classList.remove("up");
    if (b) b.style.display = open ? "none" : "";
    if (open) $("lessonBody").scrollTop = 0;
  }
  function showLesson(q, picked, ok) {
    hideLesson();
    const body = $("lessonBody"); body.innerHTML = ""; body.appendChild(Lesson.build(q, picked, ok, { open: (pt, tp) => (pt ? Study.pageLesson(pt) : Study.pageTopic(tp)) }));
    body.appendChild(h("div", "lprov", "answers and notes written for this practice · check them against your own notes" + (Store.settings().showSource && q.s ? " · " + q.s : "")));
    lessonTm = setTimeout(() => {
      if (S.phase !== "landed") return;
      const l = $("lesson"), r = $("landIn").getBoundingClientRect(), bottom = 84, minH = 190;
      const top = Math.min(r.bottom + 6, innerHeight - bottom - minH);
      l.style.top = Math.max(top, 56) + "px"; l.style.bottom = bottom + "px";
      $("landed").classList.toggle("tight", top < r.bottom);
      toggleLesson(true);
    }, 1100);
  }
  function land(rec, tier, from) {
    const run = S.run, q = S.q, landD = tier.id === "miss" ? from + 40 : from + tier.pts * 10;
    killSink(); K.mode = "landed";
    S.landD = landD; Scene.target = egCam(landD + 30); Scene.fadeTier(tier.id === "miss" ? "" : tier.id);
    screen("landed");
    if (tier.id === "miss") S.dep = from; else if (tier.id !== "krillion") S.dep = landD;
    if (tier.id !== "miss" && tier.id !== "krillion") setScore(run.score, false);
    if (tier.id === "krillion") Sfx.gold(); else if (tier.id !== "miss") Sfx.land(tier.id);
    landFx(tier, landD);
    const li = $("landIn"); li.innerHTML = ""; li.style.setProperty("--tc", tier.color);
    li.style.animation = "none"; void li.offsetWidth; li.style.animation = "";
    const ic = h("div", "land-ic");
    if (tier.id === "miss") ic.style.display = "none"; ic.appendChild(Sprites.hasTierIcon(tier.id) ? Sprites.tierIcon(tier.id, 56) : Sprites.creature(tier.id === "miss" ? "jelly" :["fish", "fish", "fish", "angler", "squid", "whale"][TIERS.findIndex(t => t.id === tier.id)], tier.color, "#0b1526", 3)); li.appendChild(ic);
    li.appendChild(h("h2", "tier", tier.id === "miss" ? "NOTHING LANDED" : tier.name)).style.margin = 0;
    const correctText = q.o[q.a];
    if (tier.id === "miss") {
      li.appendChild(h("div", "ans", rec.timeout ? "—" : "“" + trunc(q.o[S.order[S.sel]]) + "”"));
      li.appendChild(Object.assign(h("div", "pts"), { innerHTML: "<b>+0 PTS</b>" }));
      li.appendChild(h("div", "sub", rec.timeout ? "the clock beat you to it." : "never made it onto the reef."));
    } else {
      li.appendChild(h("div", "ans", "“" + trunc(correctText) + "”"));
      li.appendChild(Object.assign(h("div", "pts"), { innerHTML: "<b>+" + tier.pts + " PTS</b>" }));
      li.appendChild(h("div", "sub", tier.blurb));
    }
    showLesson(q, tier.id === "miss" && !rec.timeout ? q.o[S.order[S.sel]] : null, tier.id !== "miss");
    const last = (run.mode === "exam" && run.rounds.length >= EXAM_N) || (isOrdered(run) && run.pool && run.ptr >= run.pool.length && !run.retry.length);
    const nw = $("nextWrap"); nw.innerHTML = "";
    const lb = h("button", "btn-lesson", "LESSON ▲"); lb.id = "btnLesson"; lb.style.display = "none"; lb.addEventListener("click", () => { Sfx.click(); toggleLesson(true); }); nw.appendChild(lb);
    const nb = h("button", "btn-next", last ? "SURFACE ▲" : "DESCEND ▼"); nb.id = "btnNext"; nb.addEventListener("click", () => { Sfx.click(); last ? finish() : nextRound(); }); nw.appendChild(nb);
    nw.style.animation = "none"; void nw.offsetWidth; nw.style.animation = "";
    setTimeout(() => nb.focus({ preventScroll: true }), 50);
    hudDots();
  }

  /* ---------- finishing ---------- */
  function band(avg) { return avg < 21.4 ? TIERS[0] : avg < 35.7 ? TIERS[2] : avg < 50 ? TIERS[3] : avg < 64.1 ? TIERS[4] : TIERS[5]; }
  function finish() {
    const run = S.run; if (!run) return;
    stopTimer(); Sfx.stopDrone(); hideLesson();
    if (run.rounds.length) Store.pushSession({ ts: Date.now(), mode: run.mode, topic: run.topic, depth: run.depth, score: run.score, n: run.rounds.length, correct: run.correct, bestStreak: run.bestStreak });
    Scene.clearTierLines();
    clearLater(); killSink(); Scene.FX.clear(); $("dim").classList.remove("on"); screen("done"); $("krillWrap").style.opacity = 0;
    const d = $("doneIn"); d.innerHTML = "";
    const n = run.rounds.length, avg = n ? run.score / n : 0, b = n ? band(avg) : TIERS[0];
    d.appendChild(h("h1", "", "DIVE COMPLETE"));
    d.appendChild(h("div", "sub2", MODES[run.mode].label + (run.topic ? " · " + TOPIC_NAME[run.topic].toUpperCase() : "")));
    const big = h("div", "big"); big.appendChild(h("div", "s", fmt(run.score))); big.appendChild(h("div", "d", fmt(run.depth) + "m")); d.appendChild(big);
    const bd = h("div", "band", b.name); bd.style.color = b.color; bd.style.textShadow = "0 0 18px " + b.color; d.appendChild(bd);
    const stats = h("div", "stats");
    [["ANSWERED", n], ["CORRECT", run.correct, "gd"], ["ACCURACY", n ? Math.round(100 * run.correct / n) + "%" : "-"], ["BEST STREAK", run.bestStreak, "pk"], ["TIME", fmtTime(Date.now() - run.t0)]].forEach(s => {
      const c = h("div", "stat"); c.appendChild(h("div", "l", s[0])); c.appendChild(h("div", "v" + (s[2] ? " " + s[2] : ""), String(s[1]))); stats.appendChild(c);
    });
    d.appendChild(stats);
    d.appendChild(Study.reviewBlock(run.rounds, ids => { $("done").classList.remove("on"); startDive("topic", null, { ids }); }, pt => Study.pageLesson(pt)));
    d.appendChild(h("div", "h2", "THE DIVE LOG"));
    const cv = h("canvas", "chart"); cv.width = 720; cv.height = 280; d.appendChild(cv); drawLog(cv, run);
    d.appendChild(h("div", "h2", "THE BEARING"));
    const tb = h("table", "tbl"); tb.innerHTML = "<tr><th>#</th><th>TOPIC</th><th>TIER</th><th class='n'>PTS</th><th class='n'>SEC</th></tr>";
    run.rounds.slice().reverse().slice(0, 60).forEach((r, i) => {
      const tr = h("tr"); const T = TIERS.find(t => t.id === r.tier) || MISS;
      [n - i, (TOPIC_NAME[r.t] || r.t), r.timeout ? "TIME UP" : T.name, r.pts, (r.ms / 1000).toFixed(1)].forEach((v, j) => { const td = h("td", j > 2 ? "n" : "", String(v)); if (j === 2) td.style.color = T.color; tr.appendChild(td); });
      tb.appendChild(tr);
    });
    d.appendChild(tb);
    const br = h("div", "btnrow");
    const again = h("button", "btn-descend px sm", "DIVE AGAIN"); again.addEventListener("click", () => { $("done").classList.remove("on"); startDive(run.mode, run.topic); });
    const menu = h("button", "btn-keep px sm", "MENU"); menu.addEventListener("click", () => { goHome(); });
    br.appendChild(again); br.appendChild(menu); d.appendChild(br);
    $("done").classList.add("on"); $("done").scrollTop = 0;
    S.run = null;
  }
  function fmtTime(ms) { const s = Math.round(ms / 1000), m = Math.floor(s / 60); return m + ":" + String(s % 60).padStart(2, "0"); }
  function drawLog(cv, run) {
    const g = cv.getContext("2d"), W = cv.width, H = cv.height; g.fillStyle = "#07101f"; g.fillRect(0, 0, W, H);
    const grd = g.createLinearGradient(0, 40, 0, H); grd.addColorStop(0, "#123a5e"); grd.addColorStop(1, "#050a14"); g.fillStyle = grd; g.fillRect(0, 40, W, H);
    g.fillStyle = "#9ad6ef"; g.fillRect(0, 0, W, 40); g.imageSmoothingEnabled = false;
    const boat = Sprites.boatFrames(2)[0]; g.drawImage(boat, 16, 40 - boat.height + 6);
    const rs = run.rounds.slice(-30), n = rs.length, maxD = Math.max(1, run.depth);
    let acc = run.depth - rs.reduce((a, r) => a + r.pts * 10, 0);
    rs.forEach((r, i) => {
      acc += r.pts * 10; const T = TIERS.find(t => t.id === r.tier) || MISS;
      const x = 70 + (W - 110) * (n > 1 ? i / (n - 1) : 0.5), y = 60 + (H - 90) * (acc / maxD);
      g.strokeStyle = T.color; g.globalAlpha = r.miss ? 0.35 : 0.75; g.lineWidth = 2; g.beginPath(); g.moveTo(60, 38); g.lineTo(x, y); g.stroke(); g.globalAlpha = 1;
      const kind = r.miss ? "jelly" : ["fish", "fish", "fish", "angler", "squid", "whale"][TIERS.findIndex(t => t.id === r.tier)];
      const sp = Sprites.creature(kind, T.color, "#0b1526", 1); g.drawImage(sp, Math.round(x - sp.width / 2), Math.round(y - sp.height / 2));
    });
    g.fillStyle = "#7d93b8"; g.font = "16px VT323, monospace"; g.fillText("last " + n + " rounds · line colour = tier", W - 250, H - 8);
  }

  /* ---------- pages ---------- */
  function closePanels() { $("menu").classList.remove("on"); S.paused = false; ["pageTopics", "pageLog", "pageStudy", "done"].forEach(i => $(i).classList.remove("on")); $("backBtn").hidden = true; }
  function goHome() {
    hideLesson();
    closePanels(); stopTimer(); Sfx.stopDrone(); Scene.clearTierLines(); S.run = null;
    clearLater(); killSink(); Scene.FX.clear(); $("dim").classList.remove("on"); $("landed").style.transform = ""; S.landD = null; S.dep = 0;
    screen("home"); const wrap = $("krillWrap"); wrap.style.opacity = 0; wrap.classList.remove("gold", "gilding"); K.gold = false; K.orbit = K.perch = null;
    $("card").style.display = "none"; $("hDepth").textContent = "0m"; setScore(0, false, true);
    panCam(Scene.homeCam(), 1400);
    $("diveNo").textContent = MODES[S.mode].label + (S.topic ? " · " + TOPIC_NAME[S.topic].toUpperCase() : "") + " #" + Store.nextDiveNo();
    $("hPc").textContent = "SURFACE";
  }
  function showPage(id, bodyFn) {
    closePanels(); const pg = $(id); $("backBtn").hidden = false; pg.classList.add("on"); pg.scrollTop = 0; bodyFn();
  }
  function pageTopics() {
    showPage("pageTopics", () => {
      const box = $("topicsIn"); box.innerHTML = "";
      box.appendChild(h("h1", "", "TOPIC DIVES")); box.appendChild(h("div", "sub2", "themed packs · pick one and dive"));
      const grid = h("div", "grid2");
      TOPICS.forEach(t => {
        const m = topicMastery(t[0]); if (!m.total) return;
        const b = h("button", "pack"); b.style.setProperty("--pc", TOPIC_COLOR[t[0]] || "#4de3ff");
        const art = h("div", "art"); art.appendChild(Sprites.creature(["fish", "jelly", "squid", "angler", "whale"][TOPICS.indexOf(t) % 5], TOPIC_COLOR[t[0]], "#0b1526", 3)); b.appendChild(art);
        b.appendChild(h("div", "nm", t[1])); b.appendChild(h("div", "ct", m.total + " QUESTIONS · " + m.seen + " SEEN" + (m.attempts ? " · " + Math.round(100 * m.acc) + "%" : "")));
        const bar = h("div", "bar"); const i = h("i"); i.style.width = Math.round(100 * m.seen / m.total) + "%"; bar.appendChild(i); b.appendChild(bar);
        const gr = h("div", "go", t[0] === "examsim" ? "CHOOSE A PART →" : "DIVE IN →"); b.appendChild(gr);
        if (t[0] !== "examsim") { const sl = h("span", "studylink", "STUDY FIRST ▸"); sl.addEventListener("click", ev => { ev.stopPropagation(); Sfx.click(); Study.pageTopic(t[0]); }); b.appendChild(sl); }
        b.addEventListener("click", () => { if (t[0] === "examsim") { Sfx.click(); return Study.pageParts(); } S.mode = "topic"; S.topic = t[0]; startDive("topic", t[0]); });
        grid.appendChild(b);
      });
      box.appendChild(grid);
    });
  }
  function pageLog() {
    showPage("pageLog", () => {
      const box = $("logIn"); box.innerHTML = "";
      const D = Store.data, seen = Q.filter(q => Store.stat(q.id)).length;
      let a = 0, c = 0; Object.values(D.q).forEach(r => { a += r.a; c += r.c; });
      box.appendChild(h("h1", "", "THE DIVE LOG")); box.appendChild(h("div", "sub2", "everything you have attempted, saved on this device"));
      const stats = h("div", "stats");
      [["BEST DEPTH", fmt(D.best.depth) + "m"], ["BEST SCORE", fmt(D.best.score), "pk"], ["DIVES", D.dives || 0], ["ATTEMPTS", fmt(a)], ["ACCURACY", a ? Math.round(100 * c / a) + "%" : "-", "gd"], ["SEEN", seen + " / " + Q.length], ["BEST STREAK", D.best.streak]].forEach(s => {
        const e = h("div", "stat"); e.appendChild(h("div", "l", s[0])); e.appendChild(h("div", "v" + (s[2] ? " " + s[2] : ""), String(s[1]))); stats.appendChild(e);
      });
      box.appendChild(stats);
      box.appendChild(h("div", "h2", "BY TOPIC"));
      TOPICS.forEach(t => {
        const m = topicMastery(t[0]); if (!m.total) return;
        const row = h("div", "pbar"); row.appendChild(h("span", "", t[1])); const tr = h("div", "t"), i = h("i"); i.style.width = Math.round(100 * m.acc) + "%"; i.style.background = m.attempts && m.acc < 0.6 ? "#ff5d8f" : "#4de3ff"; tr.appendChild(i); row.appendChild(tr);
        row.appendChild(h("span", "p", m.attempts ? Math.round(100 * m.acc) + "%" : "-")); box.appendChild(row);
      });
      const miss = Q.filter(q => { const s = Store.stat(q.id); return s && s.ok === 0; });
      box.appendChild(h("div", "h2", "STILL MISSING (" + miss.length + ")"));
      const bw = h("div", "btnrow"); const bt = h("button", "btn-descend px sm", "DIVE THE WEAK ONES"); bt.addEventListener("click", () => startDive("weak")); bw.appendChild(bt); box.appendChild(bw);
      box.appendChild(h("div", "h2", "RECENT DIVES"));
      const tb = h("table", "tbl"); tb.innerHTML = "<tr><th>WHEN</th><th>MODE</th><th class='n'>DEPTH</th><th class='n'>SCORE</th><th class='n'>ACC</th></tr>";
      D.sessions.slice(0, 15).forEach(s => { const tr = h("tr"); [new Date(s.ts).toLocaleDateString() + " " + new Date(s.ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), MODES[s.mode] ? MODES[s.mode].label : s.mode, fmt(s.depth) + "m", fmt(s.score), s.n ? Math.round(100 * s.correct / s.n) + "%" : "-"].forEach((v, j) => tr.appendChild(h("td", j > 1 ? "n" : "", v))); tb.appendChild(tr); });
      if (!D.sessions.length) { const tr = h("tr"); tr.appendChild(h("td", "", "no dives yet")); tb.appendChild(tr); }
      box.appendChild(tb);
    });
  }

  /* ---------- menu / settings / wardrobe ---------- */
  function panel(build) {
    const p = $("menuPanel"); p.innerHTML = ""; build(p);
    const c = h("button", "close px sm", S.run ? "RESUME" : "CLOSE"); c.addEventListener("click", closeMenu); p.appendChild(c);
    $("menu").classList.add("on"); if (S.phase === "prompt") pause(true);
  }
  function pause(on) { if (on === S.paused) return; S.paused = on; if (on) { S.pauseAt = performance.now(); } else if (S.endAt) { S.endAt += performance.now() - S.pauseAt; } }
  function closeMenu() { $("menu").classList.remove("on"); pause(false); }
  function openMenu() {
    Sfx.unlock(); Sfx.click();
    panel(p => {
      p.appendChild(h("h2", "", "FRENCH")); p.appendChild(h("div", "sub2", S.run ? "diving · " + MODES[S.run.mode].label : "pick how to dive"));
      const grid = h("div", "tiles");
      const add = (label, sub, fn, cur) => { const b = h("button", "tile px sm" + (cur ? " cur" : "")); b.appendChild(document.createTextNode(label)); if (sub) b.appendChild(h("small", "", sub)); b.addEventListener("click", () => { Sfx.click(); fn(); }); grid.appendChild(b); };
      add("ENDLESS DIVE", "every question", () => startDive("endless"), S.mode === "endless");
      add("TOPIC DIVE", "pick a topic", () => pageTopics(), S.mode === "topic");
      add("EXAM PARTS", "study + test a part", () => Study.pageParts());
      add("MY MISTAKES", Study.mistakes().length + " to fix", () => Study.pageMistakes());
      add("EXAM DIVE", EXAM_N + " questions", () => startDive("exam"), S.mode === "exam");
      add("WEAK AREAS", "what you miss", () => startDive("weak"), S.mode === "weak");
      add("UNATTEMPTED", "never seen", () => startDive("fresh"), S.mode === "fresh");
      add("RANDOM MIX", "no ramp", () => startDive("random"), S.mode === "random");
      add("DIVE LOG", "progress", () => pageLog());
      add("SETTINGS", "sound · timer · look", () => openSettings());
      if (S.run) add("SURFACE", "end this dive", () => { closeMenu(); finish(); });
      else add("HOME", "back to the boat", () => goHome());
      p.appendChild(grid);
    });
  }
  function openSettings() {
    Sfx.unlock();
    panel(p => {
      p.appendChild(h("h2", "", "SETTINGS")); p.appendChild(h("div", "sub2", "saved on this device"));
      const S0 = Store.settings();
      const tog = (label, sub, key, after) => {
        const r = h("div", "row-set"); const l = h("div"); l.appendChild(document.createTextNode(label)); if (sub) l.appendChild(h("small", "", sub)); r.appendChild(l);
        const t = h("button", "tog" + (S0[key] ? " on" : "")); t.appendChild(h("i")); t.addEventListener("click", () => { Store.set(key, !Store.settings()[key]); t.classList.toggle("on"); Sfx.click(); applySettings(); if (after) after(); }); r.appendChild(t); p.appendChild(r);
      };
      tog("Sound", "effects and the deep hum", "sound");
      tog("Tap to answer", "skip the DIVE confirmation", "tapAnswer");
      tog("Colour-blind palette", "swaps the tier colours", "colorblind");
      tog("Reduce motion", "calmer animations", "reduceMotion");
      tog("Show source tags", "where each question came from", "showSource");
      const r = h("div", "row-set"); const l = h("div"); l.appendChild(document.createTextNode("Time per question")); l.appendChild(h("small", "", "auto adds time for long code")); r.appendChild(l);
      const sel = h("select", "sel-set"); [["auto", "auto (25s+)"], ["15", "15s"], ["25", "25s"], ["45", "45s"], ["90", "90s"], ["off", "no timer"]].forEach(o => { const op = h("option", "", o[1]); op.value = o[0]; if (String(S0.timer) === o[0]) op.selected = true; sel.appendChild(op); });
      sel.addEventListener("change", () => Store.set("timer", sel.value)); r.appendChild(sel); p.appendChild(r);
      const r2 = h("div", "row-set"); r2.appendChild(document.createTextNode("Progress backup"));
      const bx = h("div"); const ex = h("button", "chipb", "COPY"); ex.addEventListener("click", () => { const t = Store.export(); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast("progress copied"), () => { prompt("copy this text:", t); }); });
      const im = h("button", "chipb", "PASTE"); im.style.marginLeft = "8px"; im.addEventListener("click", () => { const t = prompt("paste saved progress"); if (t) { try { Store.import(t); toast("progress restored"); } catch (e) { toast("that did not look right"); } } });
      bx.appendChild(ex); bx.appendChild(im); r2.appendChild(bx); p.appendChild(r2);
      const r3 = h("div", "row-set"); r3.appendChild(document.createTextNode("Reset all progress")); const rb = h("button", "chipb", "RESET"); rb.addEventListener("click", () => { if (confirm("Erase all saved progress on this device?")) { Store.reset(); applySettings(); toast("progress erased"); } }); r3.appendChild(rb); p.appendChild(r3);
    });
  }
  function openWardrobe() {
    Sfx.unlock();
    panel(p => {
      p.appendChild(h("h2", "", "WARDROBE")); p.appendChild(h("div", "sub2", "skins unlock as you go deeper"));
      const grid = h("div", "tiles"); const best = Store.data.best.depth;
      [["pink", "default", 0], ["cyan", "1,000m", 1000], ["violet", "3,000m", 3000], ["gold", "7,000m", 7000]].forEach(sk => {
        const b = h("button", "tile px sm" + (Store.settings().skin === sk[0] ? " cur" : "")); const ok = best >= sk[2];
        const cv = Sprites.krillArt(sk[0], 128); cv.style.cssText = "width:64px;height:64px;image-rendering:pixelated;" + (ok ? "" : "filter:brightness(0) opacity(.5)"); b.appendChild(cv);
        b.appendChild(h("small", "", ok ? sk[0].toUpperCase() : "BEST DEPTH " + sk[1])); b.addEventListener("click", () => { if (!ok) return toast("reach " + sk[1] + " to unlock"); Store.set("skin", sk[0]); buildKrill(); Sfx.click(); openWardrobe(); }); grid.appendChild(b);
      });
      p.appendChild(grid);
    });
  }
  function applySettings() {
    const s = Store.settings();
    document.documentElement.classList.toggle("colorblind", !!s.colorblind);
    app.classList.toggle("reduce", !!s.reduceMotion); Scene.reduce = !!s.reduceMotion;
    Sfx.setEnabled(s.sound); Sfx.setVolume(s.volume);
    iconBtn($("btnSound"), s.sound ? "sound" : "mute");
    Scene.setBest(Store.data.best.depth);
  }

  /* ---------- wiring ---------- */
  function init() {
    Scene.init($("sea"), $("world"), $("fore"));
    Scene.onLine = L => { Sfx.line(); };
    Scene.onFrame = (dt, now) => {
      Scene.kelpAlpha(Scene.cam); const t = now / 1000;
      if (D) sinkTick(dt, now);
      krillTick(dt, t); renderDepth();
      if (S.landD != null && S.phase === "landed") $("landed").style.transform = "translateY(" + (Scene.yOf(S.landD) - (innerHeight / 2 - 60)).toFixed(1) + "px)";
    };
    iconBtn($("menuBtn"), "menu"); iconBtn($("btnSettings"), "gear"); iconBtn($("btnWardrobe"), "shirt"); iconBtn($("backBtn"), "back");
    buildKrill(); applySettings(); $("lessonHide").addEventListener("click", () => { Sfx.click(); toggleLesson(false); });
    $("btnBegin").addEventListener("click", () => startDive(S.mode, S.topic));
    $("openLog").addEventListener("click", () => { Sfx.unlock(); pageLog(); });
    $("openTopics").addEventListener("click", () => { Sfx.unlock(); pageTopics(); });
    $("openStudy").addEventListener("click", () => { Sfx.unlock(); Study.pageParts(); });
    Study.init({ Q, $, showPage, startDive, TOPIC_NAME, Store, byId: id => BYID[id], openTopics: pageTopics });
    $("openMode").addEventListener("click", () => { Sfx.unlock(); openMenu(); });
    $("menuBtn").addEventListener("click", openMenu);
    $("btnSound").addEventListener("click", () => { Sfx.unlock(); Store.set("sound", !Store.settings().sound); applySettings(); Sfx.click(); });
    $("btnSettings").addEventListener("click", openSettings);
    $("btnWardrobe").addEventListener("click", openWardrobe);
    $("btnDive").addEventListener("click", () => submit(false));
    $("backBtn").addEventListener("click", () => { closePanels(); if (!S.run) goHome(); });
    $("menu").addEventListener("click", e => { if (e.target === $("menu")) closeMenu(); });
    addEventListener("keydown", e => {
      if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      const k = e.key;
      if ($("menu").classList.contains("on")) { if (k === "Escape") closeMenu(); return; }
      if (S.phase === "prompt") {
        const m = /^[1-5]$/.test(k) ? +k - 1 : /^[a-eA-E]$/.test(k) ? "abcde".indexOf(k.toLowerCase()) : -1;
        if (m >= 0 && m < S.order.length) { selectOpt(m); e.preventDefault(); }
        else if (k === "Enter" && S.sel >= 0) { submit(false); e.preventDefault(); }
        else if (k === "Escape") openMenu();
      } else if (S.phase === "landed" && (k === "Enter" || k === " ")) { const b = $("btnNext"); if (b) { b.click(); e.preventDefault(); } }
      else if (S.phase === "home" && k === "Enter") { $("btnBegin").click(); }
    });
    addEventListener("resize", () => { Scene.resize(); fitDock(); });
    document.addEventListener("visibilitychange", () => { if (document.hidden && S.phase === "prompt") pause(true); else if (!document.hidden && S.phase === "prompt" && !$("menu").classList.contains("on")) pause(false); });
    goHome();
    window.__C = { S, Store, Scene, startDive, finish, nextRound, submit, selectOpt };
  }
  if (document.fonts && document.fonts.load) document.fonts.load("20px VT323").then(init, init); else init();
})();
