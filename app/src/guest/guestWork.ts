import type { EssayWork, ModuleProgress, ProgressState, SetResult } from '../progress-context';
import { testExercises } from '../testOrder';
import { marksComplete } from '../speaking';
import { countWords, essaysOf, writingLimits } from '../writing';

/** What the work of a guest amounts to, as the offers of an account name it. */
export interface WorkCount {
  exercises: number;
  cards: number;
}

type Modules = readonly (Parameters<typeof testExercises>[0])[];

const typed = (values: readonly string[]) => values.some((v) => v.trim());

/** Ids of the tasks the learner finished: a saved result, which outlives "try again", or answers checked and not revealed. */
const finished = (results: Record<string, unknown> | undefined, work: Record<string, { checked: boolean; revealed?: boolean; answers: Record<string, string> }> | undefined): number =>
  new Set([...Object.keys(results ?? {}), ...Object.entries(work ?? {}).filter(([, w]) => w.checked && !w.revealed && typed(Object.values(w.answers))).map(([id]) => id)]).size;

/**
 * The grammar exercises answered to the last question, by results that outlive starting the test over. A test with a
 * score and no single results is from before they were kept: it counts as one.
 */
const grammarExercises = (m: ModuleProgress, module: Modules[number] | undefined): number => {
  const results = m.testTasks ?? {};
  if (Object.keys(results).length === 0) return m.test?.best ? 1 : 0;
  return module ? testExercises(module).filter((e) => e.questions.every((q) => results[q.id])).length : 0;
};

/** Long enough for its level (the task id carries it: czlowiek-r, czlowiek-r-2), or marked by the learner against the criteria. */
const essayFinished = (promptId: string, e: EssayWork) => !!e.selfCheck || countWords(e.text) >= writingLimits[/-r(-\d+)?$/.test(promptId) ? 'R' : 'P'].min;

/** Finished exercises, essays and oral self-checks; and the cards the learner added or marked, each once. */
export const countGuestWork = (guest: ProgressState, modules: Modules): WorkCount => {
  let exercises = guest.oralMocks?.length ?? 0;
  const cards = new Set<string>();
  for (const [id, m] of Object.entries(guest.modules)) {
    exercises += Object.values(m.gapWork ?? {}).filter((w) => w.best !== undefined || (w.checked && !w.revealed && typed(w.values))).length;
    exercises += finished(m.exercises, m.exerciseWork);
    exercises += finished(m.listening as Record<string, SetResult> | undefined, m.listeningWork);
    exercises += finished(m.reading, m.readingWork);
    exercises += grammarExercises(m, modules.find((x) => x.id === id));
    exercises += Object.entries(essaysOf(m, id)).filter(([prompt, e]) => essayFinished(prompt, e)).length;
    exercises += Object.values(m.speaking ?? {}).filter((w) => marksComplete(w?.marks)).length;
    for (const card of [...m.mastered, ...m.review]) cards.add(`${id}/${card}`);
  }
  for (const [id, list] of Object.entries(guest.cards ?? {})) for (const card of list) cards.add(`${id}/${card.id}`);
  return { exercises, cards: cards.size };
};

/** When the oldest saved work was done, if it says so: the public site saves here too, and notes no day of its own. */
export const firstWorkAt = (guest: ProgressState): string | undefined =>
  [...JSON.stringify(guest).matchAll(/"(?:at|lastAt|createdAt)":"(\d{4}-\d\d-\d\dT[^"]+)"/g)].map((m) => m[1]!).sort()[0];

/**
 * Whether there is anything to move to an account. Wider than the count: an unfinished exercise or a note to an oral
 * question is not a finished exercise, but it is not to be lost either.
 */
export const hasGuestWork = (guest: ProgressState | undefined): guest is ProgressState => {
  if (!guest) return false;
  if (guest.oralMocks?.length || Object.values(guest.cards ?? {}).some((list) => list.length > 0)) return true;
  return Object.entries(guest.modules).some(
    ([id, m]) =>
      m.mastered.length > 0 ||
      m.review.length > 0 ||
      !!m.test?.best ||
      [m.exercises, m.listening, m.reading, m.testTasks, m.speaking].some((x) => Object.keys(x ?? {}).length > 0) ||
      Object.values(m.gapWork ?? {}).some((w) => w.best !== undefined || (w.revealed ? !!w.answered?.length : typed(w.values))) ||
      [m.exerciseWork, m.listeningWork, m.readingWork].some((x) => Object.values(x ?? {}).some((w) => (w.revealed ? !!w.answered?.length : typed(Object.values(w.answers))))) ||
      typed(Object.values(m.testWork?.answers ?? {})) ||
      typed(Object.values(m.pictureNotes ?? {})) ||
      Object.values(essaysOf(m, id)).some((e) => e.text.trim() || e.selfCheck),
  );
};
