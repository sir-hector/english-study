import axios from 'axios';
import * as fs from 'fs';
import * as path from 'path';

const config = JSON.parse(fs.readFileSync('config.json', 'utf-8'));

interface AnkiNote {
  deckName: string;
  modelName: string;
  fields: {
    Front: string;
    Back: string;
  };
  tags: string[];
}

interface CardData {
  english: string;
  polish: string;
  example?: string;
  grammar?: string;
  tags?: string[];
}

export async function addCardToAnki(card: CardData): Promise<void> {
  const backContent = [
    `<b>Polish:</b> ${card.polish}`,
    card.example ? `<b>Example:</b> ${card.example}` : null,
    card.grammar ? `<b>Grammar:</b> ${card.grammar}` : null,
  ]
    .filter(Boolean)
    .join('<br>');

  const note: AnkiNote = {
    deckName: config.anki.deckName,
    modelName: 'Basic',
    fields: {
      Front: card.english,
      Back: backContent,
    },
    tags: card.tags || ['lesson-vocab'],
  };

  try {
    const response = await axios.post(`${config.anki.url}/addNote`, {
      action: 'addNote',
      version: 6,
      params: { note },
    });

    if (response.data.error) {
      throw new Error(response.data.error);
    }

    console.log(`✓ Added card: ${card.english}`);
    logCardToVocabulary(card);
  } catch (error) {
    console.error(`✗ Failed to add card "${card.english}":`, error);
    throw error;
  }
}

function logCardToVocabulary(card: CardData): void {
  const vocab = JSON.parse(fs.readFileSync('vocabulary.json', 'utf-8'));
  vocab.cards.push({
    english: card.english,
    polish: card.polish,
    dateAdded: new Date().toISOString(),
    example: card.example,
    grammar: card.grammar,
  });
  fs.writeFileSync('vocabulary.json', JSON.stringify(vocab, null, 2));
}

export function logLesson(title: string, notes: string, cardsAdded: number): void {
  const lessons = JSON.parse(fs.readFileSync('lessons.json', 'utf-8'));
  lessons.lessons.push({
    title,
    date: new Date().toISOString(),
    notes,
    cardsAdded,
  });
  fs.writeFileSync('lessons.json', JSON.stringify(lessons, null, 2));
}

export async function testConnection(): Promise<boolean> {
  try {
    const response = await axios.post(`${config.anki.url}/version`, {
      action: 'version',
      version: 6,
    });
    return response.data.result !== null;
  } catch (error) {
    console.error('Cannot connect to AnkiConnect. Make sure Anki is running and AnkiConnect is enabled.');
    return false;
  }
}
