import { useEffect } from 'react';
import { useSchedule } from '../../useSchedule';
import { useUser } from '../../useUser';

const POLL_MS = 60_000;

/** The learners' saved work and the homework, fetched on opening a page of the teacher, on coming back to the tab and now and then. */
export const useFreshClass = (): void => {
  const { refreshClass } = useUser();
  const { refresh } = useSchedule();
  useEffect(() => {
    const both = () => {
      if (document.visibilityState !== 'visible') return;
      void refreshClass();
      void refresh();
    };
    both();
    document.addEventListener('visibilitychange', both);
    const id = window.setInterval(both, POLL_MS);
    return () => {
      document.removeEventListener('visibilitychange', both);
      window.clearInterval(id);
    };
  }, [refreshClass, refresh]);
};
