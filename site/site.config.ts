/**
 * Everything about the site that is a decision, not content: the name, the addresses, the open topics;
 * the exam facts are re-exported from the app. Content itself comes from ../app/src/data (Spec - Landing §3.1).
 */

import { checkoutOpen, freeAccountModules } from '@app/data/access';

/** Product name. Placeholder until the owner decides (Spec - Landing §18, question 1). */
export const SITE_NAME = 'Matura Angielski';

/** Public origin of the site; the app is served under /app/ on the same host. */
export const SITE_URL = import.meta.env.SITE_URL ?? 'https://maturaenglish.pl';
export const APP_PATH = '/app/';

/** Topics open in full on the site, without an account. Adding an id here publishes all of its pages. */
export const openModules: readonly string[] = ['czlowiek'];
export const isOpenModule = (id: string) => openModules.includes(id);

/**
 * The exam: dates, numbers and rules with their sources live in app/src/data/exam.ts, shared with the app
 * (Spec - Egzamin i luki w kursie §14). Pages keep importing them from here.
 */
export { matura, examFacts, passRule, type ExamFact, type ExamFactId } from '@app/data/exam';

/**
 * The free topic, the plans and their prices live in app/src/data/access.ts, shared with the app
 * (Spec - Subskrypcje i cennik §8): the site never types a price. Here only what the pages need by name.
 */
export const pricing = {
  /** Topics a free account opens in full; the same list the app's lock uses. */
  freeAccountModules,
  /** False until the checkout exists: the buy buttons lead to the waiting list instead. */
  checkoutOpen,
};

/** Social accounts, Polish ones first; empty strings hide the link. */
export const social = {
  tiktok: '',
  instagram: '',
  youtube: '',
};

/** Google Tag Manager container; Google Analytics (G-4QT4M1586Z) is set up inside it. Loaded only after consent, see src/lib/analytics.ts. */
export const GTM_ID = 'GTM-NWG3C8BX';

export const CONTACT_EMAIL = 'kontakt@example.com';
