import { useCallback, useEffect, useState } from 'react';
import { ApiError } from '../accountApi';
import { useUser } from '../useUser';

/** Loads the data of one page of the panel; `retry` asks again after a failure. */
export const useAdminData = <T>(load: () => Promise<T>): { data?: T; failed: boolean; retry: () => void } => {
  const { markSignedOut } = useUser();
  const [data, setData] = useState<T>();
  const [failed, setFailed] = useState(false);
  const [round, setRound] = useState(0);

  useEffect(() => {
    let current = true;
    load().then(
      (d) => {
        if (current) setData(d);
      },
      (e: unknown) => {
        if (!current) return;
        // The panel is open, so the server knew the administrator a moment ago: the session is over.
        if (e instanceof ApiError && e.status === 404) markSignedOut();
        else setFailed(true);
      },
    );
    return () => {
      current = false;
    };
  }, [load, round, markSignedOut]);

  const retry = useCallback(() => {
    setFailed(false);
    setRound((n) => n + 1);
  }, []);
  return { data, failed, retry };
};
