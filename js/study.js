/* Study pages: exam part picker, full lessons, topic reviews, the mistakes notebook and the end-of-dive review block. */
window.Study = (function () {
  "use strict";
  let C = null;
  const h = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const part = q => Lesson.partOf(q);
  const noteOf = q => (window.FR_NOTES || {})[q.id] || null;
  const stemOf = q => String(q.b[0][1]).replace(/^Ex\. [\d.]+-\w+ · /, "").replace(/\n+/g, " ");
  const short = (s, n) => s.length > n ? s.slice(0, n - 1) + "…" : s;
  function init(ctx) { C = ctx; }
  function partQs(id) { return C.Q.filter(q => q.t === "examsim" && part(q) === id); }
  function stats(list) {
    let seen = 0, a = 0, c = 0, miss = 0;
    list.forEach(q => { const s = C.Store.stat(q.id); if (s) { seen++; a += s.a; c += s.c; if (s.ok === 0) miss++; } });
    return { total: list.length, seen, acc: a ? c / a : null, miss };
  }
  const label = st => st.seen ? st.seen + "/" + st.total + " seen · " + Math.round(100 * st.acc) + "% right" + (st.miss ? " · " + st.miss + " to fix" : "") : "not tried";

  function table(t) {
    const box = h("div", "lt"); if (t.h) box.appendChild(h("div", "lt-h", t.h));
    const tb = h("table", "lt-t"), hr = h("tr"); t.head.forEach(x => hr.appendChild(h("th", "", x))); tb.appendChild(hr);
    t.rows.forEach(r => { const tr = h("tr"); r.forEach((x, i) => tr.appendChild(h("td", i === 0 ? "k" : "", x))); tb.appendChild(tr); });
    box.appendChild(tb); return box;
  }
  function block(title, cls) { const b = h("div", "sb " + (cls || "")); b.appendChild(h("div", "sb-h", title)); return b; }
  function list(items, ordered) { const o = h("div", "sl"); items.forEach((t, i) => o.appendChild(h("div", "li", (ordered ? (i + 1) + ".  " : "•  ") + t))); return o; }
  function recall(cards) {
    const w = h("div", "recall");
    cards.forEach(c => {
      const card = h("div", "rc"); card.appendChild(h("div", "rq", c[0]));
      const ans = h("div", "ra", c[1] + (c[2] ? "   ·   " + c[2] : "")); ans.hidden = true;
      const b = h("button", "rb", "COVER, THINK, THEN REVEAL"); b.type = "button";
      b.addEventListener("click", () => { ans.hidden = !ans.hidden; b.textContent = ans.hidden ? "COVER, THINK, THEN REVEAL" : "HIDE"; });
      card.appendChild(b); card.appendChild(ans); w.appendChild(card);
    });
    return w;
  }
  function actions(items) { const r = h("div", "btnrow"); items.forEach(([t, fn, cls]) => { const b = h("button", cls || "btn-descend px sm", t); b.type = "button"; b.addEventListener("click", () => { Sfx.click(); fn(); }); r.appendChild(b); }); return r; }

  /* ---- exam part picker ---- */
  function pageParts() {
    C.showPage("pageStudy", () => {
      const box = C.$("studyIn"); box.innerHTML = "";
      box.appendChild(h("h1", "", "EXAMINATION SIMULATION")); box.appendChild(h("div", "sub2", "pick the part you want to learn or be tested on"));
      const all = C.Q.filter(q => q.t === "examsim"), st = stats(all);
      const top = h("div", "partall");
      top.appendChild(h("div", "pn", "THE WHOLE WORKSHEET")); top.appendChild(h("div", "pm", all.length + " questions in worksheet order · " + label(st)));
      top.appendChild(actions([["START THE WHOLE WORKSHEET ▸", () => C.startDive("topic", "examsim")], ["MY MISTAKES (" + mistakes().length + ")", pageMistakes, "btn-keep px sm"]]));
      box.appendChild(top);
      (window.FR_EXAM_SECTIONS || []).forEach(sec => {
        const ids = sec.parts.map(p => p[0]), qs = ids.reduce((a, id) => a.concat(partQs(id)), []);
        const hd = h("div", "h2", sec.n + " · " + sec.t.toUpperCase()); box.appendChild(hd);
        const sb = h("div", "secmeta", qs.length + " questions · " + label(stats(qs)));
        const go = h("button", "mini", "TEST THIS WHOLE SECTION ▸"); go.type = "button"; go.addEventListener("click", () => { Sfx.click(); C.startDive("topic", "examsim", { parts: ids }); });
        sb.appendChild(go); box.appendChild(sb);
        sec.parts.forEach(([id, title]) => {
          const pq = partQs(id), ps = stats(pq), row = h("div", "partrow");
          const tx = h("div", "pt"); tx.appendChild(h("b", "", id + "  " + title)); tx.appendChild(h("small", "", ps.total + " questions · " + label(ps)));
          const bar = h("div", "pbar2"), fill = h("i"); fill.style.width = ps.total ? Math.round(100 * ps.seen / ps.total) + "%" : "0"; if (ps.acc != null && ps.acc < 0.6) fill.style.background = "#ff5d8f"; bar.appendChild(fill); tx.appendChild(bar);
          row.appendChild(tx);
          const bs = h("button", "mini", "STUDY"); bs.type = "button"; bs.addEventListener("click", () => { Sfx.click(); pageLesson(id); });
          const bt = h("button", "mini go", "TEST ▸"); bt.type = "button"; bt.addEventListener("click", () => { Sfx.click(); C.startDive("topic", "examsim", { parts: [id] }); });
          row.appendChild(bs); row.appendChild(bt); box.appendChild(row);
        });
      });
    });
  }

  /* ---- full lesson for one worksheet exercise ---- */
  function pageLesson(id) {
    const L = (window.FR_LESSONS || {})[id]; if (!L) return pageParts();
    C.showPage("pageStudy", () => {
      const box = C.$("studyIn"); box.innerHTML = "";
      box.appendChild(h("h1", "", "EX. " + id + " · " + L.t.toUpperCase())); box.appendChild(h("div", "sub2", partQs(id).length + " practice questions · study first, then test yourself"));
      const a = block("WHAT THE EXAM ASKS YOU TO DO"); a.appendChild(h("div", "sp", L.ask)); box.appendChild(a);
      if (L.steps) { const b = block("HOW TO SOLVE IT, STEP BY STEP", "steps"); b.appendChild(list(L.steps, true)); box.appendChild(b); }
      (L.tables || []).forEach(t => box.appendChild(table(t)));
      if (L.rules) { const b = block("THE RULES TO MEMORISE", "rules"); b.appendChild(list(L.rules)); box.appendChild(b); }
      if (L.traps) { const b = block("TRAPS THAT COST MARKS", "traps"); b.appendChild(list(L.traps)); box.appendChild(b); }
      if (L.ex) { const b = block("ACTIVE RECALL: COVER THE ANSWER, SAY IT OUT LOUD, THEN CHECK", "recallb"); b.appendChild(recall(L.ex)); box.appendChild(b); }
      box.appendChild(actions([["TEST ME ON " + id + " ▸", () => C.startDive("topic", "examsim", { parts: [id] })], ["ALL PARTS", pageParts, "btn-keep px sm"]]));
    });
  }

  /* ---- review of any topic, built from its questions and notes ---- */
  function pageTopic(topic) {
    const qs = C.Q.filter(q => q.t === topic); if (!qs.length) return;
    C.showPage("pageStudy", () => {
      const box = C.$("studyIn"); box.innerHTML = "";
      box.appendChild(h("h1", "", C.TOPIC_NAME[topic].toUpperCase())); box.appendChild(h("div", "sub2", qs.length + " questions · " + label(stats(qs))));
      const tricks = [], seen = new Set();
      qs.forEach(q => { const n = noteOf(q); const k = n && n[2] ? n[2].slice(0, 28) : ""; if (k && !seen.has(k)) { seen.add(k); tricks.push(n[2]); } });
      if (tricks.length) { const b = block("THE TRICKS FOR THIS TOPIC", "rules"); b.appendChild(list(tricks.slice(0, 10))); box.appendChild(b); }
      const b = block("EVERY QUESTION AND ANSWER: COVER, RECALL, REVEAL", "recallb");
      b.appendChild(recall(qs.map(q => { const n = noteOf(q); return [short(stemOf(q), 190), q.o[q.a].replace(/\n/g, " ⏎ "), n ? n[1] : q.e]; })));
      box.appendChild(b);
      box.appendChild(actions([["TEST ME ON THIS TOPIC ▸", () => C.startDive("topic", topic)], ["BACK", C.openTopics, "btn-keep px sm"]]));
    });
  }

  /* ---- mistakes notebook ---- */
  function mistakes() { return C.Q.filter(q => { const s = C.Store.stat(q.id); return s && s.ok === 0; }); }
  function itemOf(q, picked) {
    const it = h("div", "ritem"), n = noteOf(q);
    it.appendChild(h("div", "rs", short(stemOf(q), 220)));
    if (picked) it.appendChild(h("div", "rp", "✘ you picked: " + picked.replace(/\n/g, " ⏎ ")));
    it.appendChild(h("div", "rans", "✔ answer: " + q.o[q.a].replace(/\n/g, " ⏎ ")));
    if (picked && window.Analyse) { const w = Analyse.whyWrong(q.o[q.a], picked); if (w) it.appendChild(h("div", "rw", w)); }
    if (n) { it.appendChild(h("div", "rw", "In English: " + n[0])); it.appendChild(h("div", "rw", "Why: " + n[1])); it.appendChild(h("div", "rt", "Trick: " + n[2])); }
    else if (q.e) it.appendChild(h("div", "rw", "Why: " + q.e));
    return it;
  }
  function pageMistakes() {
    C.showPage("pageStudy", () => {
      const box = C.$("studyIn"); box.innerHTML = "";
      const ms = mistakes();
      box.appendChild(h("h1", "", "MY MISTAKES")); box.appendChild(h("div", "sub2", ms.length ? ms.length + " questions you last got wrong · read, then drill them" : "nothing missed right now. keep diving."));
      if (ms.length) box.appendChild(actions([["DRILL ALL " + ms.length + " ▸", () => C.startDive("topic", null, { ids: ms.map(q => q.id) })]]));
      const by = {}; ms.forEach(q => { const k = q.t === "examsim" ? "Ex. " + part(q) : q.t; (by[k] = by[k] || []).push(q); });
      Object.keys(by).forEach(k => {
        box.appendChild(h("div", "h2", (k.indexOf("Ex.") === 0 ? "EXAM " + k : C.TOPIC_NAME[k]).toUpperCase() + " · " + by[k].length));
        const les = k.indexOf("Ex.") === 0 ? k.slice(4) : null;
        if (les) { const b = h("button", "mini", "STUDY EX. " + les + " ▸"); b.type = "button"; b.addEventListener("click", () => { Sfx.click(); pageLesson(les); }); box.appendChild(b); }
        by[k].forEach(q => box.appendChild(itemOf(q, null)));
      });
    });
  }

  /* ---- block shown at the end of a dive ---- */
  function reviewBlock(rounds, redo, openLesson) {
    const last = {}; rounds.forEach(r => { last[r.id] = r; });
    const missed = Object.keys(last).filter(id => last[id].miss).map(id => last[id]);
    const wrap = h("div", "review");
    const everMissed = Array.from(new Set(rounds.filter(r => r.miss).map(r => r.id)));
    wrap.appendChild(h("div", "h2", "WHAT TO FIX (" + everMissed.length + " question" + (everMissed.length === 1 ? "" : "s") + " missed)"));
    if (!everMissed.length) { wrap.appendChild(h("div", "sp", "Clean dive: no mistakes. Try a harder topic, or the whole worksheet in order.")); return wrap; }
    const redone = everMissed.filter(id => !last[id].miss).length;
    wrap.appendChild(h("div", "sp", redone + " of them you fixed on the retry. " + missed.length + " still wrong at the end. Read each one, say the rule out loud, then redo them."));
    const parts = new Set();
    everMissed.forEach(id => {
      const q = C.byId(id); if (!q) return; const r = rounds.filter(x => x.id === id && x.miss).pop();
      wrap.appendChild(itemOf(q, r && r.pick)); if (part(q)) parts.add(part(q));
    });
    const acts = [["REDO THE " + everMissed.length + " MISSED ▸", () => redo(everMissed)]];
    wrap.appendChild(actions(acts));
    if (parts.size) {
      wrap.appendChild(h("div", "h2", "LESSONS TO REREAD"));
      const row = h("div", "btnrow");
      Array.from(parts).forEach(p => { const b = h("button", "mini", "EX. " + p + " ▸"); b.type = "button"; b.addEventListener("click", () => { Sfx.click(); openLesson(p); }); row.appendChild(b); });
      wrap.appendChild(row);
    }
    return wrap;
  }
  return { init, pageParts, pageLesson, pageTopic, pageMistakes, reviewBlock, mistakes };
})();
