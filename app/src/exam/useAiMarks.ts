import { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError } from '../accountApi';
import { wasTold } from './aiTold';
import { askAi, fetchAi } from './api';
import type { ExamReview } from './types';

const ASK_EVERY_MS = 3000;

/** Sends the text of the reader's own exam for marking when the result is opened for the first time, and waits for the marks. Whoever has not been told that the AI reads it is asked first. */
export const useAiMarks = (review: ExamReview, set: (patch: Partial<ExamReview>) => void, signedOut: (e: unknown) => void) => {
  const { id } = review.attempt;
  const [asking, setAsking] = useState(false);
  const [tooMany, setTooMany] = useState(false);
  const latest = useRef({ set, signedOut });
  useEffect(() => {
    latest.current = { set, signedOut };
  });

  const ask = useCallback(async () => {
    setAsking(true);
    try {
      latest.current.set(await askAi(id));
    } catch (e) {
      latest.current.signedOut(e);
      setTooMany(e instanceof ApiError && e.status === 429);
      // Closed: the free check went to another exam meanwhile. Everything else may work the next time.
      latest.current.set(e instanceof ApiError && e.status === 403 ? { aiOpen: false } : { ai: { id: '', state: 'failed' } });
    }
    setAsking(false);
  }, [id]);

  // A text the learner has marked already is sent only when they ask.
  const first = review.aiOpen && !review.ai && !review.check && wasTold(id);
  const begun = useRef(false);
  useEffect(() => {
    if (!first || begun.current) return;
    begun.current = true;
    // oxlint-disable-next-line react/set-state-in-effect
    void ask();
  }, [first, ask]);

  const working = review.ai?.state === 'working';
  useEffect(() => {
    if (!working) return;
    let timer = 0;
    let gone = false;
    const look = async () => {
      try {
        const now = await fetchAi(id);
        if (!gone) latest.current.set(now);
      } catch (e) {
        latest.current.signedOut(e);
      }
      // No connection for a moment: the marks are made on the server all the same.
      if (!gone) timer = window.setTimeout(look, ASK_EVERY_MS);
    };
    timer = window.setTimeout(look, ASK_EVERY_MS);
    return () => {
      gone = true;
      window.clearTimeout(timer);
    };
  }, [working, id]);

  return { working: working || asking || first, tooMany, ask };
};
