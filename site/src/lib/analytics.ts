/**
 * Google Analytics through Google Tag Manager, only after the visitor agrees (Spec - Landing §11).
 * Until then nothing is requested from Google. The choice is kept in localStorage on this host.
 */
import { GTM_ID } from '../../site.config';

type Choice = 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const KEY = 'site.consent.analytics';
/** After a year the question is asked again. */
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
/** Their addresses carry a personal token of the waiting list; it must not reach Google. */
const PRIVATE_PAGES = /^\/(potwierdz|wypisz)(\.html)?\/?$/;

let loaded = false;

const readChoice = (): Choice | undefined => {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY) ?? 'null') as { choice?: unknown; at?: unknown } | null;
    if (!saved || typeof saved.at !== 'number' || Date.now() - saved.at > MAX_AGE_MS) return undefined;
    return saved.choice === 'granted' || saved.choice === 'denied' ? saved.choice : undefined;
  } catch {
    return undefined;
  }
};

const saveChoice = (choice: Choice) => {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {
    /* Storage is blocked: the choice holds for this page only. */
  }
};

/** Google's tag reads the `arguments` object itself, so an array from rest parameters would be ignored. */
const gtag: (...args: unknown[]) => void = function () {
  window.dataLayer = window.dataLayer ?? [];
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
};

/** Previews and local builds must not count as visits. */
const isLiveSite = () => /^(www\.)?maturaenglish\.pl$/.test(window.location.hostname);

const load = () => {
  if (loaded || !isLiveSite() || PRIVATE_PAGES.test(window.location.pathname)) return;
  loaded = true;
  // Only statistics: nothing for advertising, whatever is switched on in the container.
  gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  gtag('js', new Date());
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.append(script);
};

/** Sends an event of Spec - Landing §11; does nothing without consent. */
export const track = (name: string, params: Record<string, string> = {}) => {
  if (loaded) gtag('event', name, params);
};

const removeCookies = () => {
  const host = window.location.hostname;
  for (const part of document.cookie.split(';')) {
    const name = part.split('=')[0]?.trim() ?? '';
    if (!/^_ga(_|$)/.test(name)) continue;
    for (const domain of ['', `; domain=${host}`, `; domain=.${host.replace(/^www\./, '')}`]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
};

export const startAnalytics = () => {
  const banner = document.querySelector<HTMLElement>('[data-consent]');
  const choice = readChoice();
  if (choice === 'granted') load();
  if (banner && !choice) banner.hidden = false;

  document.addEventListener('click', (e) => {
    const target = e.target instanceof Element ? e.target : null;

    const answer = target?.closest<HTMLElement>('[data-consent-choice]')?.dataset.consentChoice;
    if (answer === 'granted' || answer === 'denied') {
      saveChoice(answer);
      if (banner) banner.hidden = true;
      if (answer === 'granted') load();
      else {
        removeCookies();
        // A running tag cannot be unloaded; the page starts again without it.
        if (loaded) window.location.reload();
      }
      return;
    }

    if (target?.closest('[data-consent-open]') && banner) {
      banner.hidden = false;
      banner.querySelector<HTMLElement>('button')?.focus();
      return;
    }

    const el = target?.closest<HTMLElement>('[data-event]');
    if (!el?.dataset.event) return;
    const { event, block, plan, section } = el.dataset;
    track(event, { ...(block && { block }), ...(plan && { plan }), ...(section && { section }) });
  });
};
