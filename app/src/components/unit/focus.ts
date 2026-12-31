/** Marks "Spróbuj ponownie" of an exercise. */
export const RETRY = { 'data-retry': '' };

/** The first question still to answer: its options' tab stop or its field, not a switch of the player. */
const FIRST_ANSWER = '[data-exercise] [role="radio"][tabindex="0"], [data-exercise] input:not([readonly], [type="checkbox"]), [data-exercise] select:not([aria-disabled])';

/** After the next paint, so that what the press puts on the page is there already. */
const focusIn = (root: Element | null | undefined, selector: string) =>
  requestAnimationFrame(() => root?.querySelector<HTMLElement>(selector)?.focus());

/** Starting again takes the pressed button away: the focus goes to the first question of `root` instead of being lost. */
export const focusFirstAnswer = (root: Element | null | undefined) => focusIn(root, FIRST_ANSWER);

/** "Pokaż odpowiedzi" goes away when pressed: the focus goes to "Spróbuj ponownie" of the same exercise. */
export const focusRetry = (pressed: Element) => focusIn(pressed.closest('[data-exercise]'), '[data-retry]');
