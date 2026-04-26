import React from 'react';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const AdminDashboard: React.FC = () => {
  const { state } = useMockPlatform();
  const activeBookings = state.bookings.filter((booking) =>
    ['requested', 'provider_assigned', 'in_progress'].includes(booking.status),
  ).length;
  const disputeCount = state.bookings.filter((booking) => booking.status === 'disputed').length;
  const failedPayments = state.payments.filter((payment) => payment.status === 'pending').length;

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h1 className="text-3xl font-bold text-primary">Admin Dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">Monitor operational health and intervene quickly.</p>
      </section>

      <div className="grid gap-4 md:grid-cols-4">
        <SectionCard title="Active Bookings">
          <p className="text-2xl font-bold text-primary">{activeBookings}</p>
        </SectionCard>
        <SectionCard title="Failed Payments">
          <p className="text-2xl font-bold text-danger">{failedPayments}</p>
        </SectionCard>
        <SectionCard title="Disputes">
          <p className="text-2xl font-bold text-warning">{disputeCount}</p>
        </SectionCard>
        <SectionCard title="Verified Providers">
          <p className="text-2xl font-bold text-success">32</p>
        </SectionCard>
      </div>
    </div>
  );
};
