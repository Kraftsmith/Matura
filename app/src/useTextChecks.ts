import { useCallback, useEffect, useState } from 'react';
import { ApiError } from './accountApi';
import { checkText, fetchChecks } from './exam/api';
import type { TextChecks } from './exam/types';
import { useUser } from './useUser';

const ASK_EVERY_MS = 3000;

/** The AI's marks for one writing task of a module. `student`: a learner of the teacher's class, to read only. `off`: nobody to ask for. */
export const useTextChecks = (task: string, { student, off = false }: { student?: string; off?: boolean } = {}) => {
  const { markSignedOut } = useUser();
  const [data, setData] = useState<TextChecks>();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState<'failed' | 'tooMany'>();
  const failure = useCallback((e: unknown) => {
    if (e instanceof ApiError && e.status === 401) markSignedOut();
  }, [markSignedOut]);

  useEffect(() => {
    if (off) return;
    let gone = false;
    // Without an answer the page is as it was before the AI.
    fetchChecks(task, student).then((d) => !gone && setData(d), failure);
    return () => {
      gone = true;
    };
  }, [task, student, off, failure]);

  const working = data?.checks[0]?.state === 'working';
  // Another text being marked holds the place of this one: wait for it too.
  const waiting = working || data?.left === 'busy';
  useEffect(() => {
    if (!waiting) return;
    let gone = false;
    let timer = 0;
    const look = async () => {
      try {
        const next = await fetchChecks(task, student);
        if (!gone) setData(next);
      } catch (e) {
        failure(e);
      }
      if (!gone) timer = window.setTimeout(look, ASK_EVERY_MS);
    };
    timer = window.setTimeout(look, ASK_EVERY_MS);
    return () => {
      gone = true;
      window.clearTimeout(timer);
    };
  }, [waiting, task, student, failure]);

  const check = async (text: string) => {
    setBusy(true);
    setFailed(undefined);
    try {
      setData(await checkText(task, text));
    } catch (e) {
      failure(e);
      setFailed(e instanceof ApiError && e.status === 429 ? 'tooMany' : 'failed');
    }
    setBusy(false);
  };
  return { data, busy, working: working || busy, failed, check };
};
