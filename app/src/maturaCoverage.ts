import { allModules } from './data/modulesData';
import { languageUseExercisesByModule } from './data/languageUseExercises';
import { listeningSetsByModule } from './data/listening';
import { readingSetsByModule } from './data/reading';
import { EXERCISE_PASS_SCORE, type ProgressState } from './progress-context';
import { writingPromptsByModule } from './data/writingPrompts';
import { essayDone, essaysOf } from './writing';
import { questionItem } from './pictureAnchors';

/** A part of the exam as the course covers it (Spec - Egzamin i luki §12.2, block 2). */
export type CoveragePart = 'listening' | 'reading' | 'language' | 'writing' | 'speaking';

export interface PartCoverage {
  part: CoveragePart;
  /** Tasks of this part at the level, in all topics. 0 means the course has none yet ("wkrótce"). */
  total: number;
  done: number;
  /** The first task not done yet, as a route for "Ćwicz"; undefined when all are done or there are none. */
  next?: string;
}

type Level = 'P' | 'R';

const part = (p: CoveragePart, items: { route: string; done: boolean }[]): PartCoverage => ({
  part: p,
  total: items.length,
  done: items.filter((i) => i.done).length,
  next: items.find((i) => !i.done)?.route,
});

/** What the course has for each part at a level, and how much of it the learner did. */
export const courseCoverage = (level: Level, state: ProgressState | undefined): PartCoverage[] => {
  const mod = (id: string) => state?.modules[id];
  const listening = allModules.flatMap((m) =>
    (listeningSetsByModule[m.id] ?? []).filter((s) => s.level === level).map((s) => ({ route: `${m.id}/sluchanie/${s.id}`, done: !!mod(m.id)?.listening?.[s.id] })),
  );
  const reading = allModules.flatMap((m) =>
    (readingSetsByModule[m.id] ?? []).filter((s) => s.level === level).map((s) => ({ route: `${m.id}/czytanie/${s.id}`, done: !!mod(m.id)?.reading?.[s.id] })),
  );
  const language = allModules.flatMap((m) =>
    (languageUseExercisesByModule[m.id] ?? [])
      .filter((e) => e.level === level)
      .map((e) => ({ route: `${m.id}/srodki/${e.id}`, done: (mod(m.id)?.exercises?.[e.id]?.best ?? 0) >= EXERCISE_PASS_SCORE })),
  );
  const writing = allModules
    .flatMap((m) => (writingPromptsByModule[m.id] ?? []).filter((p) => p.level === level).map((p) => ({ route: `${m.id}/pisanie/${p.id}`, done: essayDone(p, essaysOf(mod(m.id), m.id)[p.id]) })));
  // The oral exam has no level: the same tasks for everyone.
  const speaking = allModules.flatMap((m) =>
    m.pictureDescription.examQuestions.map((q) => ({ route: `${m.id}/opis-foto/${questionItem(q.questionNumber)}`, done: !!mod(m.id)?.pictureNotes?.[q.questionNumber]?.trim() })),
  );
  return [part('listening', listening), part('reading', reading), part('language', language), part('writing', writing), part('speaking', speaking)];
};

/** Whole days from today to an ISO date, or undefined once it has passed. */
export const daysTo = (isoDate: string, now = Date.now()): number | undefined => {
  const days = Math.ceil((new Date(`${isoDate}T00:00:00`).getTime() - now) / 86_400_000);
  return days >= 0 ? days : undefined;
};
