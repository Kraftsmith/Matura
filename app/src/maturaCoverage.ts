import { allModules } from './data/modulesData';
import { languageUseExercisesByModule } from './data/languageUseExercises';
import { listeningSetsByModule } from './data/listening';
import { readingSetsByModule } from './data/reading';
import { EXERCISE_PASS_SCORE, type ProgressState } from './progress-context';
import { writingPromptsByModule } from './data/writingPrompts';
import { essayDone, essaysOf } from './writing';
import { questionItem } from './pictureAnchors';
import { marksComplete, oralTasksOf } from './speaking';
import { dayOf, daysBetween } from './time';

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
  // A set counts at the pass mark, as the "Zaliczone" chip on its card and the Środki exercises below: a set checked at 0% is still to do.
  const passed = (r: { best: number } | undefined) => (r?.best ?? 0) >= EXERCISE_PASS_SCORE;
  const listening = allModules.flatMap((m) =>
    (listeningSetsByModule[m.id] ?? []).filter((s) => s.level === level).map((s) => ({ route: `${m.id}/sluchanie/${s.id}`, done: passed(mod(m.id)?.listening?.[s.id]) })),
  );
  const reading = allModules.flatMap((m) =>
    (readingSetsByModule[m.id] ?? []).filter((s) => s.level === level).map((s) => ({ route: `${m.id}/czytanie/${s.id}`, done: passed(mod(m.id)?.reading?.[s.id]) })),
  );
  // Środki are the section's exercises and the topic test (§15): the section is basic, R practice is in the test (§3, decision 7).
  const language = allModules.flatMap((m) => [
    ...(languageUseExercisesByModule[m.id] ?? [])
      .filter((e) => e.level === level)
      .map((e) => ({ route: `${m.id}/srodki/${e.id}`, done: passed(mod(m.id)?.exercises?.[e.id]) })),
    ...m.testQuestions.filter((q) => q.level === level).map((q) => ({ route: `${m.id}/gramatyka/test/${q.id}`, done: !!mod(m.id)?.testTasks?.[q.id]?.correct })),
  ]);
  const writing = allModules
    .flatMap((m) => (writingPromptsByModule[m.id] ?? []).filter((p) => p.level === level).map((p) => ({ route: `${m.id}/pisanie/${p.id}`, done: essayDone(p, essaysOf(mod(m.id), m.id)[p.id]) })));
  // The oral exam has no level: the same tasks for everyone. Tasks 1 and 3 count once self-checked; task 2 once
  // self-checked or with notes to every question. "Ćwicz" opens the first task not done.
  const speaking = allModules.flatMap((m) =>
    oralTasksOf(m.id).map((task) => {
      const p = mod(m.id);
      const checked = marksComplete(p?.speaking?.[task]?.marks);
      if (task !== 'opis') return { route: `${m.id}/${task}`, done: checked };
      const open = m.pictureDescriptions[0].examQuestions.find((q) => !p?.pictureNotes?.[q.questionNumber]?.trim());
      return { route: `${m.id}/opis-foto${open && !checked ? `/${questionItem(open.questionNumber)}` : ''}`, done: checked || !open };
    }),
  );
  return [part('listening', listening), part('reading', reading), part('language', language), part('writing', writing), part('speaking', speaking)];
};

/** Calendar days in Warsaw from today to an ISO date: 0 on the day itself, undefined once it has passed. */
export const daysTo = (isoDate: string, now = Date.now()): number | undefined => {
  const days = daysBetween(dayOf(new Date(now)), isoDate);
  return days >= 0 ? days : undefined;
};
