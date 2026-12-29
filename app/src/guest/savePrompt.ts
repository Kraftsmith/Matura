import { isDay } from '../time';
import type { WorkCount } from './guestWork';

/**
 * When a guest is offered an account (Spec "Работа без аккаунта", "Когда система предлагает аккаунт"). Pure rules;
 * the state lives in this browser next to the work.
 */
export const PROMPT_KEY = 'matura.guest.prompt.v1';

/** The card stands under a result from the third finished exercise on. */
export const OFFER_FROM_EXERCISES = 3;

export interface PromptState {
  /** The day the guest's work began: on a later day the card also stands on the dashboard. */
  startedOn?: string;
  /** "Później": the day it was pressed and what the work amounted to then. */
  later?: WorkCount & { on: string };
}

const isCount = (v: unknown): v is number => typeof v === 'number' && v >= 0;

export const parsePrompt = (raw: string | null): PromptState => {
  try {
    const { startedOn, later } = (JSON.parse(raw ?? 'null') ?? {}) as PromptState;
    return {
      ...(isDay(startedOn) ? { startedOn } : {}),
      ...(later && isDay(later.on) && isCount(later.exercises) && isCount(later.cards) ? { later: { on: later.on, exercises: later.exercises, cards: later.cards } } : {}),
    };
  } catch {
    return {};
  }
};

/** After "Później" the card waits for another day and for new work; doing the same exercise again is not new work. */
const mayReturn = (work: WorkCount, { later }: PromptState, today: string): boolean =>
  !later || (today > later.on && (work.exercises > later.exercises || work.cards > later.cards));

export const offerAfterExercise = (work: WorkCount, prompt: PromptState, today: string): boolean =>
  work.exercises >= OFFER_FROM_EXERCISES && mayReturn(work, prompt, today);

/** `hasWork`: anything saved, a draft too (hasGuestWork); the card on the dashboard names no numbers. */
export const offerOnReturn = (hasWork: boolean, work: WorkCount, prompt: PromptState, today: string): boolean =>
  hasWork && !!prompt.startedOn && today > prompt.startedOn && mayReturn(work, prompt, today);

/** Finished here and now, not found finished on opening the page; `fresh`: the place itself appears only on finishing. */
export const justFinished = (before: boolean | undefined, done: boolean, fresh: boolean): boolean => done && !(before ?? !fresh);

/** Notes the day the work began (`firstDay`, when the work itself tells). Without any work the day is forgotten, but not that "Później" was pressed today. */
export const started = (hasWork: boolean, prompt: PromptState, today: string, firstDay = today): PromptState => {
  if (hasWork) return prompt.startedOn ? prompt : { ...prompt, startedOn: firstDay < today ? firstDay : today };
  if (!prompt.startedOn) return prompt;
  return prompt.later ? { later: { on: prompt.later.on, exercises: 0, cards: 0 } } : {};
};

export const answeredLater = (work: WorkCount, prompt: PromptState, today: string): PromptState => ({ ...prompt, later: { ...work, on: today } });
