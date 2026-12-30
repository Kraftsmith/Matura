import type { ElementMark, UserFlashcard } from './types';
import { marksComplete, type OralMockResult, type OralWorkKey, type SpeakingWork } from './speaking';
import { emptyModuleProgress, emptyProgressState, type CardStatus, type EssayWork, type GapWork, type ModuleProgress, type ProgressState, type SetResult, type TaskResult, type TestWork } from './progress-context';
import { essaysOf } from './writing';
import { normalise } from './text';
import { gapsDoneAt } from './answered';

/**
 * Pure operations on a learner's progress. The two providers (the account one, synced with the server,
 * and the guest one, kept in this browser) apply them through their own setState, so the rules of
 * "what a card status change means" live in one place.
 */

export const isProgressState = (v: unknown): v is ProgressState =>
  !!v && typeof v === 'object' && (v as ProgressState).version === 1 && typeof (v as ProgressState).modules === 'object';

export const newCardId = (moduleId: string) => `u-${moduleId}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 4)}`;

export const withStatus = (m: ModuleProgress, cardId: string, status: CardStatus): ModuleProgress => {
  const mastered = m.mastered.filter((id) => id !== cardId);
  const review = m.review.filter((id) => id !== cardId);
  if (status === 'mastered') mastered.push(cardId);
  if (status === 'review') review.push(cardId);
  return { ...m, mastered, review };
};

export const statusIn = (m: ModuleProgress | undefined, cardId: string): CardStatus =>
  m?.mastered.includes(cardId) ? 'mastered' : m?.review.includes(cardId) ? 'review' : 'none';

const clampScore = (scorePercent: number) => Math.max(0, Math.min(100, Math.round(scorePercent)));

export const opUpdateModule = (s: ProgressState, moduleId: string, fn: (m: ModuleProgress) => ModuleProgress): ProgressState => ({
  ...s,
  updatedAt: new Date().toISOString(),
  modules: { ...s.modules, [moduleId]: fn(s.modules[moduleId] ?? emptyModuleProgress()) },
});

export const opSetCardStatus = (s: ProgressState, moduleId: string, cardId: string, status: CardStatus) =>
  opUpdateModule(s, moduleId, (m) => withStatus(m, cardId, status));

/** One more attempt on the module test. */
export const withTestResult = (m: ModuleProgress, scorePercent: number, at = new Date().toISOString()): ModuleProgress => {
  const score = clampScore(scorePercent);
  return { ...m, test: { best: Math.max(m.test?.best ?? 0, score), last: score, attempts: (m.test?.attempts ?? 0) + 1, lastAt: at } };
};

/** A checked listening set: best of all checks, and the last one. `attempt: false` when the learner only counted an answer of theirs. */
/**
 * A listening or reading set's result: the best stays, attempts grow only on a real check (not on "Uznaję").
 * `selfAccepted` are the items the learner counted themselves in this check; they stay with the best result they
 * raised, so "Spróbuj ponownie" does not leave a best without its marks (Spec - Egzamin i luki §8.3).
 */
export const withSetResult = (m: ModuleProgress, part: 'listening' | 'reading', setId: string, scorePercent: number, attempt = true, selfAccepted: string[] = [], at = new Date().toISOString()): ModuleProgress => {
  const score = clampScore(scorePercent);
  const previous = m[part]?.[setId];
  const newBest = score >= (previous?.best ?? 0);
  const marks = newBest ? selfAccepted : (previous?.selfAccepted ?? []);
  return {
    ...m,
    [part]: {
      ...m[part],
      [setId]: { best: Math.max(previous?.best ?? 0, score), last: score, attempts: (previous?.attempts ?? 0) + (attempt ? 1 : 0), lastAt: at, ...(marks.length ? { selfAccepted: marks } : {}) },
    },
  };
};

export const withListeningResult = (m: ModuleProgress, setId: string, scorePercent: number, attempt = true, selfAccepted: string[] = []) => withSetResult(m, 'listening', setId, scorePercent, attempt, selfAccepted);

/** One more attempt on an exercise of "Środki językowe". */
export const withExerciseResult = (m: ModuleProgress, exerciseId: string, scorePercent: number, at = new Date().toISOString()): ModuleProgress => {
  const score = clampScore(scorePercent);
  const previous = m.exercises?.[exerciseId];
  return {
    ...m,
    exercises: {
      ...m.exercises,
      [exerciseId]: { best: Math.max(previous?.best ?? 0, score), last: score, attempts: (previous?.attempts ?? 0) + 1, lastAt: at },
    },
  };
};

/** Files the answers of the tasks just checked, each with its own time. A task checked empty was not attempted. */
export const withTaskResults = (m: ModuleProgress, tasks: { id: string; answer: string; correct: boolean }[], at = new Date().toISOString()): ModuleProgress => {
  const attempted = tasks.filter((x) => x.answer.trim());
  if (attempted.length === 0) return m;
  const testTasks = { ...m.testTasks };
  for (const { id, answer, correct } of attempted) testTasks[id] = { answer: answer.trim(), correct, attempts: (testTasks[id]?.attempts ?? 0) + 1, lastAt: at };
  return { ...m, testTasks };
};

export const opTouchModule = (s: ProgressState, moduleId: string) => (s.lastModuleId === moduleId ? s : { ...s, lastModuleId: moduleId });
export const opTouchDeck = (s: ProgressState, moduleId: string) => (s.lastDeckId === moduleId ? s : { ...s, lastDeckId: moduleId });

export const opSetCards = (s: ProgressState, moduleId: string, fn: (cards: UserFlashcard[]) => UserFlashcard[]): ProgressState => ({
  ...s,
  updatedAt: new Date().toISOString(),
  cards: { ...s.cards, [moduleId]: fn(s.cards?.[moduleId] ?? []) },
});

export const makeCard = (moduleId: string, draft: Omit<UserFlashcard, 'id' | 'createdAt'>): UserFlashcard => ({
  ...draft,
  id: newCardId(moduleId),
  createdAt: new Date().toISOString(),
});

export const opAddCard = (s: ProgressState, moduleId: string, card: UserFlashcard) => opSetCards(s, moduleId, (cards) => [...cards, card]);

export const opUpdateCard = (s: ProgressState, moduleId: string, cardId: string, patch: Partial<UserFlashcard>) =>
  opSetCards(s, moduleId, (cards) => cards.map((c) => (c.id === cardId ? { ...c, ...patch, id: cardId, updatedAt: new Date().toISOString() } : c)));

/** Drops the card and its status. */
export const opRemoveCard = (s: ProgressState, moduleId: string, cardId: string) =>
  opUpdateModule(
    opSetCards(s, moduleId, (cards) => cards.filter((c) => c.id !== cardId)),
    moduleId,
    (m) => withStatus(m, cardId, 'none'),
  );

export const findCard = (s: ProgressState, moduleId: string, cardId: string): { card: UserFlashcard; status: CardStatus } | undefined => {
  const card = s.cards?.[moduleId]?.find((c) => c.id === cardId);
  return card ? { card, status: statusIn(s.modules[moduleId], cardId) } : undefined;
};

export const opRestoreCard = (s: ProgressState, moduleId: string, card: UserFlashcard, status: CardStatus) =>
  opUpdateModule(
    opSetCards(s, moduleId, (cards) => [...cards, card]),
    moduleId,
    (m) => withStatus(m, card.id, status),
  );

/** Statuses and results go; the learner's own cards are their writing and stay. */
/** Keeps the latest mock oral exams only, as the server does (api/_lib/progress.ts). */
export const MAX_ORAL_MOCKS = 50;

/** A finished mock oral exam joins the learner's list (Spec - Egzamin i luki §7.5). */
export const opSaveOralMock = (s: ProgressState, result: OralMockResult): ProgressState => ({
  ...s,
  // Saved again after a second look at the points: the same exam, not another one.
  oralMocks: [...(s.oralMocks ?? []).filter((r) => r.at !== result.at), result].slice(-MAX_ORAL_MOCKS),
  updatedAt: new Date().toISOString(),
});

/** The learner's marks for one oral task of a topic. */
export const withSpeaking = (m: ModuleProgress, task: OralWorkKey, marks: ElementMark[], at = new Date().toISOString()): ModuleProgress => ({
  ...m,
  speaking: { ...m.speaking, [task]: { marks, at } },
});

export const opReset = (s: ProgressState): ProgressState => (s.cards ? { ...emptyProgressState(), cards: s.cards } : emptyProgressState());

/* ---------- Guest progress: merging into an account ---------- */

/**
 * Later of two versions of an exercise, but the one with more questions answered comes first: a few answers given
 * later never hide a finished exercise, nor one that got further.
 */
const furtherOf = <T extends { at: string; checked: boolean; revealed?: boolean; answered?: string[] }>(account: T, guest: T, hasWork: (w: T) => boolean): T => {
  const done = (w: T) => (w.checked && !w.revealed ? Infinity : (w.answered?.length ?? 0));
  if (hasWork(account) && hasWork(guest) && done(account) !== done(guest)) return done(account) > done(guest) ? account : guest;
  return laterOf(account, guest, hasWork);
};

/** Later of two versions of the same task. A version that holds nothing of the learner's own never hides one that does. */
const laterOf = <T extends { at: string }>(account: T, guest: T, hasWork: (w: T) => boolean): T => {
  if (hasWork(account) !== hasWork(guest)) return hasWork(account) ? account : guest;
  return guest.at > account.at ? guest : account;
};

/** An exercise's work with its answers by question; `selfAccepted` only in reading and listening. */
interface AnsweredWork {
  answers: Record<string, string>;
  checked: boolean;
  revealed?: boolean;
  answered?: string[];
  selfAccepted?: string[];
  at: string;
}

/**
 * Two versions of an exercise in one. A finished one stays as it is. Otherwise the one that got further stays and the
 * other fills the questions it has not answered: with an answer and its mark, or with what was only typed. The two
 * halves may make a whole: its result is saved by `with…Settled` (itemWork.ts), which knows the questions.
 */
const joinAnswers = <T extends AnsweredWork>(account: T, guest: T): T => {
  const base = furtherOf(account, guest, ownAnswers);
  if (base.checked && !base.revealed) return base;
  const other = base === account ? guest : account;
  const had = base.answered ?? [];
  const added = (other.answered ?? []).filter((id) => !had.includes(id) && other.answers[id]?.trim());
  // Behind a shown key there is nothing typed: neither side's key is an answer to fill in, nor a gap to fill.
  const drafts = base.revealed || other.revealed ? [] : Object.keys(other.answers).filter((id) => !added.includes(id) && !base.answers[id]?.trim() && other.answers[id].trim());
  if (!added.length && !drafts.length) return base;
  const selfAccepted = [...(base.selfAccepted ?? []), ...(other.selfAccepted ?? []).filter((id) => added.includes(id))];
  return {
    ...base,
    answers: { ...base.answers, ...Object.fromEntries([...added, ...drafts].map((id) => [id, other.answers[id]])) },
    ...(added.length ? { answered: [...had, ...added] } : {}),
    ...(selfAccepted.length ? { selfAccepted } : {}),
    at: other.at > base.at ? other.at : base.at,
  };
};

/** Joins two sets of tasks by id: a task of one side comes as it is, a task of both goes through `pick`. */
const joinWork = <T>(account: Record<string, T> | undefined, guest: Record<string, T> | undefined, pick: (a: T, g: T) => T): Record<string, T> => {
  const joined: Record<string, T> = { ...guest, ...account };
  for (const [id, g] of Object.entries(guest ?? {})) if (account && id in account) joined[id] = pick(account[id], g);
  return joined;
};

const typed = (values: string[]) => values.some((v) => v.trim());
/** Something of the learner's own: with the key shown, only what was answered before it. */
const ownAnswers = (w: { answers: Record<string, string>; revealed?: boolean; answered?: string[] }) => (w.revealed ? !!w.answered?.length : typed(Object.values(w.answers)));

/**
 * Results of the same exercise or set on both sides: the later check, the better best with the marks of the check that
 * gave it ("Uznaję", §8.3), the attempts of both.
 */
const mergeResult = <T extends SetResult>(a: T, g: T): T => {
  const { selfAccepted: _marks, ...newer } = g.lastAt > a.lastAt ? g : a;
  // On a tie the later check's marks count, as in withSetResult.
  const better = g.best > a.best || (g.best === a.best && g.lastAt > a.lastAt) ? g : a;
  return { ...newer, best: better.best, attempts: a.attempts + g.attempts, ...(better.selfAccepted?.length ? { selfAccepted: better.selfAccepted } : {}) } as T;
};

const mergeGap = (a: GapWork, g: GapWork): GapWork => {
  const bests = [a.best, g.best].filter((b) => b !== undefined);
  const byIndex = ({ values, ...w }: GapWork) => ({ ...w, answers: Object.fromEntries(values.map((v, i) => [String(i), v])) });
  const { answers, ...joined } = joinAnswers(byIndex(a), byIndex(g));
  const work: GapWork = { ...joined, values: Array.from({ length: Math.max(0, ...Object.keys(answers).map((i) => Number(i) + 1)) }, (_, i) => answers[String(i)] ?? '') };
  // Finished on either side stays finished, whichever answers are kept.
  const doneAt = [gapsDoneAt(a), gapsDoneAt(g)].filter((d) => d !== undefined).sort().at(-1);
  return { ...work, ...(bests.length ? { best: Math.max(...bests) } : {}), ...(doneAt && doneAt !== gapsDoneAt(work) ? { doneAt } : {}) };
};

const mergeTask = (a: TaskResult, g: TaskResult): TaskResult => ({ ...(g.lastAt > a.lastAt ? g : a), attempts: a.attempts + g.attempts });

/** A saved test with at least one answer in it: checking an empty test saves a score of 0 too. */
export const testTaken = (m: ModuleProgress): boolean => !!m.test && (m.test.best > 0 || Object.keys(m.testTasks ?? {}).length > 0);

/** The running test has no dates: the account's answers stay and the guest's fill the tasks it left empty. The run stays the account's own: finished or not. */
const mergeTestWork = (a: TestWork | undefined, g: TestWork | undefined, attempted: Record<string, TaskResult> = {}): TestWork | undefined => {
  // "Check all" on an empty test leaves a finished run with nothing in it.
  if (!g || !typed(Object.values(g.answers))) return a;
  // Nothing typed, yet tried before: the account is about to try again, and its first tries still count.
  const tried = Object.keys(a?.first ?? {}).some((id) => attempted[id]);
  if (!a || (!typed(Object.values(a.answers)) && !tried)) return g;
  const merged: TestWork = { ...a, answers: { ...a.answers }, checked: { ...a.checked }, first: { ...a.first } };
  for (const id of new Set([...Object.keys(g.answers), ...Object.keys(g.checked)])) {
    // An answer already checked comes before one that is only typed.
    if (!g.answers[id]?.trim() || (a.answers[id]?.trim() && (a.checked[id] || !g.checked[id]))) continue;
    // The answer comes with its own marks: a task the account checked empty is not checked with the guest's answer in it.
    merged.answers[id] = g.answers[id];
    delete merged.checked[id];
    if (g.checked[id]) merged.checked[id] = true;
    // The account's own first try counts, also when it is being tried again; a check of nothing was not a try.
    if (a.first?.[id] !== undefined && attempted[id]) continue;
    delete merged.first![id];
    if (g.first?.[id] !== undefined) merged.first![id] = g.first[id];
  }
  return merged;
};

/**
 * The later text. An essay written on paper has only its self-check here; that has no date of its own (withEssay), so it
 * fills the gap of a text without one, if both are about the same topic. A mere choice of the topic hides nothing.
 */
const mergeEssay = (a: EssayWork, g: EssayWork): EssayWork => {
  const [aText, gText] = [!!a.text.trim(), !!g.text.trim()];
  if (aText === gText) return laterOf(a, g, (e) => aText || !!e.selfCheck);
  const [text, paper] = aText ? [a, g] : [g, a];
  return paper.selfCheck && !text.selfCheck && (paper.topicIndex ?? 0) === (text.topicIndex ?? 0) ? { ...text, selfCheck: paper.selfCheck } : text;
};

/** The later self-check of an oral task; one with marks missing never replaces a whole one, nor an untouched one a started one. */
const mergeSpeaking = (a: SpeakingWork, g: SpeakingWork): SpeakingWork =>
  marksComplete(a.marks) || marksComplete(g.marks) ? laterOf(a, g, (w) => marksComplete(w.marks)) : laterOf(a, g, (w) => w.marks.some(Boolean));

const mergeModule = (moduleId: string, account: ModuleProgress, guest: ModuleProgress): ModuleProgress => {
  const known = new Set([...account.mastered, ...account.review]);
  const merged: ModuleProgress = {
    ...account,
    // A status has no date: the account's stays.
    mastered: [...account.mastered, ...guest.mastered.filter((id) => !known.has(id))],
    review: [...account.review, ...guest.review.filter((id) => !known.has(id))],
    gapWork: joinWork(account.gapWork, guest.gapWork, mergeGap),
    exerciseWork: joinWork(account.exerciseWork, guest.exerciseWork, joinAnswers),
    exercises: joinWork(account.exercises, guest.exercises, mergeResult),
    listeningWork: joinWork(account.listeningWork, guest.listeningWork, joinAnswers),
    listening: joinWork(account.listening, guest.listening, mergeResult),
    readingWork: joinWork(account.readingWork, guest.readingWork, joinAnswers),
    reading: joinWork(account.reading, guest.reading, mergeResult),
    testTasks: joinWork(account.testTasks, guest.testTasks, mergeTask),
  };
  if (guest.test && testTaken(guest)) merged.test = account.test && testTaken(account) ? mergeResult(account.test, guest.test) : guest.test;
  const testWork = mergeTestWork(account.testWork, guest.testWork, account.testTasks);
  if (testWork) merged.testWork = testWork;
  // Both sides read through essaysOf, so the old single essay of one is not hidden behind the other's text of the same task.
  if (guest.essays || guest.essay) {
    delete merged.essay;
    merged.essays = joinWork(essaysOf(account, moduleId), essaysOf(guest, moduleId), mergeEssay);
  }
  if (guest.pictureNotes) merged.pictureNotes = joinWork(account.pictureNotes, guest.pictureNotes, (a, g) => (a.trim() || !g.trim() ? a : g));
  if (guest.speaking) merged.speaking = joinWork(account.speaking as Record<string, SpeakingWork>, guest.speaking as Record<string, SpeakingWork>, mergeSpeaking);
  return merged;
};

const changedAt = (c: UserFlashcard) => c.updatedAt ?? c.createdAt;

/** The same card on both sides: the later text under the account's id; a field the later one leaves empty keeps its old value. */
const mergeCard = (a: UserFlashcard, g: UserFlashcard): UserFlashcard => {
  const guestLater = changedAt(g) > changedAt(a);
  const [older, newer] = guestLater ? [a, g] : [g, a];
  const filled = Object.fromEntries(Object.entries(newer).filter(([, v]) => v !== undefined && v !== ''));
  const { updatedAt: _old, ...base } = older;
  return { ...base, ...filled, id: a.id, createdAt: a.createdAt, ...(guestLater ? { updatedAt: changedAt(g) } : {}) } as UserFlashcard;
};

/**
 * The account's progress and the guest's in one. Nothing either side has is dropped: a task only one of them did comes
 * as it is; of two versions of the same task the later one stays, of an exercise the one that got further, with the other's answers to the questions it lacks; where the work has no date the account's stays and
 * the guest's fills the gaps. A card whose front is already in the deck joins that card.
 */
export const mergeGuestProgress = (account: ProgressState, guest: ProgressState): ProgressState => {
  const cards = { ...account.cards };
  /** Guest card id → the account's card with the same front, so its status goes to the card that stays. */
  const sameCard = new Map<string, string>();
  for (const [id, list] of Object.entries(guest.cards ?? {})) {
    const deck = [...(cards[id] ?? [])];
    for (const card of list) {
      const i = deck.findIndex((c) => normalise(c.front) === normalise(card.front));
      if (i < 0) {
        deck.push(card);
        continue;
      }
      sameCard.set(card.id, deck[i].id);
      deck[i] = mergeCard(deck[i], card);
    }
    if (deck.length) cards[id] = deck;
  }

  const modules = { ...account.modules };
  for (const [id, m] of Object.entries(guest.modules)) {
    const own = (ids: string[]) => [...new Set(ids.map((card) => sameCard.get(card) ?? card))];
    const mastered = own(m.mastered);
    modules[id] = mergeModule(id, modules[id] ?? emptyModuleProgress(), { ...m, mastered, review: own(m.review).filter((card) => !mastered.includes(card)) });
  }

  // Mock oral exams of both sides, each once, by date.
  const mocks = [...(account.oralMocks ?? []), ...(guest.oralMocks ?? []).filter((g) => !account.oralMocks?.some((a) => a.at === g.at))];
  mocks.sort((a, b) => a.at.localeCompare(b.at));
  return {
    ...account,
    modules,
    cards,
    lastModuleId: account.lastModuleId ?? guest.lastModuleId,
    lastDeckId: account.lastDeckId ?? guest.lastDeckId,
    ...(mocks.length ? { oralMocks: mocks.slice(-MAX_ORAL_MOCKS) } : {}),
    updatedAt: new Date().toISOString(),
  };
};
