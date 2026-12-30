import type { I18nKey } from '../i18n';
import type { TrialResult } from './types';

/** The one line under the percent (table in Spec/stories/probna-matura/02). */
export const lineKey = ({ points, max, band, weakest, parts }: TrialResult): I18nKey => {
  if (points === max) return 'trial.line.all';
  if (band === 'low') return 'trial.line.low';
  if (weakest) return `trial.line.${band}.${weakest}`;
  if (band === 'close') return 'trial.line.close.even';
  return parts.every((p) => p.max - p.points === parts[0].max - parts[0].points) ? 'trial.line.likely.even' : 'trial.line.likely.tie';
};

/** The offer speaks about the part where most was lost; a low result needs the basics first. */
export const offerKeys = ({ band, weakest }: TrialResult): { title: I18nKey; help?: I18nKey } => ({
  title: band === 'low' ? 'trial.offer.low' : band === 'likely' && weakest ? `trial.offer.${weakest}` : 'trial.offer.close',
  help: weakest ? `trial.offer.help.${weakest}` : undefined,
});

/** "7, 9 i 11": numbers of questions in a sentence. */
export const numberList = (list: number[], and: string): string => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ${and} ${list.at(-1)}` : list.join(''));

export const verdictKey = (band: TrialResult['band']): I18nKey => `trial.verdict.${band}`;

/** What is wrong with an address before it is sent. The server has the last word. */
export const emailProblem = (email: string): I18nKey | undefined => {
  const v = email.trim();
  if (!v) return 'trial.email.empty';
  if (!v.includes('@')) return 'trial.email.noAt';
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? undefined : 'trial.email.bad';
};

/** The start, also when this browser remembers a result: that one stays until the new exam begins. */
export const NEW_TRIAL = '#probna-matura/od-nowa';
export const isNewTrial = (hash: string) => /^#\/?probna-matura\/od-nowa\/?$/.test(hash);

const OWN = /^#\/?probna-matura\/moj-wynik\/([0-9a-f-]{36})\/?$/i;
/** The page of one result of the signed-in learner. */
export const ownResult = (hash: string): string | undefined => OWN.exec(hash)?.[1];
export const ownResultLink = (id: string) => `#probna-matura/moj-wynik/${id}`;

const LINK = /^#\/?probna-matura\/wynik(?:\/([^/?]*))?\/?$/;
/** The page a link of the mail opens; `token` until it has been taken out of the address. */
export const resultLink = (hash: string): { token?: string } | undefined => {
  const m = LINK.exec(hash);
  return m ? { token: m[1] || undefined } : undefined;
};
