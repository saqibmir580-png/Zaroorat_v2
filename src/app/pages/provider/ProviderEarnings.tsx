import React from 'react';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const ProviderEarnings: React.FC = () => {
  const [period, setPeriod] = React.useState('this_week');
  const [payoutMode, setPayoutMode] = React.useState('bank');
  const { state } = useMockPlatform();
  const completed = state.bookings.filter((booking) => booking.status === 'completed');
  const gross = completed.reduce((sum, booking) => sum + booking.amount, 0);
  const platformFee = Math.round(gross * (state.settings.platformFee / 100));
  const net = gross - platformFee;

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h1 className="text-3xl font-bold text-primary">Earnings</h1>
        <p className="mt-2 text-sm text-muted-foreground">Track completed payouts and upcoming settlements.</p>
      </section>

      <SectionCard title="Filters">
        <div className="grid gap-3 md:grid-cols-2">
          <select value={period} onChange={(e) => setPeriod(e.target.value)} className="rounded-lg border border-border bg-bg px-3 py-2 text-sm">
            <option value="today">Today</option>
            <option value="this_week">This Week</option>
            <option value="this_month">This Month</option>
          </select>
          <select value={payoutMode} onChange={(e) => setPayoutMode(e.target.value)} className="rounded-lg border border-border bg-bg px-3 py-2 text-sm">
            <option value="bank">Bank Transfer</option>
            <option value="upi">UPI</option>
          </select>
        </div>
      </SectionCard>

      <SectionCard title="Earnings Summary">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-bg p-4 text-sm">
            <p className="text-muted-foreground">Gross</p>
            <p className="text-xl font-bold text-primary">Rs. {gross}</p>
          </div>
          <div className="rounded-xl border border-border bg-bg p-4 text-sm">
            <p className="text-muted-foreground">Platform Fee</p>
            <p className="text-xl font-bold text-primary">Rs. {platformFee}</p>
          </div>
          <div className="rounded-xl border border-border bg-bg p-4 text-sm">
            <p className="text-muted-foreground">Net Payout</p>
            <p className="text-xl font-bold text-success">Rs. {net}</p>
          </div>
        </div>
      </SectionCard>
    </div>
  );
};
