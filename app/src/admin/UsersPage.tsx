import React from 'react';
import { fetchAdminUsers } from './api';
import { DayChart } from './DayChart';
import { AdminState } from './AdminState';
import { useAdminData } from './useAdminData';

export const UsersPage: React.FC = () => {
  const { data, failed, retry } = useAdminData(fetchAdminUsers);
  if (!data) return <AdminState failed={failed} onRetry={retry} />;
  return <DayChart title="New sign-ups" total={`${data.signUps.reduce((sum, d) => sum + d.n, 0)} in the last 30 days`} days={data.signUps} />;
};
