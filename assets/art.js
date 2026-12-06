/* Hand-drawn replacements for the shrimp and the tier creatures. Everything is drawn with canvas paths,
   then snapped to a pixel grid. Nothing here is read or copied from another site's image files. */
(function () {
  "use strict";
  const W = 256;

  /* draw in a 256-unit space onto an L x L canvas, then snap alpha so edges are crisp pixels */
  function pix(L, draw, keepSoft) {
    const c = document.createElement("canvas"); c.width = c.height = L;
    const g = c.getContext("2d"); g.scale(L / W, L / W); g.lineCap = "round"; g.lineJoin = "round";
    draw(g);
    if (!keepSoft) {
      const im = g.getImageData(0, 0, L, L), d = im.data;
      for (let i = 3; i < d.length; i += 4) d[i] = d[i] < 120 ? 0 : 255;
      g.putImageData(im, 0, 0);
    }
    return c;
  }
  function rad(g, x, y, r, stops, fx, fy) {
    const gr = g.createRadialGradient(fx == null ? x : fx, fy == null ? y : fy, 0, x, y, r);
    stops.forEach(s => gr.addColorStop(s[0], s[1])); return gr;
  }
  function lin(g, x0, y0, x1, y1, stops) {
    const gr = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(s => gr.addColorStop(s[0], s[1])); return gr;
  }
  function blob(g, x, y, r, P, rx, ry) {
    g.fillStyle = rad(g, x, y, r * 1.05, [[0, P.hi], [0.28, P.lt], [0.62, P.base], [1, P.dk]], x - r * 0.35, y - r * 0.4);
    g.beginPath(); g.ellipse(x, y, rx || r, ry || r, 0, 0, Math.PI * 2); g.fill();
  }

  /* ---------- the shrimp ---------- */
  const SKINS = {
    pink: { hi: "#f87888", lt: "#f84868", base: "#f82858", mid: "#f81848", dk: "#d80858", eye: "#12050b" },
    gold: { hi: "#fff2a8", lt: "#f8d808", base: "#f8b808", mid: "#f8a808", dk: "#c85808", eye: "#120a00" },
    cyan: { hi: "#d2f8ff", lt: "#7aeaff", base: "#2fc8e8", mid: "#1fb0d0", dk: "#0f6f8c", eye: "#03121a" },
    violet: { hi: "#e6dcff", lt: "#bba4ff", base: "#9d7bff", mid: "#8a64f0", dk: "#4d3aa0", eye: "#0a0418" },
  };
  function krillArt(skin, L) {
    const P = SKINS[skin] || SKINS.pink;
    return pix(L || 128, g => {
      /* two long antennae sweeping up and back */
      g.strokeStyle = P.mid; g.lineWidth = 3.6;
      g.beginPath(); g.moveTo(86, 109); g.bezierCurveTo(70, 88, 74, 62, 104, 53); g.lineTo(138, 49); g.stroke();
      g.lineWidth = 3.1;
      g.beginPath(); g.moveTo(89, 107); g.bezierCurveTo(79, 88, 101, 73, 155, 71); g.stroke();
      /* swimmerets and one long walking leg */
      g.strokeStyle = P.base; g.lineWidth = 3;
      [[113, 141, 106, 158], [121, 144, 118, 163], [128, 146, 127, 163], [135, 148, 132, 161]].forEach(l => { g.beginPath(); g.moveTo(l[0], l[1]); g.lineTo(l[2], l[3]); g.stroke(); });
      g.lineWidth = 2.2; g.beginPath(); g.moveTo(106, 146); g.lineTo(91, 154); g.stroke();
      /* tail fan */
      g.fillStyle = rad(g, 92, 172, 26, [[0, P.lt], [0.6, P.base], [1, P.dk]], 86, 166);
      g.beginPath(); g.moveTo(82, 158); g.quadraticCurveTo(68, 176, 83, 185); g.quadraticCurveTo(92, 196, 104, 188); g.quadraticCurveTo(112, 176, 101, 161); g.closePath(); g.fill();
      g.strokeStyle = P.dk; g.lineWidth = 1.6; g.beginPath(); g.moveTo(84, 166); g.lineTo(98, 180); g.moveTo(90, 163); g.lineTo(103, 176); g.stroke();
      /* abdomen segments, tail to head */
      [[119, 189, 9], [137, 188, 10.5], [153, 180, 12.5], [163, 166, 14.5], [166, 148, 16.5], [159, 128, 19.5]].forEach(s => {
        blob(g, s[0], s[1], s[2], P);
        g.strokeStyle = P.dk; g.globalAlpha = 0.55; g.lineWidth = 1.4; g.beginPath(); g.arc(s[0], s[1], s[2] - 0.5, Math.PI * 0.55, Math.PI * 1.45); g.stroke(); g.globalAlpha = 1;
      });
      /* head and carapace */
      blob(g, 119, 114, 34, P, 34, 23);
      blob(g, 140, 117, 22.5, P);
      /* rostrum */
      g.fillStyle = P.mid; g.beginPath(); g.moveTo(64, 117); g.lineTo(92, 107); g.lineTo(94, 124); g.closePath(); g.fill();
      /* eye */
      g.fillStyle = P.eye; g.beginPath(); g.ellipse(103, 119, 8, 8.8, 0, 0, Math.PI * 2); g.fill();
    });
  }

  /* ---------- tier creatures (landed banner icons) ---------- */
  function bubble(g, x, y, r) {
    g.fillStyle = rad(g, x, y, r, [[0, "#4d6479"], [0.7, "#3c5268"], [1, "#2c4054"]], x + r * 0.1, y + r * 0.1);
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#9fd4e6"; g.lineWidth = r * 0.12; g.beginPath(); g.arc(x, y, r - r * 0.06, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = "#e0f6ff"; g.lineWidth = r * 0.1; g.beginPath(); g.arc(x, y, r * 0.78, Math.PI * 1.05, Math.PI * 1.45); g.stroke();
    g.fillStyle = "#cfeaf4"; g.beginPath(); g.arc(x - r * 0.45, y - r * 0.5, r * 0.09, 0, Math.PI * 2); g.fill();
  }
  const ICONS = {
    plankton(g) { bubble(g, 112, 106, 50); bubble(g, 180, 154, 23); bubble(g, 130, 185, 18); },
    tooclever(g) {
      g.strokeStyle = "#c8780c"; g.lineWidth = 6;
      g.beginPath(); g.arc(126, 48, 10, 0, Math.PI * 2); g.stroke();
      g.lineWidth = 7; g.beginPath(); g.moveTo(126, 58); g.lineTo(126, 150); g.bezierCurveTo(126, 188, 84, 196, 70, 160); g.stroke();
      g.fillStyle = "#c8780c"; g.beginPath(); g.moveTo(70, 160); g.lineTo(60, 128); g.lineTo(80, 142); g.closePath(); g.fill();
      /* the worm */
      g.strokeStyle = "#b84808"; g.lineWidth = 27;
      const wp = () => { g.beginPath(); g.moveTo(170, 96); g.bezierCurveTo(150, 82, 128, 98, 142, 118); g.bezierCurveTo(158, 138, 118, 150, 126, 168); g.bezierCurveTo(132, 184, 108, 196, 108, 216); g.stroke(); };
      wp(); g.strokeStyle = "#e8780c"; g.lineWidth = 22; wp(); g.strokeStyle = "#f8b020"; g.lineWidth = 8; g.globalAlpha = 0.7; wp(); g.globalAlpha = 1;
      g.strokeStyle = "#b84808"; g.lineWidth = 2;
      for (let i = 0; i < 9; i++) { const t = i / 8, x = 170 - 62 * t - Math.sin(t * 9) * 8, y = 96 + 120 * t; g.beginPath(); g.moveTo(x - 9, y - 3); g.lineTo(x + 9, y + 3); g.stroke(); }
    },
    schooler(g) {
      g.fillStyle = "#0a8cc8"; g.beginPath(); g.moveTo(166, 128); g.lineTo(212, 98); g.lineTo(200, 128); g.lineTo(214, 160); g.closePath(); g.fill();
      g.fillStyle = "#0e9ede"; g.beginPath(); g.moveTo(88, 96); g.lineTo(112, 66); g.lineTo(138, 100); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(104, 164); g.lineTo(116, 186); g.lineTo(136, 164); g.closePath(); g.fill();
      g.fillStyle = lin(g, 0, 90, 0, 168, [[0, "#6ee0ff"], [0.5, "#20b8f0"], [1, "#0a8cc8"]]);
      g.beginPath(); g.moveTo(52, 124); g.quadraticCurveTo(70, 92, 112, 90); g.quadraticCurveTo(160, 92, 184, 126); g.quadraticCurveTo(160, 166, 112, 166); g.quadraticCurveTo(70, 164, 52, 124); g.closePath(); g.fill();
      g.strokeStyle = "#0a8cc8"; g.lineWidth = 3; g.beginPath(); g.moveTo(138, 100); g.quadraticCurveTo(150, 128, 138, 158); g.stroke();
      g.fillStyle = "#06141c"; g.fillRect(70, 112, 10, 10); g.fillStyle = "#bff4ff"; g.fillRect(70, 112, 3, 3);
    },
    rare(g) {
      const tent = (x0, c1x, c1y, c2x, c2y, x1, y1, w) => { g.lineWidth = w; g.beginPath(); g.moveTo(x0, 150); g.bezierCurveTo(c1x, c1y, c2x, c2y, x1, y1); g.stroke(); };
      g.strokeStyle = "#e80848";
      tent(112, 78, 120, 70, 70, 82, 26, 7); tent(118, 98, 112, 96, 66, 108, 16, 7); tent(124, 124, 110, 128, 60, 128, 36, 6);
      tent(132, 150, 112, 158, 62, 150, 28, 7); tent(138, 176, 118, 182, 70, 174, 24, 7); tent(144, 190, 126, 198, 84, 196, 56, 6);
      g.strokeStyle = "#f84868"; g.globalAlpha = 0.7; tent(124, 124, 110, 128, 60, 128, 36, 2.5); tent(112, 78, 120, 70, 70, 82, 26, 2.5); g.globalAlpha = 1;
      /* mantle */
      g.fillStyle = lin(g, 100, 0, 158, 0, [[0, "#f84868"], [0.5, "#f81848"], [1, "#c80848"]]);
      g.beginPath(); g.moveTo(106, 148); g.quadraticCurveTo(100, 196, 122, 238); g.lineTo(138, 238); g.quadraticCurveTo(160, 196, 150, 148); g.closePath(); g.fill();
      g.fillStyle = "#e80848"; g.beginPath(); g.moveTo(106, 214); g.lineTo(84, 232); g.lineTo(112, 232); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(150, 214); g.lineTo(172, 232); g.lineTo(144, 232); g.closePath(); g.fill();
      g.fillStyle = "#f8a838"; [[118, 170], [138, 170], [128, 184], [128, 160]].forEach(p => g.fillRect(p[0], p[1], 3, 3));
      g.strokeStyle = "#a80838"; g.lineWidth = 2; g.beginPath(); g.moveTo(128, 150); g.lineTo(128, 236); g.stroke();
    },
    deepcut(g) {
      /* tail */
      g.fillStyle = "#26324f"; g.beginPath(); g.moveTo(200, 124); g.lineTo(246, 92); g.lineTo(238, 140); g.lineTo(248, 184); g.lineTo(200, 160); g.closePath(); g.fill();
      /* body */
      g.fillStyle = rad(g, 130, 130, 92, [[0, "#4a5c88"], [0.6, "#34446c"], [1, "#1c2744"]], 112, 108);
      g.beginPath(); g.ellipse(130, 142, 82, 62, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#566a98"; for (let y = 96; y < 190; y += 12) for (let x = 100 + ((y / 12) % 2) * 6; x < 200; x += 12) { g.fillRect(x, y, 4, 4); }
      /* jaw */
      g.fillStyle = "#0b1020"; g.beginPath(); g.moveTo(56, 150); g.quadraticCurveTo(82, 208, 150, 196); g.lineTo(158, 150); g.closePath(); g.fill();
      g.fillStyle = "#1c2744"; g.beginPath(); g.moveTo(58, 160); g.quadraticCurveTo(76, 214, 152, 208); g.lineTo(150, 196); g.quadraticCurveTo(84, 206, 62, 152); g.closePath(); g.fill();
      g.fillStyle = "#f2f6ff";
      for (let i = 0; i < 6; i++) { const x = 66 + i * 14; g.beginPath(); g.moveTo(x, 152 + i * 0.8); g.lineTo(x + 6, 172 - (i % 2) * 4); g.lineTo(x + 12, 152); g.closePath(); g.fill(); }
      for (let i = 0; i < 5; i++) { const x = 76 + i * 14; g.beginPath(); g.moveTo(x, 196 - i * 2.5); g.lineTo(x + 6, 178); g.lineTo(x + 12, 196 - i * 2.5); g.closePath(); g.fill(); }
      /* eye */
      g.fillStyle = "#e6ecaa"; g.beginPath(); g.arc(96, 112, 12, 0, Math.PI * 2); g.fill(); g.fillStyle = "#0b1020"; g.beginPath(); g.arc(94, 114, 6, 0, Math.PI * 2); g.fill();
      /* lure */
      g.strokeStyle = "#566a98"; g.lineWidth = 4; g.beginPath(); g.moveTo(112, 88); g.bezierCurveTo(100, 40, 52, 36, 50, 82); g.stroke();
      g.fillStyle = "#ffffff"; g.beginPath(); g.arc(50, 90, 11, 0, Math.PI * 2); g.fill(); g.fillStyle = "#cfe6ff"; g.beginPath(); g.arc(47, 87, 4, 0, Math.PI * 2); g.fill();
    },
    krillion(g) { g.drawImage(krillArt("gold", 256), 0, 0, W, W); },
  };
  function tierIcon(id, L) {
    const fn = ICONS[id]; if (!fn) return null;
    return pix(L || 96, fn, id === "krillion");
  }

  Object.assign(window.Sprites, { krillArt, tierIcon, hasTierIcon: id => !!ICONS[id] });
})();
