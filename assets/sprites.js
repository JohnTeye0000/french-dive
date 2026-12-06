/* Original pixel art for the C dive game. Every sprite is drawn here from text grids / procedural rules.
   Nothing is copied from any other game's image files. */
(function () {
  "use strict";

  function fromGrid(rows, pal, scale) {
    scale = scale || 1;
    const h = rows.length, w = Math.max.apply(null, rows.map(r => r.length));
    const c = document.createElement("canvas");
    c.width = w * scale; c.height = h * scale;
    const g = c.getContext("2d");
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < rows[y].length; x++) {
        const ch = rows[y][x];
        if (ch === "." || ch === " ") continue;
        const col = pal[ch];
        if (!col) continue;
        g.fillStyle = col;
        g.fillRect(x * scale, y * scale, scale, scale);
      }
    }
    return c;
  }

  /* ---------- seeded random so procedural art is stable ---------- */
  function rng(seed) {
    let s = seed >>> 0 || 1;
    return function () {
      s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0;
      return (s >>> 0) / 4294967296;
    };
  }

  /* ---------- krill (the player) ---------- */
  const KRILL_BODY = [
    "..................aa....",
    ".................a......",
    ".........ooooooooooa....",
    ".......oorrrrrrrrrrroo..",
    ".....oorrppprrrrrrrrrro.",
    "....orrppprrrrrrrrrrkwro",
    "...orrpprrrrrrrrrrrrkkro",
    "..orrrrrrrrrrrrrrrrrrrro",
    "..orRrrrrRRrrrrrrrrrrro.",
    ".orRRrrRR.orrRRrrrrro...",
    ".orRRrR....ooorrRRRoo...",
    "orrRRrR.......oo.oo.....",
    "orRR.orR................",
    "oRRoo.orr...............",
    ".ooo..oRRRo.............",
    ".......oooo.............",
  ];
  const KRILL_LEGS = [
    [[14, 11, "y"], [17, 11, "y"], [15, 12, "y"], [18, 12, "y"], [16, 13, "y"], [19, 13, "y"]],
    [[15, 11, "y"], [18, 11, "y"], [14, 12, "y"], [17, 12, "y"], [15, 13, "y"], [18, 13, "y"]],
  ];
  const KRILL_PALS = {
    pink: { o: "#3a0d24", r: "#ff5d8f", R: "#c2306a", p: "#ffc0d6", k: "#12060d", w: "#ffffff", a: "#ff9ec0", y: "#ff86ae", g: "#7d1d3c" },
    gold: { o: "#4a2f00", r: "#ffd166", R: "#e0a02c", p: "#fff0b8", k: "#1a1000", w: "#ffffff", a: "#ffe08a", y: "#ffd98a", g: "#8a5a00" },
    cyan: { o: "#06303c", r: "#4de3ff", R: "#2aa7c4", p: "#c4f6ff", k: "#031418", w: "#ffffff", a: "#8cefff", y: "#7aeaff", g: "#16758a" },
    violet: { o: "#241046", r: "#9d7bff", R: "#6c4fd0", p: "#d6c8ff", k: "#0b0418", w: "#ffffff", a: "#bba4ff", y: "#b49aff", g: "#3d2a80" },
  };
  function krillFrames(skin, scale) {
    const pal = KRILL_PALS[skin] || KRILL_PALS.pink;
    return KRILL_LEGS.map(legs => {
      const rows = KRILL_BODY.map(r => r.split(""));
      legs.forEach(([x, y, ch]) => { if (rows[y]) rows[y][x] = ch; });
      return fromGrid(rows.map(r => r.join("")), pal, scale);
    });
  }

  /* ---------- sea creatures (silhouette-able via palette) ---------- */
  const FISH = [
    "...........ooo.",
    "o........ooRRRo",
    "oo.....ooRrrrro",
    "oRoooooRrrrrkro",
    "oRRRRRRrrrrrrro",
    "oRoooooRRrrrro.",
    "oo.....ooRRoo..",
    "o........ooo...",
  ];
  const JELLY = [
    "...oooooo...",
    ".oorrrrrroo.",
    "orrrprrrrrro",
    "orrprrrrrrro",
    "orrrrrrrrrro",
    ".oRRRRRRRRo.",
    "..r.r.r.r.r.",
    "..r..r.r..r.",
    "...r.r..r.r.",
    "..r...r..r..",
  ];
  const ANGLER = [
    "..........ww.......",
    ".........w..o......",
    "........w..........",
    "....oooooo.....oo..",
    "..ooRRRrrrroo.orro.",
    ".oRRrrrrrrrrrooRrro",
    "oRrrrrrrrrrrkroRRro",
    "oRrwrwrwrwrrrrrrro.",
    "oRrrrrrrrrrrrrrro..",
    ".oRRrrrrrrrRRoo....",
    "..ooRRRRRRoo.......",
    "....oooooo.........",
  ];
  const SQUID = [
    "........oo........",
    ".......orro.......",
    "......orrrro......",
    ".....orrrrrro.....",
    ".....orrkkrro.....",
    ".....orrrrrro.....",
    "......oRRRRo......",
    ".....o.r.r.o......",
    "....r..r.r..r.....",
    "...r..r..r...r....",
    "...r.r...r....r...",
    "..r..r...r.....r..",
  ];
  const WHALE = [
    ".........................oo.....",
    "..................ooooooorro....",
    "............ooooooRRRRRRRRRro...",
    "........oooRRRRRRRRRRRRRRRRRro..",
    "....oooRRRRRRRRRRRRRRRRRRRRRRRo.",
    "..ooRRRRRRRRRRRRRRRRRRkRRRRRRRo.",
    ".oRRRRRRRRRRRRRRRRRRRRRRRRRRRRo.",
    "oRRoooooRRRRRRRRRRRRRRRRRRRRRo..",
    "oRo.....oooooooooRRRRRRRRRoooo..",
    "oo..............ooooooooooo.....",
  ];
  function creature(name, color, dark, scale) {
    const pal = { o: dark, R: dark, r: color, k: "#ffffff", w: "#fff6c8", p: color };
    const g = { fish: FISH, jelly: JELLY, angler: ANGLER, squid: SQUID, whale: WHALE }[name];
    return fromGrid(g, pal, scale || 2);
  }

  /* ---------- the boat ---------- */
  const BOAT = [
    "...................p.......",
    "...................pp......",
    "...................ppp.....",
    "...................m.......",
    "...................m.......",
    "..........ccccc....m.......",
    "..........cwwwc....m.......",
    "..........ccccc....m.......",
    ".hhhhhhhhhhhhhhhhhhhhhhhhh.",
    ".hHHHHHHHHHHHHHHHHHHHHHHHh.",
    "..hHHHHHHHHHHHHHHHHHHHHHh..",
    "...hhhhhhhhhhhhhhhhhhhhh...",
  ];
  const BOAT_PAL = { h: "#0c1626", H: "#13233b", c: "#1a2f4d", w: "#7d93b8", m: "#0c1626", p: "#ff5d8f" };
  function boatFrames(scale) {
    const f1 = fromGrid(BOAT, BOAT_PAL, scale);
    const b2 = BOAT.slice(); b2[0] = "....................pp......"; b2[1] = "....................ppp....."; b2[2] = "...................pp......";
    return [f1, fromGrid(b2, BOAT_PAL, scale)];
  }

  /* ---------- procedural scenery ---------- */
  function cloud(seed, w, scale) {
    const r = rng(seed), h = Math.round(w * 0.38);
    const c = document.createElement("canvas"); c.width = w * scale; c.height = (h + 2) * scale;
    const g = c.getContext("2d");
    const blobs = [];
    const n = 4 + Math.floor(r() * 3);
    for (let i = 0; i < n; i++) blobs.push({ x: (0.15 + 0.7 * (i / (n - 1))) * w, y: h * (0.5 + 0.25 * r()), rad: h * (0.35 + 0.3 * r()) });
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let inside = false, top = false;
        for (const b of blobs) {
          const dx = (x - b.x), dy = (y - b.y) * 1.25;
          if (dx * dx + dy * dy < b.rad * b.rad) { inside = true; if (y < b.y - b.rad * 0.15) top = true; }
        }
        if (y > h - 3) inside = inside && (x % 2 === 0 || y < h - 1);
        if (!inside) continue;
        g.fillStyle = top ? "#ffffff" : (y > h * 0.72 ? "#a9d4ec" : "#dcf0fb");
        g.fillRect(x * scale, y * scale, scale, scale);
      }
    }
    return c;
  }
  function sun(r, scale) {
    const d = r * 2 + 8, c = document.createElement("canvas"); c.width = c.height = d * scale;
    const g = c.getContext("2d");
    for (let y = 0; y < d; y++) for (let x = 0; x < d; x++) {
      const dx = x - d / 2 + 0.5, dy = y - d / 2 + 0.5, q = Math.sqrt(dx * dx + dy * dy);
      if (q < r) { g.fillStyle = q < r * 0.55 ? "#fff3b0" : "#ffe27a"; g.fillRect(x * scale, y * scale, scale, scale); }
      else if (q < r + 4 && ((x + y) % 2 === 0)) { g.fillStyle = "rgba(255,240,170,.45)"; g.fillRect(x * scale, y * scale, scale, scale); }
    }
    return c;
  }
  function kelp(seed, h, scale, color) {
    const r = rng(seed), w = 16, c = document.createElement("canvas");
    c.width = w * scale; c.height = h * scale; const g = c.getContext("2d");
    const dark = color || "#0b2a3d", mid = "#123f56";
    let x = w / 2;
    for (let y = h - 1; y >= 0; y--) {
      x += (r() - 0.5) * 0.9 + Math.sin(y / 7) * 0.25;
      x = Math.max(3, Math.min(w - 4, x));
      const wd = y > h * 0.7 ? 2 : 1;
      g.fillStyle = dark; g.fillRect(Math.round(x) * scale, y * scale, wd * scale, scale);
      if (y % 6 === 0 && y < h - 6) {
        const dir = r() > 0.5 ? 1 : -1;
        for (let k = 1; k < 4; k++) { g.fillStyle = k < 3 ? dark : mid; g.fillRect((Math.round(x) + dir * k) * scale, (y - Math.floor(k / 2)) * scale, scale, scale); }
      }
    }
    return c;
  }
  function bubble(scale) {
    return fromGrid([".ww.", "w..w", "w..w", ".ww."], { w: "rgba(200,235,255,.8)" }, scale);
  }

  /* ---------- UI icons (16x16 pixel icons, drawn on demand) ---------- */
  const ICONS = {
    menu: ["................", ".WWWWWWWWWWWWWW.", ".WWWWWWWWWWWWWW.", "................", "................", ".WWWWWWWWWWWWWW.", ".WWWWWWWWWWWWWW.", "................", "................", ".WWWWWWWWWWWWWW.", ".WWWWWWWWWWWWWW.", "................"],
    sound: ["......WW........", ".....WWW...W....", "...WWWWW....W...", "WWWWWWWW..W.W...", "WWWWWWWW..W..W..", "WWWWWWWW..W.W...", "...WWWWW....W...", ".....WWW...W....", "......WW........"],
    mute: ["......WW........", ".....WWW..W...W.", "...WWWWW...W.W..", "WWWWWWWW....W...", "WWWWWWWW...W.W..", "WWWWWWWW..W...W.", "...WWWWW........", ".....WWW........", "......WW........"],
    gear: ["......WW........", "..WW.WWWW.WW....", "..WWWWWWWWWW....", "...WWW..WWW.....", "WWWWW....WWWWW..", "WWWWW....WWWWW..", "...WWW..WWW.....", "..WWWWWWWWWW....", "..WW.WWWW.WW....", "......WW........"],
    shirt: ["..WW......WW....", ".WWWW....WWWW...", "WWWWWWWWWWWWWW..", "WWWWWWWWWWWWWW..", ".WWWWWWWWWWWW...", "..WWWWWWWWWW....", "...WWWWWWWW.....", "...WWWWWWWW.....", "...WWWWWWWW.....", "...WWWWWWWW....."],
    back: ["....W...........", "...WW...........", "..WWW...........", ".WWWWWWWWWWWW...", "..WWW...........", "...WW...........", "....W..........."],
  };
  function icon(name, color, scale) {
    return fromGrid(ICONS[name], { W: color || "#e8f1ff" }, scale || 2);
  }

  const cache = {};
  function url(key, make) {
    if (!cache[key]) cache[key] = make().toDataURL();
    return cache[key];
  }

  window.Sprites = { fromGrid, rng, krillFrames, creature, boatFrames, cloud, sun, kelp, bubble, icon, url, KRILL_PALS };
})();
