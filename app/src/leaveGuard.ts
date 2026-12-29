import { useEffect } from 'react';

// One page at a time may hold work that exists nowhere else. The router asks here before it leaves the page.
let question: string | undefined;

/** False when the person chose to stay. */
export const mayLeave = (): boolean => {
  if (question !== undefined && !window.confirm(question)) return false;
  // A click on a link is followed by a change of the address: the same leaving is not asked about twice.
  question = undefined;
  return true;
};

/** While `text` is set, leaving the page asks it first; closing the tab brings up the browser's own question. */
export const useLeaveGuard = (text: string | undefined) => {
  useEffect(() => {
    if (text === undefined) return;
    question = text;
    const ask = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', ask);
    return () => {
      question = undefined;
      window.removeEventListener('beforeunload', ask);
    };
  }, [text]);
};
