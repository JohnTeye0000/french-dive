/* French question bank: turns the rows in q_a.js, q_b.js and q_c.js into the objects the game expects.
   Row = [topic, difficulty 1-5, stem, correct, [wrong...], explanation, source]. Options are shuffled at play time (x:1). */
window.FR_TOPICS = [
  /* ordered most important to least important for the French I exam */
  ["examsim", "Examination simulation"], ["spell", "Spelling & accents"], ["nounse", "Nouns ending in -e"], ["colours", "Colours"], ["body", "Body parts"],
  ["senses", "The five senses"], ["family", "Family & possessives"], ["tuvous", "Tu / vous & il y a"], ["jobs", "Professions"],
  ["nation", "Countries & nationalities"], ["ident", "Myself: greetings & identity"], ["form", "Forms & farewells"], ["numbers", "Numbers & time"],
  ["descr", "Describing people"], ["months", "Months & dates"], ["present", "Present tense"], ["aller", "Aller & futur proche"],
  ["futur", "Futur simple"], ["passe", "Passé composé"], ["timex", "Time expressions"], ["partitif", "Partitive articles"],
  ["quant", "Quantities"], ["food", "Food & shopping"], ["town", "Places in town"], ["directions", "Directions & signs"],
  ["prep", "Prepositions of place"], ["transport", "Transport"], ["hotel", "Hotel & housing"], ["obligation", "Obligation & commands"],
  ["geo", "Geography"], ["qwords", "Question words"], ["reading", "Reading passages"], ["transl", "Translation"], ["writing", "Dialogues & writing"],
];
(function () {
  const seen = new Set(), out = [];
  (window.FR_ROWS || []).forEach(r => {
    const [t, d, stem, c, wrong, e, s] = r;
    const key = stem + "|" + c; if (seen.has(key)) return; seen.add(key);
    const w = []; (wrong || []).forEach(x => { if (x !== c && !w.includes(x)) w.push(x); });
    if (w.length < 2) return;
    const n = out.length + 1;
    const id = "F" + String(n).padStart(4, "0"), nb = (window.FR_NOTE_BY_KEY || {})[key]; if (nb) { window.FR_NOTES = window.FR_NOTES || {}; window.FR_NOTES[id] = nb; }
    out.push({ id, t, d, y: "m", b: [["t", stem]], o: [c].concat(w.slice(0, 4)), a: 0, e: e || "", p: "d", n: "", s: s || "", x: 1 });
  });
  window.FR_QUESTIONS = out;
})();
