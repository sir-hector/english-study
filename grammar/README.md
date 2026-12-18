# Grammar Fundamentals

A personal grammar study app: 37 core B1–B2 topics, prioritised by what the Preply
tutor actually corrected.

## Run it

Open `grammar/index.html` in a browser. There is no build step and no server; it works
straight from `file://`. Progress is saved in the browser's localStorage. Use
**Progress → Export** to back it up.

## What's inside

- **Topics:** 6 categories (tenses, verb patterns & modals, sentence building,
  nouns & articles, adjectives & word choice, prepositions).
- **Each topic:** rules with examples, why it's hard for Polish speakers, common
  mistakes (wrong → right), and 10–12 exercises (multiple choice, fill the gap,
  correct the sentence).
- **Start here:** topics ranked from the Preply history (`data/_preply.js`).
  Tutor corrections weigh most, then things practised in lessons, then classic
  Polish-speaker traps.
- **Spaced review:** a topic scored ≥ 80% moves up a box (next review in
  1 → 3 → 7 → 14 → 30 → 60 days). A lower score sends it back to box 1.
- **Mistake log:** every wrong answer is saved, and leaves the log after two correct answers in a row.
- **Mixed practice:** interleaved questions from the topics you've started.

Keyboard: `1`–`4` pick an option, `Enter` checks the answer or moves on.

## Files

| Path | What |
|---|---|
| `index.html`, `app.js`, `app.css` | the app |
| `data/_manifest.js` | categories and curriculum order |
| `data/_preply.js` | evidence from the Preply lessons, which drives the priorities |
| `data/<topic-id>.js` | one topic each (`GRAMMAR.add({...})`) |
| `scripts/validate.js` | schema checker: `node grammar/scripts/validate.js` |

## Adding or updating

- **New tutor correction:** add an item to `data/_preply.js` under the topic id
  (`kind: "correction"`). The topic rises in "Start here".
- **New topic:** copy `data/stative-verbs.js`, add its id to `_manifest.js`, then run
  the validator.
