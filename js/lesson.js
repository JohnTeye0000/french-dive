/* The lesson sheet shown after every question: translation, simple explanation, trick, and the new words. */
window.Lesson = (function () {
  "use strict";
  const G = window.FR_GLOSS || {}, PH = window.FR_PHRASES || {}, BASIC = window.FR_BASIC || {};
  const SPLIT = /[\s,.;:!?()«»"“”…→=×+−\/]+/;

  function tokens(text) {
    return String(text || "").toLowerCase().replace(/[’]/g, "'").split(SPLIT).filter(t => t && !/^_+$/.test(t) && !/^[0-9]+$/.test(t) && !/^_+[a-zé]*_*$/.test(t));
  }
  function lookup(tok) {
    if (G[tok]) return { key: tok, e: G[tok] };
    const i = tok.lastIndexOf("'");
    if (i > 0) { const base = tok.slice(i + 1); if (G[base]) return { key: base, e: G[base] }; const pre = tok.slice(0, i + 1); if (G[pre] && tok.length > pre.length + 2) return null; }
    return null;
  }
  /* new words found in one piece of text, phrases first */
  const plain = x => String(x).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const DEMOTE = { est: 1, a: 1, ai: 1, as: 1, sont: 1, ont: 1, es: 1, peut: 1, va: 1, fait: 1, avons: 1, avez: 1, vais: 1, vas: 1, suis: 1, "j'ai": 1, "c'est": 1 };
  function scan(text, out, seen, strong) {
    const t = tokens(text), used = new Array(t.length).fill(false);
    for (let n = 4; n >= 2; n--) for (let i = 0; i + n <= t.length; i++) {
      if (used.slice(i, i + n).some(Boolean)) continue;
      const ph = t.slice(i, i + n).join(" ");
      if (PH[ph] && !seen.has("ph:" + ph)) { seen.add("ph:" + ph); out.push({ w: ph, m: PH[ph], basic: false, phrase: true }); for (let k = i; k < i + n; k++) used[k] = true; }
      else if (PH[ph]) for (let k = i; k < i + n; k++) used[k] = true;
    }
    t.forEach((tok, i) => {
      if (used[i]) return;
      const r = lookup(tok); if (!r) return;
      if (plain(r.e.m) === plain(tok)) return;
      const head = r.e.h || r.key; if (seen.has("w:" + head)) return; seen.add("w:" + head);
      out.push({ w: tok, m: r.e.m, h: r.e.h, basic: !!BASIC[r.key] || (!strong && !!DEMOTE[tok]) });
    });
  }
  function vocab(q) {
    let stem = q.b[0][1]; const cut = stem.indexOf("\n\n"); if (cut > 0) stem = stem.slice(cut + 2);
    const seen = new Set(), got = [];
    scan(q.o[q.a], got, seen, true);
    scan(stem, got, seen);
    q.o.forEach((o, i) => { if (i !== q.a) scan(o, got, seen); });
    const real = got.filter(x => !x.basic), basic = got.filter(x => x.basic);
    return real.concat(real.length < 4 ? basic.slice(0, 4 - real.length) : []).slice(0, 10);
  }
  function passage(q) {
    const s = q.b[0][1]; if (s.indexOf("\n\n") < 0) return null;
    const hit = (window.FR_PASSAGES || []).find(p => s.startsWith(p[0])); return hit ? hit[1] : null;
  }
  function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function section(label, cls) { const s = el("div", "ls " + (cls || "")); s.appendChild(el("div", "lk", label)); return s; }

  /* the exam exercise (1.1 ... 13.2) a question belongs to, or null */
  function partOf(q) { const m = /^Ex\. ([\d.]+)-/.exec(q.b[0][1]); return m ? m[1] : null; }
  function listBlock(items, ordered) {
    const box = el("div", "lv list");
    items.forEach((t, i) => box.appendChild(el("div", "li", (ordered ? (i + 1) + ".  " : "•  ") + t)));
    return box;
  }
  /* build the sheet content for question q. picked = text of the option the player chose, or null; hooks.open(partId|topic) opens the full lesson */
  function build(q, picked, ok, hooks) {
    const note = (window.FR_NOTES || {})[q.id] || null, frag = document.createDocumentFragment();
    const part = partOf(q), les = part && window.FR_LESSONS ? window.FR_LESSONS[part] : null, correct = q.o[q.a];
    const head = el("div", "lbanner " + (ok ? "good" : "bad"), ok ? "✔ CORRECT. NOW LOCK IT IN." : (picked ? "✘ NOT QUITE. READ THIS, THEN YOU GET IT AGAIN." : "✘ TIME RAN OUT. READ THIS, THEN YOU GET IT AGAIN."));
    frag.appendChild(head);
    const ans = section("CORRECT ANSWER", "ls-ans"); ans.appendChild(el("div", "lv big", correct.split("\n").join(" ⏎ "))); frag.appendChild(ans);
    if (note) { const tr = section("IN ENGLISH"); tr.appendChild(el("div", "lv", note[0])); frag.appendChild(tr); }
    if (!ok && picked) {
      const p = section("YOU PICKED", "ls-miss"); p.appendChild(el("div", "lv", picked.split("\n").join(" ⏎ ")));
      const w = window.Analyse && Analyse.whyWrong(correct, picked); if (w) p.appendChild(el("div", "lv sm", "Why it is wrong: " + w));
      else p.appendChild(el("div", "lv sm", "Why it is wrong: it does not follow the rule below. Check the rule, then say out loud why “" + correct + "” works and “" + picked.split("\n").join(" ") + "” does not."));
      frag.appendChild(p);
    }
    if (note) {
      const why = section("WHY THE ANSWER IS RIGHT"); why.appendChild(el("div", "lv", note[1])); frag.appendChild(why);
      if (les && les.steps) { const st = section("HOW TO SOLVE THIS TYPE, STEP BY STEP", "ls-steps"); st.appendChild(listBlock(les.steps, true)); frag.appendChild(st); }
      if (les && les.rules) { const rl = section("THE RULES TO KNOW", "ls-rules"); rl.appendChild(listBlock(les.rules.slice(0, 3), false)); frag.appendChild(rl); }
      const tip = section("EXAM TRICK", "ls-tip"); tip.appendChild(el("div", "lv", note[2])); frag.appendChild(tip);
    } else if (q.e) {
      const why = section("WHY"); why.appendChild(el("div", "lv", q.e)); frag.appendChild(why);
    }
    if (les && les.traps && les.traps.length) { const tp = section("COMMON TRAPS", "ls-miss"); tp.appendChild(listBlock(les.traps, false)); frag.appendChild(tp); }
    const lines = q.o.map(o => { const l = window.Analyse && Analyse.label(o); return l ? (o === correct ? "✔ " : "✘ ") + l : null; }).filter(Boolean);
    if (lines.length > 1) { const ol = section("EVERY OPTION, EXPLAINED", "ls-opts"); ol.appendChild(listBlock(lines, false)); frag.appendChild(ol); }
    if (hooks && hooks.open && (les || q.t)) {
      const b = el("button", "btn-study", les ? "OPEN THE FULL LESSON · " + part + " ▸" : "OPEN THE TOPIC REVIEW ▸"); b.type = "button";
      b.addEventListener("click", () => hooks.open(part || null, q.t)); frag.appendChild(b);
    }
    const words = vocab(q);
    if (words.length) {
      const wv = section("NEW WORDS", "ls-words"), grid = el("div", "wgrid");
      words.forEach(x => {
        const c = el("div", "wd"); c.appendChild(el("b", "", x.w));
        c.appendChild(el("span", "", x.m + (x.h && x.h !== x.w ? "  (" + x.h + ")" : ""))); grid.appendChild(c);
      });
      wv.appendChild(grid); frag.appendChild(wv);
    }
    const ps = passage(q);
    if (ps) {
      const pv = section("THE TEXT IN ENGLISH", "ls-text"); pv.appendChild(el("div", "lv", ps)); frag.appendChild(pv);
    }
    return frag;
  }
  return { build, vocab, partOf };
})();
