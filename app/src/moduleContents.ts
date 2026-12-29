import type { MaturaModule } from './types';
import type { I18nKey } from './i18n';
import { learnersHaveUnits } from './data/courseUnits';
import { languageUseExercisesByModule } from './data/languageUseExercises';
import { listeningSetsByModule } from './data/listening';
import { readingSetsByModule } from './data/reading';
import { rolePlayByModule, stimulusByModule } from './data/speaking';
import { vocabularyTextsByModule } from './data/vocabularyTexts';
import { writingPromptsByModule } from './data/writingPrompts';
import { unitsOf } from './units';

export interface ContentsRow {
  label: I18nKey;
  /** Noun of the count: `plural.<noun>One|Few|Many`. */
  noun: 'task' | 'text' | 'exercise' | 'set' | 'card';
  count: number;
}

/** What a module holds, for the page of a closed one: numbers and lesson names, never the tasks. */
export const moduleContents = (module: MaturaModule): { units: { id: string; title: string; goal: string }[]; rows: ContentsRow[] } => {
  const id = module.id;
  const speaking = [rolePlayByModule[id], stimulusByModule[id]].filter(Boolean).length + module.pictureDescriptions.length;
  const rows: ContentsRow[] = [
    { label: 'tab.speaking', noun: 'task', count: speaking },
    { label: 'tab.grammar', noun: 'task', count: module.testQuestions.length },
    { label: 'tab.vocabulary', noun: 'text', count: vocabularyTextsByModule[id]?.length ?? 0 },
    { label: 'tab.srodki', noun: 'exercise', count: languageUseExercisesByModule[id]?.length ?? 0 },
    { label: 'tab.reading', noun: 'set', count: readingSetsByModule[id]?.length ?? 0 },
    { label: 'tab.listening', noun: 'set', count: listeningSetsByModule[id]?.length ?? 0 },
    { label: 'tab.writing', noun: 'task', count: writingPromptsByModule[id]?.length ?? 0 },
    { label: 'tab.flashcards', noun: 'card', count: module.flashcards.length },
  ];
  return {
    units: learnersHaveUnits(id) ? unitsOf(id).map((u) => ({ id: u.id, title: u.titlePl, goal: u.goalPl })) : [],
    rows: rows.filter((r) => r.count > 0),
  };
};
