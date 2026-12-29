import React from 'react';
import { allModules } from './data/modulesData';
import { GuestProgressProvider } from './guest/guestProgress';
import { isGuest } from './guest/guestUser';
import { NO_NOTIFICATIONS, NO_SCHEDULE, NO_TEACHER_CARDS } from './guest/guestValues';
import { NotificationsContext } from './notifications-context';
import { NotificationsProvider } from './notificationsProvider';
import { ProgressProvider } from './progress';
import { ScheduleContext } from './schedule-context';
import { ScheduleProvider } from './scheduleProvider';
import { TeacherCardsContext } from './teacher-cards-context';
import { TeacherCardsProvider } from './teacherCards';
import { useUser } from './useUser';

const ALL_MODULE_IDS = allModules.map((m) => m.id);

/** What the app needs around it: the server's data for an account, this browser's for a guest, who sends no requests. */
export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useUser();
  if (isGuest(user)) {
    return (
      <GuestProgressProvider allowedModules={ALL_MODULE_IDS} eager>
        <TeacherCardsContext.Provider value={NO_TEACHER_CARDS}>
          <ScheduleContext.Provider value={NO_SCHEDULE}>
            <NotificationsContext.Provider value={NO_NOTIFICATIONS}>{children}</NotificationsContext.Provider>
          </ScheduleContext.Provider>
        </TeacherCardsContext.Provider>
      </GuestProgressProvider>
    );
  }
  return (
    <ProgressProvider>
      <TeacherCardsProvider>
        <ScheduleProvider>
          <NotificationsProvider>{children}</NotificationsProvider>
        </ScheduleProvider>
      </TeacherCardsProvider>
    </ProgressProvider>
  );
};
