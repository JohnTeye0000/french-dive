/* French question bank: turns the rows in q_a.js, q_b.js and q_c.js into the objects the game expects.
   Row = [topic, difficulty 1-5, stem, correct, [wrong...], explanation, source]. Options are shuffled at play time (x:1). */
window.FR_TOPICS = [
  ["ident", "Greetings & identity"], ["nation", "Countries & nationalities"], ["jobs", "Professions"], ["descr", "Describing people"],
  ["reading", "Reading passages"], ["transl", "Translation"], ["spell", "Spelling"], ["family", "Family & possessives"],
  ["numbers", "Numbers & time"], ["months", "Months & dates"], ["present", "Present tense"], ["aller", "Aller & futur proche"],
  ["futur", "Futur simple"], ["passe", "Passé composé"], ["timex", "Time expressions"], ["partitif", "Partitive articles"],
  ["quant", "Quantities"], ["food", "Food & shopping"], ["town", "Places in town"], ["directions", "Directions & signs"],
  ["prep", "Prepositions of place"], ["transport", "Transport"], ["hotel", "Hotel & housing"], ["obligation", "Obligation & commands"],
  ["geo", "Geography"], ["qwords", "Question words"], ["writing", "Dialogues & writing"],
];
(function () {
  const seen = new Set(), out = [];
  (window.FR_ROWS || []).forEach(r => {
    const [t, d, stem, c, wrong, e, s] = r;
    const key = stem + "|" + c; if (seen.has(key)) return; seen.add(key);
    const w = []; (wrong || []).forEach(x => { if (x !== c && !w.includes(x)) w.push(x); });
    if (w.length < 2) return;
    const n = out.length + 1;
    out.push({ id: "F" + String(n).padStart(4, "0"), t, d, y: "m", b: [["t", stem]], o: [c].concat(w.slice(0, 4)), a: 0, e: e || "", p: "d", n: "", s: s || "", x: 1 });
  });
  window.FR_QUESTIONS = out;
})();
