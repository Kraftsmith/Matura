import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ProgressContext, emptyModuleProgress, emptyProgressState, type ModuleProgress, type ProgressState, type ProgressValue } from '../progress-context';
import {
  findCard,
  makeCard,
  opAddCard,
  opRemoveCard,
  opReset,
  opRestoreCard,
  opSaveExerciseResult, opSaveOralMock,
  opSaveTestResult,
  opSetCardStatus,
  opTouchDeck,
  opTouchModule,
  opUpdateCard,
  opUpdateModule,
} from '../progressOps';
import { GUEST_USER_ID } from './guestUser';
import { GUEST_KEY, readGuestProgress, writeGuestProgress } from './guestStorage';

interface GuestProgressProviderProps {
  /** Topics open on the site; writes to any other topic are ignored. */
  allowedModules: readonly string[];
  /** In the app: there is no HTML to match, so the stored work is there from the first render. */
  eager?: boolean;
  children: React.ReactNode;
}

/**
 * Progress for a visitor without an account, kept in this browser only (Spec - Landing §8.3).
 * The first render is empty on the server and the client alike; the stored work arrives in an effect,
 * so the HTML built at deploy time and the first client render match.
 */
export const GuestProgressProvider: React.FC<GuestProgressProviderProps> = ({ allowedModules, eager = false, children }) => {
  const [initial] = useState<ProgressState>(() => (eager && readGuestProgress()) || emptyProgressState());
  const [state, setState] = useState(initial);
  const [saveFailed, setSaveFailed] = useState(false);
  /** The state that came from the storage and not from the learner: writing it back could only undo another tab's work. */
  const fromStorage = useRef(initial);
  const latest = useRef(state);
  /** The browser has this page's work: if the copy is gone or empty now, another tab cleared it or moved it to an account. */
  const stored = useRef(!!initial.updatedAt);

  useEffect(() => {
    const take = (next: ProgressState) => {
      fromStorage.current = next;
      stored.current = true;
      setState(next);
    };
    const found = eager ? undefined : readGuestProgress();
    if (found) take(found);
    const onStorage = (e: StorageEvent) => {
      // No key: the whole storage was cleared. An empty key: the work has moved to an account in another tab.
      if (e.key === GUEST_KEY || e.key === null) take(readGuestProgress() ?? emptyProgressState());
    };
    // A page the phone had frozen gets no storage events: what was done meanwhile in another tab is taken on coming back.
    const onVisible = () => {
      if (document.visibilityState !== 'visible') return;
      const next = readGuestProgress() ?? emptyProgressState();
      // Only what is newer or cleared: with a full storage the later work is the one on this page.
      if (next.updatedAt ? next.updatedAt > (latest.current.updatedAt ?? '') : stored.current) take(next);
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener('pageshow', onVisible);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('pageshow', onVisible);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [eager]);

  useEffect(() => {
    latest.current = state;
    // The first render's state is never the learner's work either: the stored one is on its way.
    if (state === fromStorage.current || state === initial) return;
    stored.current = writeGuestProgress(state);
    // oxlint-disable-next-line react/set-state-in-effect
    setSaveFailed(!stored.current);
  }, [state, initial]);

  const allowed = useCallback((moduleId: string) => allowedModules.includes(moduleId), [allowedModules]);

  /** Applies an operation on one topic, if that topic is open. */
  const change = useCallback(
    (moduleId: string, fn: (s: ProgressState) => ProgressState) => {
      if (allowed(moduleId)) setState(fn);
    },
    [allowed],
  );

  const getModule = useCallback((moduleId: string): ModuleProgress => state.modules[moduleId] ?? emptyModuleProgress(), [state]);
  const getModuleFor = useCallback((_uid: string, moduleId: string) => getModule(moduleId), [getModule]);

  const updateModule = useCallback<ProgressValue['updateModule']>((moduleId, fn) => change(moduleId, (s) => opUpdateModule(s, moduleId, fn)), [change]);
  const setCardStatus = useCallback<ProgressValue['setCardStatus']>((moduleId, cardId, status) => change(moduleId, (s) => opSetCardStatus(s, moduleId, cardId, status)), [change]);
  const saveTestResult = useCallback<ProgressValue['saveTestResult']>((moduleId, score) => change(moduleId, (s) => opSaveTestResult(s, moduleId, score)), [change]);
  const saveExerciseResult = useCallback<ProgressValue['saveExerciseResult']>(
    (moduleId, exerciseId, score) => change(moduleId, (s) => opSaveExerciseResult(s, moduleId, exerciseId, score)),
    [change],
  );
  const saveOralMock = useCallback<ProgressValue['saveOralMock']>((result) => setState((s) => opSaveOralMock(s, result)), []);
  const touchModule = useCallback<ProgressValue['touchModule']>((moduleId) => change(moduleId, (s) => opTouchModule(s, moduleId)), [change]);
  const touchDeck = useCallback<ProgressValue['touchDeck']>((moduleId) => change(moduleId, (s) => opTouchDeck(s, moduleId)), [change]);

  const addCard = useCallback<ProgressValue['addCard']>(
    (moduleId, draft) => {
      const card = makeCard(moduleId, draft);
      change(moduleId, (s) => opAddCard(s, moduleId, card));
      return card;
    },
    [change],
  );
  const updateCard = useCallback<ProgressValue['updateCard']>((moduleId, cardId, patch) => change(moduleId, (s) => opUpdateCard(s, moduleId, cardId, patch)), [change]);
  const removeCard = useCallback<ProgressValue['removeCard']>(
    (moduleId, cardId) => {
      const removed = findCard(state, moduleId, cardId);
      if (removed) change(moduleId, (s) => opRemoveCard(s, moduleId, cardId));
      return removed;
    },
    [state, change],
  );
  const restoreCard = useCallback<ProgressValue['restoreCard']>((moduleId, card, status) => change(moduleId, (s) => opRestoreCard(s, moduleId, card, status)), [change]);
  const moveCard = useCallback<ProgressValue['moveCard']>(
    (fromModuleId, toModuleId, cardId, patch) => {
      if (!allowed(fromModuleId) || !allowed(toModuleId)) return;
      const removed = findCard(state, fromModuleId, cardId);
      if (!removed) return;
      setState((s) => opRestoreCard(opRemoveCard(s, fromModuleId, cardId), toModuleId, { ...removed.card, ...patch, updatedAt: new Date().toISOString() }, removed.status));
    },
    [allowed, state],
  );
  const resetUser = useCallback(() => setState(opReset), []);
  const flush = useCallback(() => Promise.resolve(true), []);
  const refresh = useCallback(() => Promise.resolve(), []);

  const allStates = useMemo(() => ({ [GUEST_USER_ID]: state }), [state]);

  const value = useMemo<ProgressValue>(
    () => ({
      userId: GUEST_USER_ID,
      state,
      allStates,
      getModule,
      getModuleFor,
      updateModule,
      setCardStatus,
      saveTestResult,
      saveExerciseResult,
      saveOralMock,
      touchModule,
      touchDeck,
      addCard,
      updateCard,
      removeCard,
      restoreCard,
      moveCard,
      resetUser,
      flush,
      refresh,
      saveFailed,
    }),
    [state, allStates, getModule, getModuleFor, updateModule, setCardStatus, saveTestResult, saveExerciseResult, saveOralMock, touchModule, touchDeck, addCard, updateCard, removeCard, restoreCard, moveCard, resetUser, flush, refresh, saveFailed],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
};
