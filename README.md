# FR · the endless dive

French practice version of the C dive game. Separate project; the C version in `c-dive` is untouched. Own save slot (`french-dive.v1`).

Run: `python -m http.server 5183` in this folder, then open http://localhost:5183/

- `q_a.js`, `q_b.js`, `q_c.js`: question rows (topic, difficulty, stem, correct answer, wrong answers, explanation, source paper).
- `questions.js`: 27 topics and the builder that turns rows into game questions.
- `TOPICS.md`: how the source papers map to topics.

The questions are written for practice from the topics in your past papers. They are not verbatim copies, and the answers have not been checked against your course notes.
