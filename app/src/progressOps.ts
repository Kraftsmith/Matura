import type { ElementMark, UserFlashcard } from './types';
import type { OralMockResult, OralTask, SpeakingWork } from './speaking';
import { emptyModuleProgress, emptyProgressState, type CardStatus, type ModuleProgress, type ProgressState, type SetResult } from './progress-context';
import { essaysOf } from './writing';
import { normalise } from './text';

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

export const opSaveTestResult = (s: ProgressState, moduleId: string, scorePercent: number) => {
  const score = clampScore(scorePercent);
  return opUpdateModule(s, moduleId, (m) => ({
    ...m,
    test: { best: Math.max(m.test?.best ?? 0, score), last: score, attempts: (m.test?.attempts ?? 0) + 1, lastAt: new Date().toISOString() },
  }));
};

/** A checked listening set: best of all checks, and the last one. `attempt: false` when the learner only counted an answer of theirs. */
/**
 * A listening or reading set's result: the best stays, attempts grow only on a real check (not on "Uznaję").
 * `selfAccepted` are the items the learner counted themselves in this check; they stay with the best result they
 * raised, so "Spróbuj ponownie" does not leave a best without its marks (Spec - Egzamin i luki §8.3).
 */
export const withSetResult = (m: ModuleProgress, part: 'listening' | 'reading', setId: string, scorePercent: number, attempt = true, selfAccepted: string[] = []): ModuleProgress => {
  const score = clampScore(scorePercent);
  const previous = m[part]?.[setId];
  const newBest = score >= (previous?.best ?? 0);
  const marks = newBest ? selfAccepted : (previous?.selfAccepted ?? []);
  return {
    ...m,
    [part]: {
      ...m[part],
      [setId]: { best: Math.max(previous?.best ?? 0, score), last: score, attempts: (previous?.attempts ?? 0) + (attempt ? 1 : 0), lastAt: new Date().toISOString(), ...(marks.length ? { selfAccepted: marks } : {}) },
    },
  };
};

export const withListeningResult = (m: ModuleProgress, setId: string, scorePercent: number, attempt = true, selfAccepted: string[] = []) => withSetResult(m, 'listening', setId, scorePercent, attempt, selfAccepted);

export const opSaveExerciseResult = (s: ProgressState, moduleId: string, exerciseId: string, scorePercent: number) => {
  const score = clampScore(scorePercent);
  return opUpdateModule(s, moduleId, (m) => {
    const previous = m.exercises?.[exerciseId];
    return {
      ...m,
      exercises: {
        ...m.exercises,
        [exerciseId]: { best: Math.max(previous?.best ?? 0, score), last: score, attempts: (previous?.attempts ?? 0) + 1, lastAt: new Date().toISOString() },
      },
    };
  });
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
  oralMocks: [...(s.oralMocks ?? []), result].slice(-MAX_ORAL_MOCKS),
  updatedAt: new Date().toISOString(),
});

/** The learner's marks for one oral task of a topic. */
export const withSpeaking = (m: ModuleProgress, task: OralTask, marks: ElementMark[], at = new Date().toISOString()): ModuleProgress => ({
  ...m,
  speaking: { ...m.speaking, [task]: { marks, at } },
});

export const opReset = (s: ProgressState): ProgressState => (s.cards ? { ...emptyProgressState(), cards: s.cards } : emptyProgressState());

/* ---------- Guest progress: counting and merging into an account ---------- */

/**
 * What the guest did: checked gap-fills, exercises and sets, the test (finished or checked task by task), every essay
 * with text and the notes to the oral questions; and how many cards they wrote. Anything here is offered to the
 * account, so nothing the guest wrote is dropped unasked.
 */
export const countGuestWork = (guest: ProgressState): { exercises: number; cards: number } => {
  let exercises = 0;
  for (const [id, m] of Object.entries(guest.modules)) {
    exercises += Object.values(m.gapWork ?? {}).filter((w) => w.checked && !w.revealed).length;
    exercises += Object.values(m.exerciseWork ?? {}).filter((w) => w.checked && !w.revealed).length;
    exercises += Object.values(m.listeningWork ?? {}).filter((w) => w.checked && !w.revealed).length;
    exercises += Object.values(m.readingWork ?? {}).filter((w) => w.checked && !w.revealed).length;
    const taskChecked = Object.keys(m.testTasks ?? {}).length > 0 || Object.entries(m.testWork?.checked ?? {}).some(([q, c]) => c && m.testWork?.answers[q]?.trim());
    if (m.test?.attempts || taskChecked) exercises += 1;
    exercises += Object.values(essaysOf(m, id)).filter((e) => e.text.trim()).length;
    if (Object.values(m.pictureNotes ?? {}).some((n) => n.trim())) exercises += 1;
    exercises += Object.keys(m.speaking ?? {}).length;
  }
  exercises += guest.oralMocks?.length ?? 0;
  const cards = Object.values(guest.cards ?? {}).reduce((n, list) => n + list.length, 0);
  return { exercises, cards };
};

/**
 * Results of the same exercise or set on both sides: the later check, the better best with the marks of the check that
 * gave it ("Uznaję", §8.3), the attempts of both.
 */
const mergeResults = <T extends SetResult>(account: Record<string, T> | undefined, guest: Record<string, T> | undefined): Record<string, T> => {
  const merged: Record<string, T> = { ...guest, ...account };
  for (const [id, g] of Object.entries(guest ?? {})) {
    const a = account?.[id];
    if (!a) continue;
    const { selfAccepted: _marks, ...newer } = g.lastAt > a.lastAt ? g : a;
    const better = g.best > a.best ? g : a;
    merged[id] = { ...newer, best: better.best, attempts: a.attempts + g.attempts, ...(better.selfAccepted?.length ? { selfAccepted: better.selfAccepted } : {}) } as T;
  }
  return merged;
};

const mergeModule = (moduleId: string, account: ModuleProgress, guest: ModuleProgress): ModuleProgress => {
  const known = new Set([...account.mastered, ...account.review]);
  const gapWork = { ...guest.gapWork, ...account.gapWork };
  for (const [id, g] of Object.entries(guest.gapWork ?? {})) {
    const a = account.gapWork?.[id];
    if (a && g.best !== undefined && g.best > (a.best ?? 0)) gapWork[id] = { ...a, best: g.best };
  }
  const merged: ModuleProgress = {
    ...account,
    mastered: [...account.mastered, ...guest.mastered.filter((id) => !known.has(id))],
    review: [...account.review, ...guest.review.filter((id) => !known.has(id))],
    gapWork,
    exerciseWork: { ...guest.exerciseWork, ...account.exerciseWork },
    exercises: mergeResults(account.exercises, guest.exercises),
    listeningWork: { ...guest.listeningWork, ...account.listeningWork },
    listening: mergeResults(account.listening, guest.listening),
    readingWork: { ...guest.readingWork, ...account.readingWork },
    reading: mergeResults(account.reading, guest.reading),
    testTasks: { ...guest.testTasks, ...account.testTasks },
  };
  if (guest.test && (!account.test || guest.test.best > account.test.best)) merged.test = guest.test;
  if (!account.testWork && guest.testWork) merged.testWork = guest.testWork;
  // Both sides read through essaysOf, so the account's old single essay is not hidden behind a guest's text of the same
  // task. The account's essay wins unless it has no text and the guest's has.
  if (guest.essays || guest.essay) {
    const essays = essaysOf(guest, moduleId);
    for (const [id, e] of Object.entries(essaysOf(account, moduleId))) if (e.text.trim() || !essays[id]?.text.trim()) essays[id] = e;
    delete merged.essay;
    merged.essays = essays;
  }
  if (guest.pictureNotes) {
    const notes = { ...guest.pictureNotes };
    for (const [q, text] of Object.entries(account.pictureNotes ?? {})) if (text.trim() || !notes[Number(q)]?.trim()) notes[Number(q)] = text;
    merged.pictureNotes = notes;
  }
  // The later self-check of each oral task wins.
  if (guest.speaking) {
    const speaking = { ...guest.speaking };
    for (const [task, a] of Object.entries(account.speaking ?? {}) as [OralTask, SpeakingWork][]) {
      const g = speaking[task];
      if (!g || a.at >= g.at) speaking[task] = a;
    }
    merged.speaking = speaking;
  }
  return merged;
};

/**
 * The account's progress with the guest's on top: a module the account lacks comes whole; otherwise the
 * account's work wins and only what it lacks is added. Cards join unless the front already exists in that deck.
 */
export const mergeGuestProgress = (account: ProgressState, guest: ProgressState): ProgressState => {
  const modules = { ...account.modules };
  for (const [id, m] of Object.entries(guest.modules)) modules[id] = modules[id] ? mergeModule(id, modules[id], m) : m;
  const cards = { ...account.cards };
  for (const [id, list] of Object.entries(guest.cards ?? {})) {
    const existing = cards[id] ?? [];
    const fronts = new Set(existing.map((c) => normalise(c.front)));
    const fresh = list.filter((c) => !fronts.has(normalise(c.front)));
    if (fresh.length) cards[id] = [...existing, ...fresh];
  }
  // Mock oral exams of both sides, each once, by date.
  const mocks = [...(account.oralMocks ?? []), ...(guest.oralMocks ?? []).filter((g) => !account.oralMocks?.some((a) => a.at === g.at))];
  mocks.sort((a, b) => a.at.localeCompare(b.at));
  return { ...account, modules, cards, ...(mocks.length ? { oralMocks: mocks.slice(-MAX_ORAL_MOCKS) } : {}), updatedAt: new Date().toISOString() };
};
