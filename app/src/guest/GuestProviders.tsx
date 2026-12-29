import React, { useMemo } from 'react';
import { SettingsProvider } from '../settings';
import { UserContext, type UserValue } from '../user-context';
import { TeacherCardsContext } from '../teacher-cards-context';
import { FlashcardDialogProvider } from '../components/FlashcardDialogProvider';
import { GuestProgressProvider } from './guestProgress';
import { GUEST_USER } from './guestUser';
import { NO_TEACHER_CARDS } from './guestValues';

const noop = async () => {};

interface GuestProvidersProps {
  /** Topics open on the site (Spec - Landing §8). */
  allowedModules: readonly string[];
  children?: React.ReactNode;
}

/**
 * Everything a section component needs to run on the public site without an account and without a single
 * request: settings, a guest user, no teacher cards, progress in this browser, and the flashcard dialog.
 */
export const GuestProviders: React.FC<GuestProvidersProps> = ({ allowedModules, children }) => {
  const user = useMemo<UserValue>(
    () => ({ user: GUEST_USER, students: [], classLoaded: true, refreshClass: noop, setAccount: () => {}, signOut: noop, markSignedOut: () => {} }),
    [],
  );
  return (
    <SettingsProvider>
      <UserContext.Provider value={user}>
        <TeacherCardsContext.Provider value={NO_TEACHER_CARDS}>
          <GuestProgressProvider allowedModules={allowedModules}>
            <FlashcardDialogProvider teacherSignedIn={undefined} signIn={null} onSignedOut={() => {}}>
              {children}
            </FlashcardDialogProvider>
          </GuestProgressProvider>
        </TeacherCardsContext.Provider>
      </UserContext.Provider>
    </SettingsProvider>
  );
};
