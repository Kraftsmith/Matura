/** The dialogs on the page by their title ids, the one on top last. */
export const openDialogs: string[] = [];

/**
 * Whether Escape is meant for a panel that is not a Dialog itself: not while a dialog is open over it, nor for the press that has just closed one.
 * Both are needed: the listeners run in the order they were added, and a closed dialog is off the list before the next one runs.
 */
export const escapeIsFree = (e: KeyboardEvent) => e.key === 'Escape' && !e.defaultPrevented && openDialogs.length === 0;
