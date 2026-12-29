import { buttonClass } from '../ui';

/** A link that looks like a button, in a card of the Egzamin page. */
export const cardLink = (variant: 'primary' | 'secondary' | 'ghost') => buttonClass(variant, 'sm') + ' min-h-11 !px-4 !text-base';
