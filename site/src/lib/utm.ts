const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
/** Read by the app too (app/src/trial/attempt.ts): the site and the app share one origin. */
const KEY = 'site.utm';

/** UTM parameters of the visit, kept until the tab is closed, so that a form or the trial matura on another page still knows them. */
export const utmOfVisit = (): Record<string, string> | undefined => {
  try {
    const fromUrl = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    for (const k of UTM_KEYS) {
      const v = fromUrl.get(k);
      if (v) found[k] = v.slice(0, 80);
    }
    if (Object.keys(found).length > 0) {
      window.sessionStorage.setItem(KEY, JSON.stringify(found));
      return found;
    }
    const stored = window.sessionStorage.getItem(KEY);
    return stored ? (JSON.parse(stored) as Record<string, string>) : undefined;
  } catch {
    return undefined;
  }
};
