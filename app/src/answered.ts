import type { GapWork } from './progress-context';

/** Which questions of a saved exercise have their answer (progress-context.ts, `answered`). */

interface ItemMarks {
  checked: boolean;
  revealed?: boolean;
  answered?: string[];
}

/** Whether this question has its answer: the whole exercise is checked, or the question on its own. */
export const isAnswered = (work: ItemMarks | undefined, key: string): boolean => !!work && (work.checked || !!work.answered?.includes(key));

/** The answer is the learner's own: in work whose key was shown, only the questions answered before that. */
export const isOwnAnswer = (work: { revealed?: boolean; answered?: string[] }, key: string): boolean => !work.revealed || !!work.answered?.includes(key);

/**
 * Every question has the learner's own answer and the result is not saved yet: the last answer has just been given, or a
 * guest's half has joined the account's. A key shown in one half does not matter then, no answer here comes from it.
 */
export const isToSettle = (work: ItemMarks, keys: string[]): boolean => !(work.checked && !work.revealed) && keys.every((key) => work.answered?.includes(key));

export interface Tally {
  answered: number;
  correct: number;
  total: number;
}

/** How far the exercise is: "3 of 4 so far" counts the questions the learner answered, not those the key filled in. */
export const tally = (work: ItemMarks | undefined, keys: string[], isCorrect: (key: string) => boolean): Tally => {
  const answered = keys.filter((key) => !!work && isAnswered(work, key) && isOwnAnswer(work, key));
  return { answered: answered.length, correct: answered.filter(isCorrect).length, total: keys.length };
};

/**
 * The questions whose answers the key must not touch. An exercise checked as a whole, before the questions were checked
 * one by one, has its answers marked too.
 */
export const answeredKeys = (work: ItemMarks, typed: string[]): string[] => work.answered ?? (work.checked ? typed : []);

/** When a gap-fill was last finished. Work from before the questions were checked one by one counted however it was closed. */
export const gapsDoneAt = (w: GapWork | undefined): string | undefined => w && (w.doneAt ?? (w.checked && (!w.answered || (w.best !== undefined && !w.revealed)) ? w.at : undefined));
