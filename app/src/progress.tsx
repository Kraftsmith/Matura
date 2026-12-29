import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ApiError, clearStudentProgress, fetchProgress, putMeta, putModule } from './accountApi';
import { ProgressContext, emptyModuleProgress, emptyProgressState, type ModuleProgress, type ProgressState, type ProgressValue } from './progress-context';
import {
  findCard,
  isProgressState,
  makeCard,
  mergeGuestProgress,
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
} from './progressOps';
import { EMPTY, META, cacheToWrite, changedIds, fingerprint, mergeServer, metaOf, moduleData, newerIds, parseCache, sentElsewhere, stamped, withModules, type Cache, type PullStart } from './progressSync';
import { readGuestProgress, removeGuestProgress } from './guest/guestStorage';
import { countGuestWork, hasGuestWork } from './guest/guestWork';
import { allModules } from './data/modulesData';
import { useSettings } from './useSettings';
import { useUser } from './useUser';

/** The browser-only store from before accounts. Read once, for the learner it belongs to. */
const LEGACY_KEY = 'matura.progress.v3';
const SAVE_DELAY_MS = 1500;
/** Work typed in another tab is sent by that tab; this one steps in only if it did not (closed, or without a connection). */
const OTHER_TAB_SAVE_DELAY_MS = 10_000;
const FIRST_RETRY_MS = 5000;
const MAX_RETRY_MS = 60_000;

const cacheKey = (userId: string) => `matura.progress.cache.${userId}`;

const readCache = (userId: string): Cache | undefined => {
  try {
    return parseCache(window.localStorage.getItem(cacheKey(userId)));
  } catch {
    return undefined;
  }
};

const readLegacy = (userId: string): ProgressState | undefined => {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(LEGACY_KEY) ?? 'null') as { users?: Record<string, unknown> } | null;
    const state = parsed?.users?.[userId];
    return isProgressState(state) ? state : undefined;
  } catch {
    return undefined;
  }
};

/** Removes only this user's part: a shared browser may hold someone else's work too. */
const dropLegacy = (userId: string) => {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(LEGACY_KEY) ?? 'null') as { users?: Record<string, unknown> } | null;
    if (!parsed?.users) return;
    delete parsed.users[userId];
    if (Object.keys(parsed.users).length === 0) window.localStorage.removeItem(LEGACY_KEY);
    else window.localStorage.setItem(LEGACY_KEY, JSON.stringify(parsed));
  } catch {
    /* storage unavailable: nothing to remove */
  }
};

/** Names the topics a guest worked in, for the transfer question. */
const guestTopics = (guest: ProgressState): string => {
  const ids = new Set([...Object.keys(guest.modules), ...Object.keys(guest.cards ?? {})]);
  return allModules
    .filter((m) => ids.has(m.id))
    .map((m) => `„${m.titlePl}”`)
    .join(', ');
};

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, students, refreshClass, markSignedOut } = useUser();
  const { t } = useSettings();
  const userId = user.id;
  // The teacher's own practice stays in this browser; only learners' work goes to the server.
  const syncing = user.role === 'student';
  const [initial] = useState(() => {
    const cached = readCache(userId);
    const prints = fingerprint(cached?.state ?? emptyProgressState());
    const sent = cached ? Object.fromEntries(Object.entries(prints).filter(([id]) => !cached.dirty.includes(id))) : {};
    return { state: cached?.state ?? emptyProgressState(), stamps: cached?.stamps ?? {}, prints, sent };
  });
  const [state, setState] = useState<ProgressState>(initial.state);
  const [saveFailed, setSaveFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [retry, setRetry] = useState(0);

  const stateRef = useRef(state);
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  const retryMs = useRef(0);
  const offered = useRef(false);
  const pulls = useRef({ asked: 0, answered: 0 });
  const synced = useRef<Record<string, string>>(initial.sent);
  /** When each module was last changed; the version with the later time wins between tabs. */
  const stamps = useRef(initial.stamps);
  /** The prints of the last state seen, to tell which modules the learner has just changed. */
  const seen = useRef(initial.prints);
  /** The state on screen came from another tab: that tab has written it to the shared copy and sends it. */
  const fromOtherTab = useRef(false);

  const writeCache = useCallback(() => {
    try {
      const mine: Cache = { state: stateRef.current, dirty: changedIds(fingerprint(stateRef.current), synced.current), stamps: stamps.current };
      window.localStorage.setItem(cacheKey(userId), JSON.stringify(cacheToWrite(mine, readCache(userId))));
    } catch {
      /* storage unavailable: the work is still in this tab and goes to the server */
    }
  }, [userId]);

  /** Puts work from elsewhere on the screen at once, so a key pressed next lands on top of it and not on the old text. */
  const show = useCallback((next: ProgressState) => {
    seen.current = fingerprint(next);
    stateRef.current = next;
    flushSync(() => setState(next));
  }, []);

  /** Takes what another tab changed later than this one, and notes what it has already sent. */
  const takeNewer = useCallback(() => {
    const shared = readCache(userId);
    if (!shared) return;
    const ids = newerIds(shared.stamps, stamps.current);
    if (ids.length > 0) {
      stamps.current = { ...stamps.current, ...Object.fromEntries(ids.map((id) => [id, shared.stamps[id]])) };
      fromOtherTab.current = true;
      show(withModules(stateRef.current, shared.state, ids));
    }
    const prints = fingerprint(stateRef.current);
    synced.current = { ...synced.current, ...Object.fromEntries(sentElsewhere(shared, stamps.current).map((id) => [id, prints[id] ?? EMPTY])) };
  }, [userId, show]);

  const fail = useCallback(
    (e: unknown) => {
      if (e instanceof ApiError && e.status === 401) markSignedOut();
      else setSaveFailed(true);
    },
    [markSignedOut],
  );

  const pull = useCallback(async () => {
    try {
      // Called from an effect too, where React cannot render at once.
      await Promise.resolve();
      takeNewer();
      const start: PullStart = { unsent: changedIds(fingerprint(stateRef.current), synced.current), stamps: stamps.current };
      const mine = ++pulls.current.asked;
      const server = await fetchProgress();
      // An answer to an earlier question that came after a later one: it knows less.
      if (mine < pulls.current.answered) return;
      pulls.current.answered = mine;
      takeNewer();
      const local = stateRef.current;
      const merged = mergeServer(server, local, synced.current, stamps.current, start);
      synced.current = merged.synced;
      const changed = changedIds(fingerprint(merged.state), fingerprint(local));
      if (changed.length > 0) {
        stamps.current = stamped(stamps.current, changed);
        fromOtherTab.current = false;
        show(merged.state);
      }
      setReady(true);

      const serverPrints = fingerprint(server);
      const serverEmpty = Object.keys(serverPrints).length === 1 && serverPrints[META] === EMPTY;
      const legacy = offered.current ? undefined : readLegacy(userId);
      // What a guest did on the public site before signing up (Spec - Landing §8.3): offered once, then the key goes.
      const guest = offered.current ? undefined : readGuestProgress();
      offered.current = true;
      if (legacy) {
        if (serverEmpty && window.confirm(t('progress.importAsk'))) setState(legacy);
        dropLegacy(userId);
      }
      if (guest) {
        const counts = countGuestWork(guest, allModules);
        if (hasGuestWork(guest) && window.confirm(t('progress.importGuestAsk', { topics: guestTopics(guest), n: counts.exercises, m: counts.cards }))) {
          setState((prev) => mergeGuestProgress(prev, guest));
        }
        removeGuestProgress();
      }
    } catch (e) {
      fail(e);
    }
  }, [fail, show, t, takeNewer, userId]);

  /** Sends every changed module; true when all of them were accepted. */
  const push = useCallback((): Promise<boolean> => {
    const run = queue.current.then(async () => {
      takeNewer();
      const current = stateRef.current;
      const prints = fingerprint(current);
      try {
        for (const id of changedIds(prints, synced.current)) {
          await (id === META ? putMeta(metaOf(current)) : putModule(id, moduleData(current, id)));
          synced.current = { ...synced.current, [id]: prints[id] ?? EMPTY };
        }
        retryMs.current = 0;
        setSaveFailed(false);
        writeCache();
        return true;
      } catch (e) {
        fail(e);
        retryMs.current = Math.min(MAX_RETRY_MS, retryMs.current * 2 || FIRST_RETRY_MS);
        window.setTimeout(() => setRetry((n) => n + 1), retryMs.current);
        return false;
      }
    });
    queue.current = run;
    return run;
  }, [fail, takeNewer, writeCache]);

  // Callers waiting for an explicit save. Served from the effect below, after the state they changed has rendered.
  const waiting = useRef<((ok: boolean) => void)[]>([]);
  const [flushTick, setFlushTick] = useState(0);

  const flush = useCallback(
    () =>
      new Promise<boolean>((resolve) => {
        if (!syncing) {
          resolve(true);
          return;
        }
        waiting.current.push(resolve);
        setFlushTick((n) => n + 1);
      }),
    [syncing],
  );

  useEffect(() => {
    const prints = fingerprint(state);
    const changed = changedIds(prints, seen.current);
    if (changed.length > 0) {
      stamps.current = stamped(stamps.current, changed);
      fromOtherTab.current = false;
    }
    seen.current = prints;
    stateRef.current = state;
    // Writing another tab's work back would hand it an echo of its own older text.
    if (!fromOtherTab.current) writeCache();
    if (!syncing) return;
    if (waiting.current.length > 0) {
      const waiters = waiting.current;
      waiting.current = [];
      void push().then((ok) => waiters.forEach((w) => w(ok)));
      return;
    }
    if (!ready || changedIds(prints, synced.current).length === 0) return;
    const id = window.setTimeout(() => void push(), fromOtherTab.current ? OTHER_TAB_SAVE_DELAY_MS : SAVE_DELAY_MS);
    return () => window.clearTimeout(id);
  }, [state, ready, retry, flushTick, syncing, push, writeCache]);

  // Another device may have saved while this tab slept; a lost connection may be back.
  useEffect(() => {
    if (!syncing) return;
    // oxlint-disable-next-line react/set-state-in-effect
    void pull();
    const onVisible = () => {
      if (document.visibilityState === 'visible') void pull();
    };
    const onOnline = () => void pull();
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('online', onOnline);
    return () => {
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('online', onOnline);
    };
  }, [syncing, pull]);

  // Another tab saved: take what is newer there, otherwise this tab's next write would overwrite that work.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === cacheKey(userId)) takeNewer();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [userId, takeNewer]);

  const allStates = useMemo(() => {
    const all: Record<string, ProgressState> = { [userId]: state };
    for (const s of students) all[s.id] = s.progress;
    return all;
  }, [userId, state, students]);

  const getModuleFor = useCallback(
    (uid: string, moduleId: string): ModuleProgress => allStates[uid]?.modules[moduleId] ?? emptyModuleProgress(),
    [allStates],
  );

  const getModule = useCallback((moduleId: string) => getModuleFor(userId, moduleId), [getModuleFor, userId]);

  const updateUser = useCallback((fn: (s: ProgressState) => ProgressState) => setState(fn), []);

  const updateModule = useCallback<ProgressValue['updateModule']>((moduleId, fn) => updateUser((s) => opUpdateModule(s, moduleId, fn)), [updateUser]);
  const setCardStatus = useCallback<ProgressValue['setCardStatus']>((moduleId, cardId, status) => updateUser((s) => opSetCardStatus(s, moduleId, cardId, status)), [updateUser]);
  const saveTestResult = useCallback<ProgressValue['saveTestResult']>((moduleId, score) => updateUser((s) => opSaveTestResult(s, moduleId, score)), [updateUser]);
  const saveExerciseResult = useCallback<ProgressValue['saveExerciseResult']>(
    (moduleId, exerciseId, score) => updateUser((s) => opSaveExerciseResult(s, moduleId, exerciseId, score)),
    [updateUser],
  );
  const saveOralMock = useCallback<ProgressValue['saveOralMock']>((result) => updateUser((s) => opSaveOralMock(s, result)), [updateUser]);
  const touchModule = useCallback<ProgressValue['touchModule']>((moduleId) => updateUser((s) => opTouchModule(s, moduleId)), [updateUser]);
  const touchDeck = useCallback<ProgressValue['touchDeck']>((moduleId) => updateUser((s) => opTouchDeck(s, moduleId)), [updateUser]);

  const addCard = useCallback<ProgressValue['addCard']>(
    (moduleId, draft) => {
      const card = makeCard(moduleId, draft);
      updateUser((s) => opAddCard(s, moduleId, card));
      return card;
    },
    [updateUser],
  );

  const updateCard = useCallback<ProgressValue['updateCard']>((moduleId, cardId, patch) => updateUser((s) => opUpdateCard(s, moduleId, cardId, patch)), [updateUser]);

  const removeCard = useCallback<ProgressValue['removeCard']>(
    (moduleId, cardId) => {
      const removed = findCard(state, moduleId, cardId);
      if (removed) updateUser((s) => opRemoveCard(s, moduleId, cardId));
      return removed;
    },
    [state, updateUser],
  );

  const restoreCard = useCallback<ProgressValue['restoreCard']>((moduleId, card, status) => updateUser((s) => opRestoreCard(s, moduleId, card, status)), [updateUser]);

  const moveCard = useCallback<ProgressValue['moveCard']>(
    (fromModuleId, toModuleId, cardId, patch) => {
      const removed = removeCard(fromModuleId, cardId);
      if (removed) restoreCard(toModuleId, { ...removed.card, ...patch, updatedAt: new Date().toISOString() }, removed.status);
    },
    [removeCard, restoreCard],
  );

  /** Clears statuses and results; the learner's own cards are their writing, so they stay. */
  const resetUser = useCallback(
    (uid: string) => {
      if (uid === userId) setState(opReset);
      else clearStudentProgress(uid).then(refreshClass).catch(() => setSaveFailed(true));
    },
    [userId, refreshClass],
  );

  const value = useMemo<ProgressValue>(
    () => ({ userId, state, allStates, getModule, getModuleFor, updateModule, setCardStatus, saveTestResult, saveExerciseResult, saveOralMock, touchModule, touchDeck, addCard, updateCard, removeCard, restoreCard, moveCard, resetUser, flush, saveFailed }),
    [userId, state, allStates, getModule, getModuleFor, updateModule, setCardStatus, saveTestResult, saveExerciseResult, saveOralMock, touchModule, touchDeck, addCard, updateCard, removeCard, restoreCard, moveCard, resetUser, flush, saveFailed],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
};
