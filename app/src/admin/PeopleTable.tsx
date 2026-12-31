import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Button, Card } from '../components/ui';
import { AdminState } from './AdminState';
import { fetchAdminPeople } from './api';
import { NEWEST_FIRST, dayText, momentText, nextSort, rowsOf, searchRows, sortRows, type SortKey } from './people';
import { useAdminData } from './useAdminData';

const FIRST = 10;
const MORE = 50;

const COLUMNS: { key: SortKey; title: string; width: string; right?: boolean }[] = [
  { key: 'name', title: 'User', width: 'w-[30%]' },
  { key: 'role', title: 'Role', width: 'w-[11%]' },
  { key: 'signedUp', title: 'Signed up', width: 'w-[14%]' },
  { key: 'lastActive', title: 'Last active', width: 'w-[19%]' },
  { key: 'exams', title: 'Exams', width: 'w-[11%]', right: true },
  { key: 'exercises', title: 'Exercises', width: 'w-[15%]', right: true },
];
const ROLES = { student: 'Student', teacher: 'Teacher' };
const cell = 'px-3 py-3 first:pl-6 last:pr-6';

/** Everybody with an account: a table, on a phone a list of cards with the same data. */
export const PeopleTable: React.FC = () => {
  const { data, failed, retry } = useAdminData(fetchAdminPeople);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState(NEWEST_FIRST);
  const [shown, setShown] = useState(FIRST);
  const all = useMemo(() => rowsOf(data ?? []), [data]);
  const found = useMemo(() => sortRows(searchRows(all, query), sort), [all, query, sort]);
  if (!data) return <AdminState failed={failed} onRetry={retry} />;

  const search = (text: string) => {
    setQuery(text);
    setShown(FIRST);
  };
  const rows = found.slice(0, shown);
  return (
    <>
      <div className="relative lg:w-[420px]">
        <Search aria-hidden className="pointer-events-none absolute top-3.5 left-3.5 h-5 w-5 text-ink-2" />
        <input
          type="search"
          aria-label="Name or e-mail"
          placeholder="Name or e-mail"
          value={query}
          onChange={(e) => search(e.target.value)}
          className="min-h-12 w-full rounded-lg border border-ink-2 bg-surface py-[11px] pr-3.5 pl-11 text-base leading-6 placeholder:text-ink-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
      </div>
      <p role="status" className="sr-only">
        {query && `${found.length} found`}
      </p>

      {rows.length === 0 ? (
        <Card className="grid justify-items-start gap-4">
          <p>No such user.</p>
          <Button variant="secondary" onClick={() => search('')}>
            Show all
          </Button>
        </Card>
      ) : (
        <>
          <div className="card hidden overflow-hidden lg:block">
            <table aria-label="Users" className="w-full table-fixed">
              <thead className="bg-hero">
                <tr className="border-b border-line">
                  {COLUMNS.map((c) => {
                    const on = sort.key === c.key;
                    return (
                      <th key={c.key} scope="col" aria-sort={on ? (sort.up ? 'ascending' : 'descending') : undefined} className={`${cell} ${c.width} ${c.right ? 'text-right' : 'text-left'}`}>
                        <button
                          type="button"
                          onClick={() => setSort(nextSort(sort, c.key))}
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
                    <td className={cell}>
                      <span className="block font-semibold wrap-anywhere">{r.name}</span>
                      <span className="block text-sm leading-5 wrap-anywhere text-ink-2">{r.email}</span>
                    </td>
                    <td className={cell}>{ROLES[r.role]}</td>
                    <td className={cell}>{dayText(r.signedUp)}</td>
                    <td className={cell}>{momentText(r.lastActive)}</td>
                    <td className={`${cell} text-right`}>{r.exams}</td>
                    <td className={`${cell} text-right`}>{r.exercises}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul aria-label="Users" className="card lg:hidden">
            {rows.map((r) => (
              <li key={r.id} className="border-b border-line-soft px-4 py-3 last:border-b-0">
                <p className="font-semibold wrap-anywhere">{r.name}</p>
                <p className="text-sm leading-5 wrap-anywhere text-ink-2">{r.email}</p>
                <p className="mt-2 text-sm leading-5">
                  {ROLES[r.role]} · signed up {dayText(r.signedUp)}
                  <br />
                  Last active: {momentText(r.lastActive)}
                  <br />
                  Exams: {r.exams} · exercises: {r.exercises}
                </p>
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
