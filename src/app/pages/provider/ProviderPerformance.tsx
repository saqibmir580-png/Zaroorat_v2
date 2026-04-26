import React from 'react';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const ProviderPerformance: React.FC = () => {
  const [period, setPeriod] = React.useState('this_month');
  const { state } = useMockPlatform();

  const total = state.bookings.length || 1;
  const completed = state.bookings.filter((booking) => booking.status === 'completed').length;
  const onTime = state.bookings.filter((booking) =>
    ['provider_assigned', 'en_route', 'arrived', 'in_progress', 'awaiting_payment', 'completed'].includes(booking.status),
  ).length;
  const disputes = state.bookings.filter((booking) => booking.status === 'disputed').length;
  const rated = state.bookings.filter((booking) => typeof booking.rating === 'number');
  const avgRating = rated.length ? (rated.reduce((sum, booking) => sum + (booking.rating || 0), 0) / rated.length).toFixed(1) : '4.8';

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h1 className="text-3xl font-bold text-primary">Performance</h1>
        <p className="mt-2 text-sm text-muted-foreground">Monitor service quality and operational consistency.</p>
      </section>

      <SectionCard title="Period Filter">
        <select value={period} onChange={(event) => setPeriod(event.target.value)} className="rounded-lg border border-border bg-bg px-3 py-2 text-sm">
          <option value="this_week">This Week</option>
          <option value="this_month">This Month</option>
          <option value="last_month">Last Month</option>
        </select>
      </SectionCard>

      <div className="grid gap-4 md:grid-cols-4">
        <SectionCard title="Rating">
          <p className="text-2xl font-bold text-primary">{avgRating}</p>
        </SectionCard>
        <SectionCard title="Completion Rate">
          <p className="text-2xl font-bold text-primary">{Math.round((completed / total) * 100)}%</p>
        </SectionCard>
        <SectionCard title="On-time Rate">
          <p className="text-2xl font-bold text-primary">{Math.round((onTime / total) * 100)}%</p>
        </SectionCard>
        <SectionCard title="Disputes">
          <p className="text-2xl font-bold text-danger">{disputes}</p>
        </SectionCard>
      </div>
    </div>
  );
};
