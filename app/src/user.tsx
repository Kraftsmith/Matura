import React, { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ApiError, fetchClass, fetchMe, logout, patchMe } from './accountApi';
import { AuthGate, type GateStatus } from './components/auth/AuthGate';
import { RETURN_KEY } from './components/auth/returnTo';
import { ACCOUNT_KEY, goesOnSignOut, readBrowserMode, statusWithoutUser, writeBrowserMode } from './guest/browserAccount';
import { readGuestUser, writeGuestLevel } from './guest/guestUser';
import { claimedBy, dropClaim } from './guest/transfer';
import { UserContext, type UserValue } from './user-context';
import { publicPage } from './userRoute';
import { LINK_KEY } from './trial/link';
import { useHash } from './trial/useHash';
import { useSettings } from './useSettings';
import type { AccountUser, ClassStudent } from './users';

const TrialApp = lazy(() => import('./components/trial/TrialApp'));
/** The short trial matura: outside the gate and the app, open to anybody, also where a session is over. */
const TRIAL_PAGE = /^#\/?probna-matura(\/|$)/;

const takeReturnTo = (): string | undefined => {
  try {
    const value = window.sessionStorage.getItem(RETURN_KEY) ?? undefined;
    window.sessionStorage.removeItem(RETURN_KEY);
    return value;
  } catch {
    return undefined;
  }
};

/** The computer may be a school one: nothing of the learner's stays behind after signing out. */
const clearLocalData = () => {
  try {
    window.sessionStorage.removeItem(RETURN_KEY);
    window.sessionStorage.removeItem(LINK_KEY);
    for (const key of Object.keys(window.localStorage)) {
      if (goesOnSignOut(key)) window.localStorage.removeItem(key);
    }
  } catch {
    /* storage unavailable: nothing was saved there either */
  }
};

/** Whoever registered here practised here first: their languages, level and place come along. */
const claimOf = (email: string) => {
  try {
    return claimedBy(window.localStorage, email);
  } catch {
    return undefined;
  }
};

const forgetClaim = (email: string) => {
  try {
    dropClaim(window.localStorage, email);
  } catch {
    /* storage unavailable: there is no claim either */
  }
};

const NO_STUDENTS: ClassStudent[] = [];
const noop = async () => {};

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { uiLang, translationLang, setUiLang, setTranslationLang } = useSettings();
  const [status, setStatus] = useState<GateStatus>('loading');
  const [expired, setExpired] = useState(false);
  const [user, setUser] = useState<AccountUser>();
  const [guest, setGuest] = useState<AccountUser>(readGuestUser);
  const [students, setStudents] = useState<ClassStudent[]>([]);
  const [classLoaded, setClassLoaded] = useState(false);
  const appliedFor = useRef<string>(undefined);
  // Signing in or out starts a new generation: a slow answer to an older /api/me must not overrule it.
  const generation = useRef(0);

  const load = useCallback(() => {
    const mine = ++generation.current;
    // oxlint-disable-next-line react/set-state-in-effect
    setStatus('loading');
    fetchMe()
      .then((me) => {
        if (mine !== generation.current) return;
        writeBrowserMode('account');
        setUser(me);
        setStatus('ready');
      })
      .catch((e: unknown) => {
        if (mine !== generation.current) return;
        setStatus(statusWithoutUser(readBrowserMode(), e instanceof ApiError && e.status === 401));
      });
  }, []);

  // The first check of the session after the page opens.
  useEffect(load, [load]);

  const userId = user?.id;
  const session = useRef<string>(undefined);
  useEffect(() => {
    session.current = userId;
  }, [userId]);

  const markSignedOut = useCallback(() => {
    // A late 401 to a request of a session that is already over: the person has signed out or gone on as a guest.
    if (!userId || session.current !== userId) return;
    session.current = undefined;
    generation.current++;
    appliedFor.current = undefined;
    setUser(undefined);
    setExpired(true);
    setStatus('anon');
  }, [userId]);

  /** "Kontynuuj bez konta": from the sign-in page, or after a session that is over. */
  const continueAsGuest = useCallback(() => {
    generation.current++;
    // Without a connection the session may still be good: then this is for now only, and the next opening asks again.
    // From a guest's own sign-in page there is nothing to change either: only a session that is over makes the browser a guest's.
    if (status === 'anon') writeBrowserMode('guest');
    setExpired(false);
    setStatus('guest');
    const back = takeReturnTo();
    if (publicPage(window.location.hash)) window.location.hash = back && !publicPage(back) ? back : 'dashboard';
  }, [status]);

  /** The same, but nobody asked to be a guest here: the browser stays the account's, and the next opening asks to sign in. */
  const guestForNow = useCallback(() => {
    generation.current++;
    setExpired(false);
    setStatus('guest');
  }, []);

  /** A change of the signed-in account. The server's late answer after signing out must not bring the account back. */
  const setAccount = useCallback((next: AccountUser) => setUser((current) => (current?.id === next.id ? next : current)), []);

  const setGuestAccount = useCallback((next: AccountUser) => {
    writeGuestLevel(next.level);
    setGuest(next);
  }, []);

  // Signed in in another tab: this one must not go on collecting work as a guest.
  useEffect(() => {
    if (status !== 'guest') return;
    const onStorage = (e: StorageEvent) => {
      if (e.key === ACCOUNT_KEY && e.newValue === 'account') load();
    };
    // A frozen tab hears no storage events, and one opened without a connection has the account's mode already.
    const onVisible = () => {
      if (document.visibilityState !== 'visible' || readBrowserMode() !== 'account') return;
      const mine = generation.current;
      fetchMe()
        .then((me) => {
          if (mine !== generation.current) return;
          generation.current++;
          setUser(me);
          setStatus('ready');
        })
        .catch(() => undefined);
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener('pageshow', onVisible);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('pageshow', onVisible);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [status, load]);

  const signedIn = useCallback((me: AccountUser) => {
    generation.current++;
    writeBrowserMode('account');
    const claim = claimOf(me.email);
    // Set up before this sign-in, so not by the registration here: the form does not say that an address is taken.
    if (claim && me.onboarded) forgetClaim(me.email);
    const level = me.level ?? readGuestUser().level;
    const fresh = claim && !me.onboarded && me.role === 'student' ? { translationLang, ...(level ? { level } : {}) } : undefined;
    if (fresh) patchMe(fresh).catch(() => undefined);
    setUser({ ...me, ...fresh });
    setExpired(false);
    setStatus('ready');
    window.location.hash = takeReturnTo() ?? claim?.returnTo ?? 'dashboard';
  }, [translationLang]);

  const signOut = useCallback(async () => {
    generation.current++;
    session.current = undefined;
    await logout().catch(() => undefined);
    clearLocalData();
    writeBrowserMode('guest');
    appliedFor.current = undefined;
    setUser(undefined);
    setStudents([]);
    setClassLoaded(false);
    setExpired(false);
    setGuest(readGuestUser());
    setStatus('guest');
    window.location.hash = 'dashboard';
  }, []);

  const isTeacher = user?.role === 'teacher';

  const refreshClass = useCallback(async () => {
    try {
      setStudents(await fetchClass());
      setClassLoaded(true);
    } catch (e) {
      if (e instanceof ApiError && e.status === 404) markSignedOut();
    }
  }, [markSignedOut]);

  // The class is loaded when the teacher signs in and again whenever they come back to the tab: learners save in between.
  useEffect(() => {
    if (!isTeacher) return;
    // oxlint-disable-next-line react/set-state-in-effect
    void refreshClass();
    const onVisible = () => {
      if (document.visibilityState === 'visible') void refreshClass();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [isTeacher, refreshClass]);

  // Languages follow the account: applied once after signing in, then every change is saved to it.
  useEffect(() => {
    if (!user) return;
    if (appliedFor.current !== user.id) {
      if (uiLang !== user.uiLang) setUiLang(user.uiLang);
      else if (translationLang !== user.translationLang) setTranslationLang(user.translationLang);
      else appliedFor.current = user.id;
      return;
    }
    if (uiLang === user.uiLang && translationLang === user.translationLang) return;
    // oxlint-disable-next-line react/set-state-in-effect
    setUser({ ...user, uiLang, translationLang });
    patchMe({ uiLang, translationLang }).catch(() => undefined);
  }, [user, uiLang, translationLang, setUiLang, setTranslationLang]);

  const value = useMemo<UserValue | null>(
    () =>
      user
        ? { user, students, classLoaded, refreshClass, setAccount, signOut, markSignedOut }
        : status === 'guest'
          ? { user: guest, students: NO_STUDENTS, classLoaded: true, refreshClass: noop, setAccount: setGuestAccount, signOut: noop, markSignedOut: () => {} }
          : null,
    [user, guest, status, students, classLoaded, refreshClass, setAccount, setGuestAccount, signOut, markSignedOut],
  );

  const hash = useHash();
  const onTrial = TRIAL_PAGE.test(hash);
  // The gate has a button for it; the trial goes on without a connection and learns who this is when it is back.
  useEffect(() => {
    if (!onTrial || status !== 'offline') return;
    window.addEventListener('online', load);
    return () => window.removeEventListener('online', load);
  }, [onTrial, status, load]);

  if (onTrial) {
    return (
      <Suspense fallback={null}>
        <TrialApp
          hash={hash}
          // Without a connection nobody knows whether the session is good: the server says so when the exam is handed in.
          signedIn={status === 'loading' ? undefined : status === 'ready' || status === 'offline'}
          fullAccess={user?.fullAccess === true}
          // Handed in by email while the account could not be checked: the free section opens all the same.
          // Not checked yet, for want of a connection: checked now, and the gate says that the session is over.
          onSignedOut={status === 'offline' ? load : markSignedOut}
          onLeave={(byEmail) => {
            if (status === 'anon' || (status === 'offline' && byEmail)) guestForNow();
          }}
        />
      </Suspense>
    );
  }

  return (
    <UserContext.Provider value={value}>
      <AuthGate status={status} expired={expired} user={user} onSignedIn={signedIn} onAccount={setUser} onRetry={load} onGuest={continueAsGuest}>
        {children}
      </AuthGate>
    </UserContext.Provider>
  );
};
