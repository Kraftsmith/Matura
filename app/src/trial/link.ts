export const LINK_KEY = 'matura.trialLink';

/**
 * The token of the mail's link opens somebody's result, so it does not stay in the address: not in the history of a
 * school computer, nor in a copied link. This tab remembers it, for a reload.
 */
export const takeLink = (given?: string): string | undefined => {
  try {
    if (!given) return window.sessionStorage.getItem(LINK_KEY) ?? undefined;
    window.sessionStorage.setItem(LINK_KEY, given);
    window.history.replaceState(window.history.state, '', '#probna-matura/wynik');
  } catch {
    /* no storage: the link works from the address, which keeps it */
  }
  return given;
};
