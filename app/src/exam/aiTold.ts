/** Exams whose learner has read beside the text field that the AI will mark it. Only their texts are sent without asking. 'matura.': goes when the learner signs out. */
const keyOf = (attempt: string) => `matura.ai-told_${attempt}`;

export const setTold = (attempt: string): void => {
  try {
    localStorage.setItem(keyOf(attempt), '1');
  } catch {
    /* No storage: the result page asks with a button. */
  }
};

export const wasTold = (attempt: string): boolean => {
  try {
    return localStorage.getItem(keyOf(attempt)) === '1';
  } catch {
    return false;
  }
};
