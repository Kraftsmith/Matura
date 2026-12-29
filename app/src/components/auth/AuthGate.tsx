import React, { useEffect, useState } from 'react';
import { Button } from '../ui';
import { useSettings } from '../../useSettings';
import { publicPage, publicQuery } from '../../userRoute';
import type { AccountUser } from '../../users';
import { AuthShell, ContinueAsGuest, ForgotScreen, JoinScreen, LoginScreen, RegisterScreen, ResetScreen, VerifyScreen } from './AuthScreens';
import { OnboardingStep, TermsStep } from './FirstRun';
import { readClaim, writeClaim } from '../../guest/transfer';
import { RETURN_KEY } from './returnTo';

/** 'anon': this browser belongs to an account and its session is over; 'guest': nobody has signed in here, and nobody has to. */
export type GateStatus = 'loading' | 'anon' | 'guest' | 'offline' | 'ready';

const rememberAddress = (hash: string) => {
  try {
    if (!hash || hash === '#') return;
    const returnTo = hash.replace(/^#/, '');
    window.sessionStorage.setItem(RETURN_KEY, returnTo);
    // Registered and still practising until the mail comes: the link in it opens where the work has got to.
    const claim = readClaim(window.localStorage);
    if (claim) writeClaim(window.localStorage, { ...claim, returnTo });
  } catch {
    /* storage unavailable: after signing in the dashboard opens instead */
  }
};

interface AuthGateProps {
  status: GateStatus;
  expired: boolean;
  user: AccountUser | undefined;
  onSignedIn: (user: AccountUser) => void;
  onAccount: (user: AccountUser) => void;
  onRetry: () => void;
  onGuest: () => void;
  children: React.ReactNode;
}

/** Nothing of the app renders until it is known whose work it will show: an account's, or a guest's. */
export const AuthGate: React.FC<AuthGateProps> = ({ status, expired, user, onSignedIn, onAccount, onRetry, onGuest, children }) => {
  const { t } = useSettings();
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const route = publicPage(hash);
  // A guest who goes to sign in comes back to the page they left.
  const returnsHere = (status === 'anon' || status === 'guest') && !route;

  useEffect(() => {
    if (returnsHere) rememberAddress(hash);
  }, [returnsHere, hash]);

  // The legal texts are pages of the public site; the old app addresses only forward there.
  if (route?.page === 'regulamin' || route?.page === 'prywatnosc') {
    window.location.replace(route.page === 'regulamin' ? '/regulamin' : '/polityka-prywatnosci');
    return null;
  }
  if (route?.page === 'verify') return <VerifyScreen token={route.param ?? ''} onSignedIn={onSignedIn} />;
  if (route?.page === 'reset') return <ResetScreen token={route.param ?? ''} onSignedIn={onSignedIn} />;

  if (status === 'loading') return <AuthShell title={t('auth.loading')} />;

  // A lost connection must not look like being signed out.
  if (status === 'offline') {
    return (
      <AuthShell title={t('auth.offline')}>
        <Button onClick={onRetry}>{t('auth.retry')}</Button>
        <ContinueAsGuest onGuest={onGuest} />
      </AuthShell>
    );
  }

  if (status === 'guest' && !route) return children;

  if (status !== 'ready' || !user) {
    if (route?.page === 'forgot') return <ForgotScreen />;
    if (route?.page === 'register') return <RegisterScreen query={publicQuery(hash)} onGuest={onGuest} />;
    if (route?.page === 'join') return <RegisterScreen inviteCode={route.param} onGuest={onGuest} />;
    return <LoginScreen expired={expired} onSignedIn={onSignedIn} onGuest={onGuest} query={publicQuery(hash)} />;
  }

  if (route?.page === 'join') return <JoinScreen code={route.param ?? ''} user={user} onAccount={onAccount} />;
  if (!user.termsAccepted) return <TermsStep onAccount={onAccount} />;
  if (!user.onboarded && user.role === 'student') return <OnboardingStep user={user} onAccount={onAccount} />;

  return children;
};
