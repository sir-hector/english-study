# Grammar Fundamentals (local app)

A local full-stack version of the static prototype in `../grammar/`: the same 36 topics,
exercises, spaced repetition and look, now backed by SQLite, with your Preply lesson log
(lessons, tutor corrections, vocabulary) driving what to study next.

- **Frontend:** Vite + React 19 + TypeScript (strict), React Router (declarative mode), one hand-written stylesheet (`src/styles.css`, ported from `grammar/app.css`).
- **Backend:** Hono on Node (`@hono/node-server`), SQLite via better-sqlite3 + Drizzle ORM.
- **Database:** `data/english.db` (gitignored). Migrations live in `drizzle/` and run automatically on start.

## Run it

```bash
cd app
npm install
npm run db:seed     # import topics, exercises, lessons, vocabulary, Preply evidence
npm run dev         # API on :4380 + Vite on :5173 (Vite proxies /api)
```

Open <http://localhost:5173>.

Production-style: `npm run build && npm start` serves the built client and the API together on
<http://localhost:4380>.

Requires Node ≥ 22.12 (Hono 5). React Router 8 needs Node ≥ 22.22, so on older Node npm installs React Router 7,
which has the same declarative API.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | API (`tsx watch server/index.ts`) and Vite dev server together |
| `npm run build` | typecheck, then `vite build` into `dist/` |
| `npm start` | API + built client on one port (`NODE_ENV=production`) |
| `npm run typecheck` | `tsc --noEmit` over client, server, shared code and tests |
| `npm test` | Vitest: answer normalisation, Leitner scheduling, mistake log, priority score, seed idempotency, Preply import, one API flow |
| `npm run db:seed` | idempotent seed (see below) |
| `npm run import:preply -- <file.json>` | import Preply lessons + corrections (format below) |
| `npm run db:generate` | generate a new migration after editing `server/db/schema.ts` |
| `npm run db:migrate` | apply migrations (also happens on every server start) |
| `npm run db:studio` | Drizzle Studio |

Environment overrides: `DB_FILE` (database path), `API_PORT` (default 4380), `GRAMMAR_DATA_DIR`, `LESSONS_JSON`,
`VOCABULARY_JSON` (seed sources; default to `../grammar/data`, `../lessons.json`, `../vocabulary.json`).

## Features

- **Home:** mastered / learning / due / open-mistake stats, a "Start here" list ranked from your lesson log, start review, mixed practice.
- **Topics:** search plus level and status filters, grouped by category. Filters are kept in the URL.
- **Topic page:** Preply evidence (each correction linked to its lesson), the Polish-speaker trap, rules, examples, common mistakes, practice CTA, previous/next.
- **Practice:** per topic, spaced review (due topics + open mistakes), mixed, or mistakes only. Keys `1`–`4` pick an option and `Enter` checks or moves on. Feedback and the explanation show straight away, and a results screen comes at the end. Every answer is saved to the DB.
- **Mistakes:** the open-mistake log, grouped by topic.
- **Lessons:** all lessons, newest first, with their corrections and vocabulary. Search, plus filters for lessons with corrections and unassigned corrections. There is an **Add lesson** form (date, title, tutor, notes, correction rows with a topic picker), a lesson detail page, and a topic picker on every unassigned correction.
- **Insights:** corrections per topic (recurring errors, with examples), weakest topics, accuracy per topic per week (last 12 weeks), and activity per week (answers + lessons since your first lesson). Charts are hand-rolled SVG/CSS.
- **Progress:** totals, a per-topic schedule table, JSON export (attempts, schedule, open mistakes, sessions), import of a progress export from the old static prototype, and reset (practice data only: lessons and corrections stay).

### Study rules (same as the prototype, in `shared/logic.ts`)

- **Answer check:** `norm()` folds curly quotes and dashes, lower-cases, turns commas into spaces, collapses whitespace and strips trailing punctuation. In fix questions, submitting the unchanged original sentence is rejected.
- **Leitner boxes:** next review in 1, 3, 7, 14, 30 or 60 days for boxes 1 to 6. A session score ≥ 80% moves the topic up one box. A lower score sends it back to box 1.
- **Mastered** means box ≥ 3 and the last score ≥ 80%.
- **Topic sessions** always reschedule the topic. Mixed and review sessions only reschedule a topic when it got ≥ 2 answers, or, in review, when it was due.
- **Mistake log:** a wrong answer opens or bumps a mistake. Two correct answers in a row close it.
- **Priority score:** each tutor correction adds 3, each practised mention 1, and a Polish-speaker trap (`topics.l1`) adds 2.

## Data model (`server/db/schema.ts`)

| Table | Columns (main) | Notes |
|---|---|---|
| `categories` | id, title, blurb, position | the 6 categories from `_manifest.js` |
| `topics` | id, category_id, title, level, summary, polish_trap, l1, position, rules (JSON), mistakes (JSON) | `rules` = `[{heading, body (HTML), examples:[{en,note}]}]` |
| `exercises` | id (`<topic>:<n>`), topic_id, position, type, q, options (JSON), answer, answers (JSON), explain | `choice` uses options + answer index; `gap`/`fix` use answers |
| `lessons` | id, date, title, tutor, notes, source (`lessons.json` \| `preply` \| `manual`), external_id (unique) | |
| `corrections` | id, lesson_id, topic_id (nullable), wrong, right, note, kind (`correction` \| `practised`), external_id (unique) | drives topic priority; unassigned when topic_id is null |
| `vocabulary` | id, english, polish, example, grammar, topic, date_added, lesson_id | unique (english, date_added) |
| `attempts` | id, exercise_id, correct, given, answered_at, mode | one row per answer |
| `sessions` | id, mode, topic_id, correct, total, finished_at | session history (Progress stats) |
| `topic_progress` | topic_id, box, best, last, due, attempts, last_date | Leitner state |
| `open_mistakes` | exercise_id, count, streak, last_given, last_at | row deleted after 2 correct in a row |

## Seeding (`npm run db:seed`)

`server/seed.ts` evaluates `../grammar/data/*.js` in a `vm` sandbox, the same way `grammar/scripts/validate.js` does, then upserts everything in one transaction:

1. Categories and topics (in curriculum order), plus the `l1` flag from `_preply.js`.
2. Exercises, keyed `<topic>:<index>`. An exercise removed from the source is deleted, unless it already has attempts.
3. Lessons from `../lessons.json`, keyed by `external_id = lessons.json:<date>:<title>`.
4. `_preply.js` evidence, stored as corrections. Each one is matched to a lesson by date and title (case-insensitive). If no lesson matches, a `preply` lesson is created.
5. Vocabulary from `../vocabulary.json`, linked to the lesson on the same date that lists the word, or else to the only lesson that day.

It is safe to re-run. The seed never touches `attempts`, `sessions`, `topic_progress` or `open_mistakes`.

## Preply import format (`npm run import:preply -- lessons.json`)

```json
{
  "lessons": [
    {
      "external_id": "preply-2026-12-10-anna",
      "date": "2026-12-10",
      "title": "Negotiating deadlines",
      "tutor": "Anna",
      "notes": "Talked about pushing back on scope.",
      "corrections": [
        { "wrong": "I am agree", "right": "I agree", "note": "agree is a state verb", "topic_id": "stative-verbs" },
        { "wrong": "informations", "right": "information", "note": "" }
      ]
    }
  ]
}
```

- `date` (YYYY-MM-DD) and `title` are required. `external_id`, `tutor`, `notes` and `corrections` are optional.
- Lessons are upserted by `external_id` when given, otherwise by date and title (case-insensitive).
- A correction is skipped when the same lesson already has the same `wrong` and `right`. A re-import can fill in a missing `topic_id`, but never clears one.
- A correction without `topic_id`, or with an unknown one, is stored **unassigned**. Assign it later with the topic picker on the Lessons page.
- An optional `"kind": "practised"` per correction marks something practised rather than corrected (it counts 1 instead of 3 towards priority).
- The relative path is resolved from the directory where you ran the command. The same payload can also be POSTed to `/api/import/preply`.

Topic ids are the file names in `../grammar/data/` (e.g. `articles`, `present-perfect-past-simple`, `dependent-prepositions`).

## API

All under `/api`: `GET overview`, `GET topics/:id`, `GET practice?mode=topic|review|mixed|mistakes[&topic=id]`,
`POST attempts`, `POST sessions`, `GET mistakes`, `GET lessons`, `GET lessons/:id`, `POST lessons`,
`PATCH corrections/:id` (`{topicId}`), `POST import/preply`, `GET insights`, `GET progress`, `GET export`,
`POST import/prototype-progress`, `POST reset`, `GET health`.

## Layout

```
server/   Hono app (api.ts), entry (index.ts), seed, Preply import, db/ (schema, client)
shared/   pure logic (norm, Leitner, mistakes, priority) and API types, used by client and server
src/      React app: pages/, components/, api.ts, data.tsx (overview context), styles.css
drizzle/  SQL migrations
tests/    Vitest
```
