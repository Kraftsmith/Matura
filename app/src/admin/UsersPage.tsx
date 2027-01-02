import React from 'react';
import { fetchAdminUsers } from './api';
import { peopleText } from './chart';
import { DayChart } from './DayChart';
import { AdminState } from './AdminState';
import { PeopleTable } from './PeopleTable';
import type { AdminUsers } from './types';
import { useAdminData } from './useAdminData';

export const UsersPage: React.FC = () => {
  const { data, failed, retry } = useAdminData(fetchAdminUsers);
  return (
    <>
      {data ? <Charts data={data} /> : <AdminState failed={failed} onRetry={retry} />}
      <PeopleTable />
    </>
  );
};

const Charts: React.FC<{ data: AdminUsers }> = ({ data }) => {
  return (
    <>
      <DayChart title="New sign-ups" total={`${data.signUps.reduce((sum, d) => sum + d.n, 0)} in the last 30 days`} days={data.signUps} />
      <DayChart
        title="Active users"
        total={peopleText(data.activePeople)}
        note="An active person opened the site while signed in or did an exercise. Each person counts once a day."
        days={data.active}
      />
    </>
  );
};
