import type { Flashcard } from '../../types';

export type CardRow = [front: string, phonetic: string, pos: Flashcard['partOfSpeech'], pl: string, ru: string, en: string, example: string, examplePl: string, exampleRu: string, collocations?: string[]];

/** Hand-written cards `<prefix>-<first>`, `<prefix>-<first + 1>`… of one lesson. */
export const cardsOf = (prefix: string, first: number, category: string, rows: CardRow[]): Flashcard[] =>
  rows.map(([front, phonetic, partOfSpeech, backMeaningPl, backMeaningRu, backMeaningEn, exampleSentence, exampleTranslation, exampleTranslationRu, collocations], i) => ({
    id: `${prefix}-${first + i}`, front, phonetic, partOfSpeech, backMeaningPl, backMeaningRu, backMeaningEn, exampleSentence, exampleTranslation, exampleTranslationRu, ...(collocations ? { collocations } : {}), category,
  }));
