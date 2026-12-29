import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { allModules } from '../data/modulesData';
import { dayOf } from '../time';
import { useNow } from '../useNow';
import { useProgress } from '../useProgress';
import { countGuestWork, firstWorkAt, hasGuestWork } from './guestWork';
import { SaveOfferContext, type SaveOfferValue } from './save-offer-context';
import { PROMPT_KEY, answeredLater, offerAfterExercise, offerOnReturn, parsePrompt, started, type PromptState } from './savePrompt';
import { readClaim } from './transfer';

const readPrompt = (): PromptState => {
  try {
    return parsePrompt(window.localStorage.getItem(PROMPT_KEY));
  } catch {
    return {};
  }
};

/** Whoever has registered here and waits for the mail has already said yes. */
const isRegistered = (): boolean => {
  try {
    return !!readClaim(window.localStorage);
  } catch {
    return false;
  }
};

/** Decides when a guest is offered an account; the rules themselves are in savePrompt.ts. */
export const SaveOfferProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state } = useProgress();
  const today = dayOf(new Date(useNow()));
  const [prompt, setPrompt] = useState(readPrompt);
  const [under, setUnder] = useState<string>();

  /** The browser refused to store the answer: what is stored is older than what this page knows. */
  const unsaved = useRef<PromptState>(undefined);
  const read = useCallback(() => unsaved.current ?? readPrompt(), []);

  const write = useCallback((next: PromptState) => {
    setPrompt(next);
    unsaved.current = undefined;
    try {
      window.localStorage.setItem(PROMPT_KEY, JSON.stringify(next));
    } catch {
      unsaved.current = next;
    }
  }, []);

  const work = useMemo(() => countGuestWork(state, allModules), [state]);
  const hasWork = hasGuestWork(state);

  // The day the work began, and a clean start once it is gone. Read again: another tab may have been answered.
  useEffect(() => {
    const stored = read();
    const first = hasWork && !stored.startedOn ? firstWorkAt(state) : undefined;
    const next = started(hasWork, stored, today, first && dayOf(new Date(first)));
    // oxlint-disable-next-line react/set-state-in-effect
    if (next !== stored) write(next);
    else setPrompt(stored);
  }, [hasWork, read, state, today, write]);

  const finished = useCallback((id: string) => setUnder(id), []);
  const later = useCallback(() => {
    setUnder(undefined);
    write(answeredLater(work, read(), today));
  }, [read, today, work, write]);

  const value = useMemo<SaveOfferValue>(() => {
    const open = !isRegistered();
    return {
      work,
      under: open && offerAfterExercise(work, prompt, today) ? under : undefined,
      onReturn: open && offerOnReturn(hasWork, work, prompt, today),
      finished,
      later,
    };
  }, [finished, hasWork, later, prompt, today, under, work]);

  return <SaveOfferContext.Provider value={value}>{children}</SaveOfferContext.Provider>;
};
