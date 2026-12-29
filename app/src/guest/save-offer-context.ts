import { createContext, useContext } from 'react';
import type { WorkCount } from './guestWork';

/** What the offers of an account need to know. Undefined with an account, and on the public site, which has its own strip. */
export interface SaveOfferValue {
  work: WorkCount;
  /** The result under which the card stands: the exercise finished last. Undefined while there is nothing to offer. */
  under: string | undefined;
  /** The card on the dashboard on another day. */
  onReturn: boolean;
  finished: (id: string) => void;
  later: () => void;
}

export const SaveOfferContext = createContext<SaveOfferValue | undefined>(undefined);
export const useSaveOffer = () => useContext(SaveOfferContext);
