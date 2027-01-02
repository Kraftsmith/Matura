import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Button, Card } from '../components/ui';
import { nextSort, searchRows, sortRows, type Sort } from './table';

const FIRST = 10;
const MORE = 50;
const cell = 'px-3 py-3 first:pl-6 last:pr-6';

export interface Column<R, K extends string> {
  /** What it sorts by. */
  key: K;
  title: string;
  width: string;
  right?: boolean;
  /** A column of words: starts from A. */
  words?: boolean;
  show: (row: R) => React.ReactNode;
}

interface Props<R, K extends string> {
  /** What the list is of: its name for a screen reader. */
  label: string;
  searchLabel: string;
  /** In place of the table when nothing is found. */
  empty: string;
  columns: Column<R, K>[];
  rows: R[];
  /** The moment a row came: the first order, and the one among equal rows. */
  newest: K;
  textOf: (row: R) => string;
  /** The first keeps everything. */
  filters?: { title: string; keep: (row: R) => boolean }[];
  /** The same data on a phone. */
  card: (row: R) => React.ReactNode;
}

/** Search, filter, order and "Show more" over a table; on a phone a list of cards with the same data. */
export const AdminTable = <K extends string, R extends Record<K, unknown> & { id: string }>({ label, searchLabel, empty, columns, rows: all, newest, textOf, filters, card }: Props<R, K>) => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(0);
  const [sort, setSort] = useState<Sort<K>>({ key: newest, up: false });
  const [shown, setShown] = useState(FIRST);
  const keep = filters?.[filter].keep;
  const found = useMemo(() => sortRows(searchRows(keep ? all.filter(keep) : all, query, textOf), sort, newest), [all, keep, query, textOf, sort, newest]);

  const look = (text: string, which: number) => {
    setQuery(text);
    setFilter(which);
    setShown(FIRST);
  };
  const rows = found.slice(0, shown);
  return (
    <>
      <div className="grid gap-3 lg:flex lg:items-center lg:justify-between lg:gap-4">
        <div className="relative lg:w-[420px]">
          <Search aria-hidden className="pointer-events-none absolute top-3.5 left-3.5 h-5 w-5 text-ink-2" />
          <input
            type="search"
            aria-label={searchLabel}
            placeholder={searchLabel}
            value={query}
            onChange={(e) => look(e.target.value, filter)}
            className="min-h-12 w-full rounded-lg border border-ink-2 bg-surface py-[11px] pr-3.5 pl-11 text-base leading-6 placeholder:text-ink-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          />
        </div>
        {filters && (
          <div role="group" aria-label="Show" className="flex gap-1 rounded-xl bg-surface p-1">
            {filters.map((f, i) => (
              <button
                key={f.title}
                type="button"
                aria-pressed={i === filter}
                onClick={() => look(query, i)}
                className={`min-h-11 cursor-pointer rounded-lg px-3 py-2 text-[15px] leading-6 font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary max-lg:flex-1 lg:min-h-10 lg:px-4 ${
                  i === filter ? 'bg-primary text-white' : 'hover:bg-hero'
                }`}
              >
                {f.title}
              </button>
            ))}
          </div>
        )}
      </div>
      <p role="status" className="sr-only">
        {(query || filter > 0) && `${found.length} found`}
      </p>

      {rows.length === 0 ? (
        <Card className="grid justify-items-start gap-4">
          <p>{empty}</p>
          <Button variant="secondary" onClick={() => look('', 0)}>
            Show all
          </Button>
        </Card>
      ) : (
        <>
          <div className="card hidden overflow-hidden lg:block">
            <table aria-label={label} className="w-full table-fixed">
              <thead className="bg-hero">
                <tr className="border-b border-line">
                  {columns.map((c) => {
                    const on = sort.key === c.key;
                    return (
                      <th key={c.key} scope="col" aria-sort={on ? (sort.up ? 'ascending' : 'descending') : undefined} className={`${cell} ${c.width} ${c.right ? 'text-right' : 'text-left'}`}>
                        <button
                          type="button"
                          onClick={() => setSort(nextSort(sort, c.key, !!c.words))}
                          className={`relative inline-flex min-h-7 cursor-pointer items-center rounded-sm text-sm leading-5 font-semibold whitespace-nowrap hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${on ? 'text-ink' : 'text-ink-2'}`}
                        >
                          {c.title}
                          {on && (
                            <span aria-hidden className={c.right ? 'absolute right-full mr-1' : 'ml-1.5'}>
                              {sort.up ? '↑' : '↓'}
                            </span>
                          )}
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-b border-line-soft tabular-nums last:border-b-0 hover:bg-hero">
                    {columns.map((c) => (
                      <td key={c.key} className={`${cell} ${c.right ? 'text-right' : ''}`}>
                        {c.show(r)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul aria-label={label} className="card lg:hidden">
            {rows.map((r) => (
              <li key={r.id} className="border-b border-line-soft px-4 py-3 last:border-b-0">
                {card(r)}
              </li>
            ))}
          </ul>
        </>
      )}

      {found.length > shown && (
        <button
          type="button"
          onClick={() => setShown(shown + MORE)}
          className="min-h-12 cursor-pointer justify-self-center rounded-lg bg-surface px-5 py-[11px] font-semibold text-primary hover:bg-primary-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Show more
        </button>
      )}
    </>
  );
};
