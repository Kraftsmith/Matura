import React from 'react';
import { AdminState } from './AdminState';
import { fetchAdminPayments } from './api';
import { peopleText } from './chart';
import { DayChart } from './DayChart';
import { useAdminData } from './useAdminData';

export const PaymentsPage: React.FC = () => {
  const { data, failed, retry } = useAdminData(fetchAdminPayments);
  if (!data) return <AdminState failed={failed} onRetry={retry} />;
  return (
    <DayChart
      title="Hit paywall"
      total={peopleText(data.paywall.reduce((sum, d) => sum + d.n, 0))}
      note="Each person counts once, on the day they first hit a locked module, rule or exam."
      days={data.paywall}
    />
  );
};
