---
name: lesson
description: Process English lesson summary and create Anki flashcards. Use when the user shares a lesson summary with vocabulary to add to Anki.
user-invocable: true
---

# Process English Lesson

You are processing an English lesson summary to create Anki flashcards.

## Input
The user will provide a lesson summary containing:
- Lesson topic/title
- Discussed topics
- Key vocabulary (words with levels like B1, B2, C1, C2)
- Sometimes synonyms

## Your Task

1. **Extract vocabulary** from the lesson summary
2. **For each word**, create a flashcard with:
   - `english`: the English word
   - `polish`: Polish translation (provide accurate translation)
   - `example`: Create a relevant example sentence matching the lesson topic
   - `grammar`: Part of speech and IPA pronunciation (e.g., "noun | /ˈwɜːd/")
   - `dateAdded`: Today's date (YYYY-MM-DD format)
   - `topic`: Lesson topic in lowercase (e.g., "medicine", "travel", "business")

3. **Add cards to vocabulary.json** - append new cards to the existing array

4. **Log the lesson to lessons.json** with:
   - `title`: Lesson title
   - `date`: Today's date
   - `cardsAdded`: Number of cards
   - `vocabulary`: Array of words added
   - `notes`: Brief summary of what was covered

5. **Add cards to Anki** via AnkiConnect (localhost:8765):
   ```bash
   curl -s -X POST "http://localhost:8765" \
     -H "Content-Type: application/json" \
     -d '{"action":"addNote","version":6,"params":{"note":{"deckName":"English Preply","modelName":"Basic","fields":{"Front":"word","Back":"<b>Polish:</b> translation<br><b>Example:</b> sentence<br><b>Grammar:</b> info"},"tags":["topic","vocab"]}}}'
   ```

6. **Report results** - show a table of added cards

## Guidelines
- Use IPA pronunciation from reliable sources
- Create example sentences that match the lesson context
- Translate accurately to Polish
- Include synonyms from the lesson as separate cards if provided
- Skip words that already exist in vocabulary.json
