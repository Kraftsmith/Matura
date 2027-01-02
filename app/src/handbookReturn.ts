/** The history entry of a rule's page is marked when an exercise is opened from it: Back then shows the list again, not the top of long notes. */
const MARK = 'handbookExercises';

type State = Record<string, unknown> | null;

export const markExercises = (): void => window.history.replaceState({ ...(window.history.state as State), [MARK]: true }, '');

/** Whether the page was left through its exercises. Asked once: later returns and a reload open it at the top as usual. */
export const takeExercisesMark = (): boolean => {
  const { [MARK]: marked, ...rest } = (window.history.state as State) ?? {};
  if (marked) window.history.replaceState(rest, '');
  return !!marked;
};
