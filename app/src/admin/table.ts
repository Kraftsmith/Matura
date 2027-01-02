import { plain } from '../text';

/** The order and the search of every table of the panel (AdminTable.tsx). */
export interface Sort<K extends string> {
  key: K;
  up: boolean;
}

/** The same header turns the order round; a new one starts with what is looked for first: A to Z for words (`up`), the latest, the most. */
export const nextSort = <K extends string>(sort: Sort<K>, key: K, up: boolean): Sort<K> => (sort.key === key ? { key, up: !sort.up } : { key, up });

/** Words go by the Polish alphabet; ISO moments come out right the same way, and a missing one ("never") is the earliest. */
const compare = (x: unknown, y: unknown): number => (typeof x === 'number' && typeof y === 'number' ? x - y : String(x ?? '').localeCompare(String(y ?? ''), 'pl'));

/** Equal ones stay the newest first, by the moment in `newest`. */
export const sortRows = <R, K extends keyof R & string>(rows: R[], { key, up }: Sort<K>, newest: keyof R): R[] =>
  [...rows].sort((a, b) => (up ? compare(a[key], b[key]) : compare(b[key], a[key])) || compare(b[newest], a[newest]));

export const searchRows = <R>(rows: R[], query: string, textOf: (row: R) => string): R[] => {
  const q = plain(query);
  return q ? rows.filter((r) => plain(textOf(r)).includes(q)) : rows;
};
