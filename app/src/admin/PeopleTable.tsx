import React, { useMemo } from 'react';
import { AdminState } from './AdminState';
import { AdminTable, type Column } from './AdminTable';
import { fetchAdminPeople } from './api';
import { dayText, momentText, rowsOf, textOfPerson, type PersonRow, type SortKey } from './people';
import { useAdminData } from './useAdminData';

const ROLES = { student: 'Student', teacher: 'Teacher' };
const COLUMNS: Column<PersonRow, SortKey>[] = [
  {
    key: 'name',
    title: 'User',
    width: 'w-[30%]',
    words: true,
    show: (r) => (
      <>
        <span className="block font-semibold wrap-anywhere">{r.name}</span>
        <span className="block text-sm leading-5 wrap-anywhere text-ink-2">{r.email}</span>
      </>
    ),
  },
  { key: 'role', title: 'Role', width: 'w-[11%]', words: true, show: (r) => ROLES[r.role] },
  { key: 'signedUp', title: 'Signed up', width: 'w-[14%]', show: (r) => dayText(r.signedUp) },
  { key: 'lastActive', title: 'Last active', width: 'w-[19%]', show: (r) => momentText(r.lastActive) },
  { key: 'exams', title: 'Exams', width: 'w-[11%]', right: true, show: (r) => r.exams },
  { key: 'exercises', title: 'Exercises', width: 'w-[15%]', right: true, show: (r) => r.exercises },
];

/** Everybody with an account. */
export const PeopleTable: React.FC = () => {
  const { data, failed, retry } = useAdminData(fetchAdminPeople);
  const rows = useMemo(() => rowsOf(data ?? []), [data]);
  if (!data) return <AdminState failed={failed} onRetry={retry} />;
  return (
    <AdminTable
      label="Users"
      searchLabel="Name or e-mail"
      empty="No such user."
      columns={COLUMNS}
      rows={rows}
      newest="signedUp"
      textOf={textOfPerson}
      card={(r) => (
        <>
          <p className="font-semibold wrap-anywhere">{r.name}</p>
          <p className="text-sm leading-5 wrap-anywhere text-ink-2">{r.email}</p>
          <p className="mt-2 text-sm leading-5">
            {ROLES[r.role]} · signed up {dayText(r.signedUp)}
            <br />
            Last active: {momentText(r.lastActive)}
            <br />
            Exams: {r.exams} · exercises: {r.exercises}
          </p>
        </>
      )}
    />
  );
};
