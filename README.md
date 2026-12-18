# English study

Personal toolkit for going from B2 to C1 English: a grammar study app driven by real tutor
corrections, short fluency lessons, and an Anki pipeline for vocabulary.

## What's here

| Path | What |
|---|---|
| `app/` | **Grammar app**: Vite + React + TypeScript, Hono API, SQLite via Drizzle. 36 grammar topics, 430 exercises, spaced review, mistake log, lesson log, insights. See [`app/README.md`](app/README.md). |
| `grammar/` | The first static version of the app, with no build step: open `grammar/index.html`. Its `data/*.js` topic files are also the content source the app seeds from. |
| `lessons/`, `reference/`, `assets/` | Short HTML fluency lessons and a phrasebook. |
| `add-cards.sh`, `anki-helper.ts`, `config.json` | Anki integration through AnkiConnect (deck "English Preply"). |
| `.claude/skills/` | Claude Code skills: `/lesson` (lesson notes → Anki cards) and `/upgrade` (sentence-upgrade drills). |
| `MISSION.md`, `NOTES.md`, `GLOSSARY.md`, `RESOURCES.md` | Goals, teaching notes and references. |

## Running the app

```bash
cd app
npm install
npm run db:seed     # topics + exercises (+ your lesson log, if present)
npm run dev         # http://localhost:5173
```

## Personal data stays local

The repo is public, so personal learning data is **gitignored** and never pushed:

- `lessons.json`, `vocabulary.json`: the lesson log and Anki card index
- `preply-history/`: grammar mistakes from Preply lessons and the script that builds an import file
- `learning-records/`
- `app/data/*.db`: the SQLite database

The app runs without them. The seed skips missing files, and you can add lessons in the UI. To load
your own history:

```bash
cd app
npm run db:seed
npm run import:preply -- ../preply-history/preply-import.json   # format in app/README.md
```

Run the import after every re-seed, because the seed resets lessons that came from `lessons.json`.
