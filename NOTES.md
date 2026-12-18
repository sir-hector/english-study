# Teaching Notes

Working notes on how Karol wants to learn and how this workspace connects to his
existing tools.

## About the learner
- Mid-level frontend developer, native Polish speaker.
- Declared **B2**, targeting **C1**. Goal is felt fluency, not an exam.
- Two Preply lessons per week (live speaking practice).
- ~15–30 min/day for self-study → keep lessons short and completable in one sitting.

## Stated bottleneck
- **Speaking fluency** is the weak spot: freezes / hesitates / simplifies under
  real-time pressure. Vocabulary and grammar are secondary for now.

## Teaching preferences / decisions
- Lessons must be short (working-memory sized) with one tangible win each.
- Speaking practice runs via **self-recording + rubric** and **written "how would
  you open this" drills** (teacher can't hear live audio).
- Quizzes: keep answer options equal in word count so length gives no clue.
- Favour **retrieval, spacing, interleaving** for durability (storage strength).

## Existing infrastructure to build ON, not replace
- Anki pipeline: `vocabulary.json`, `lessons.json`, `add-cards.sh`, deck
  **"English Preply"** via AnkiConnect (localhost:8765).
- `/lesson` skill — turns Preply lesson notes into Anki cards.
- `/upgrade` skill — sentence upgrade drills (register/grammar). Good for the
  vocabulary + grammar side while these lessons focus on speaking.
- **Integration idea:** fluency chunks from the phrasebook can be pushed into Anki
  (front = function, back = chunks). Offer this when he's ready.

## Cadence idea
- Daily: 15 min — one input habit (6 Minute English) + drill the current chunks.
- After each Preply lesson: run `/lesson` to bank new vocab in Anki.
- Weekly: one new fluency lesson here that targets the next ZPD step.

## Environment quirks
- WebSearch blocked (org policy). WebFetch works on some domains (Wikipedia yes;
  BBC / British Council return 403). Verify deep links manually or via user.
