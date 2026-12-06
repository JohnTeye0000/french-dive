/* localStorage persistence: settings, per-question stats, session history. Works offline; falls back to memory if storage is blocked. */
(function () {
  "use strict";
  const KEY = "french-dive.v1";
  const DEFAULTS = {
    settings: { sound: true, volume: 0.6, reduceMotion: false, colorblind: false, tapAnswer: false, timer: "auto", skin: "pink", showSource: true },
    q: {},        // id -> {a: attempts, c: correct, last: ts, ok: lastCorrect, t: ms best}
    sessions: [], // finished/abandoned dives
    best: { depth: 0, score: 0, streak: 0 },
    dives: 0,
    seenDives: 0,
  };
  let mem = null;
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return clone(DEFAULTS);
      const d = JSON.parse(raw);
      return Object.assign(clone(DEFAULTS), d, { settings: Object.assign({}, DEFAULTS.settings, d.settings || {}) });
    } catch (e) { return mem || clone(DEFAULTS); }
  }
  let data = load();
  function save() {
    mem = data;
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* storage blocked: memory only */ }
  }
  const Store = {
    get data() { return data; },
    settings() { return data.settings; },
    set(k, v) { data.settings[k] = v; save(); },
    record(id, ok, ms) {
      const r = data.q[id] || (data.q[id] = { a: 0, c: 0 });
      r.a++; if (ok) r.c++; r.last = Date.now(); r.ok = ok ? 1 : 0;
      if (ok && (!r.t || ms < r.t)) r.t = ms;
      save();
    },
    stat(id) { return data.q[id] || null; },
    pushSession(s) {
      data.sessions.unshift(s); if (data.sessions.length > 60) data.sessions.length = 60;
      if (s.depth > data.best.depth) data.best.depth = s.depth;
      if (s.score > data.best.score) data.best.score = s.score;
      if (s.bestStreak > data.best.streak) data.best.streak = s.bestStreak;
      save();
    },
    nextDiveNo() { return (data.dives || 0) + 1; },
    bumpDive() { data.dives = (data.dives || 0) + 1; save(); },
    reset() { data = clone(DEFAULTS); save(); },
    export() { return JSON.stringify(data); },
    import(text) { const d = JSON.parse(text); data = Object.assign(clone(DEFAULTS), d, { settings: Object.assign({}, DEFAULTS.settings, d.settings || {}) }); save(); },
    save,
  };
  window.Store = Store;
})();
