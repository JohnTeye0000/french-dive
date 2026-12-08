/* Works out WHY an option is wrong: names the verb form (person + verb) or the dictionary meaning of each option and compares it with the answer. */
window.Analyse = (function () {
  "use strict";
  const P = ["je", "tu", "il/elle/on", "nous", "vous", "ils/elles"];
  const V = {
    "être": { en: "to be", f: ["suis", "es", "est", "sommes", "êtes", "sont"] },
    "avoir": { en: "to have", f: ["ai", "as", "a", "avons", "avez", "ont"] },
    "aller": { en: "to go", f: ["vais", "vas", "va", "allons", "allez", "vont"] },
    "pouvoir": { en: "to be able to / can", f: ["peux", "peux", "peut", "pouvons", "pouvez", "peuvent"] },
    "vouloir": { en: "to want", f: ["veux", "veux", "veut", "voulons", "voulez", "veulent"] },
    "venir": { en: "to come", f: ["viens", "viens", "vient", "venons", "venez", "viennent"] },
    "faire": { en: "to do / make", f: ["fais", "fais", "fait", "faisons", "faites", "font"] },
    "s'appeler": { en: "to be called", f: ["m'appelle", "t'appelles", "s'appelle", "nous appelons", "vous appelez", "s'appellent"] },
  };
  const IDX = {};
  Object.keys(V).forEach(v => V[v].f.forEach((f, i) => { (IDX[f] = IDX[f] || []).push({ v, p: i }); }));
  const SUBJ = /^(?:je|j'|tu|il|elle|on|nous|vous|ils|elles)\s+/i;
  const clean = s => String(s || "").trim().toLowerCase().replace(/[’]/g, "'").replace(SUBJ, "").replace(/^(?:ne|n')\s*/, "").replace(/\s+pas$/, "");
  function forms(text) {
    const t = clean(text), hit = IDX[t] || IDX[t.replace(/^j'/, "")];
    if (!hit) return null;
    const by = {}; hit.forEach(x => { (by[x.v] = by[x.v] || []).push(x.p); });
    return Object.keys(by).map(v => ({ v, ps: by[v] }));
  }
  const who = ps => { const s = new Set(); ps.forEach(p => s.add(P[p])); return Array.from(s).join(" / "); };
  const describe = f => f.map(x => who(x.ps) + "-form of " + x.v + " (" + V[x.v].en + ")").join("; or the ");
  /* one line per option: what it is */
  function label(text) {
    const f = forms(text); if (f) return "“" + text + "” is the " + describe(f) + ".";
    const g = (window.FR_GLOSS || {})[String(text).toLowerCase().replace(/[’]/g, "'")];
    if (g && g.m) return "“" + text + "” means " + g.m + ".";
    const ph = (window.FR_PHRASES || {})[String(text).toLowerCase().replace(/[’]/g, "'")];
    if (ph) return "“" + text + "” means " + ph + ".";
    return null;
  }
  /* why a wrong pick does not fit */
  function whyWrong(correct, picked) {
    const fc = forms(correct), fp = forms(picked);
    if (fc && fp) {
      const c = fc[0], pk = fp[0];
      if (fp.some(x => x.v === c.v && x.ps.some(p => c.ps.includes(p)))) return null;
      if (fp.some(x => x.v === c.v)) { const same = fp.find(x => x.v === c.v); return "You chose the " + who(same.ps) + "-form of " + c.v + ", but this sentence needs the " + who(c.ps) + "-form: “" + correct + "”. Re-read the subject next to the blank, and remember that a question with tu/vous is answered with je/nous."; }
      return "“" + picked + "” is the " + describe(fp) + ". That is a different verb. This sentence needs " + c.v + " (" + V[c.v].en + ") in the " + who(c.ps) + "-form: “" + correct + "”.";
    }
    const lp = label(picked), lc = label(correct);
    if (lp && lc) return lp + " But the answer is different: " + lc;
    if (lp) return lp + " It does not fit here: the answer is “" + correct + "”.";
    return null;
  }
  return { label, whyWrong, forms };
})();
