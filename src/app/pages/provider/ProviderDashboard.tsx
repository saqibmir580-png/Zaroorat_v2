import React from 'react';
import { Link } from 'react-router';
import { SCREEN_MESSAGES } from '../../../constants/messages';
import { ScreenDataBoundary } from '../../components/mvp/ScreenDataBoundary';
import { SectionCard } from '../../components/mvp/SectionCard';
import { StatusBadge } from '../../components/mvp/StatusBadge';
import { useScreenDataState } from '../../hooks/useScreenDataState';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const ProviderDashboard: React.FC = () => {
  const { isLoading, errorMessage, retry } = useScreenDataState({ screenKey: 'provider-dashboard' });
  const { state } = useMockPlatform();
  const assignedJobs = state.bookings.filter((booking) =>
    ['requested', 'matched', 'provider_assigned', 'en_route', 'arrived', 'in_progress', 'awaiting_payment'].includes(booking.status),
  );
  const completedCount = state.bookings.filter((booking) => booking.status === 'completed').length;
  const disputedCount = state.bookings.filter((booking) => booking.status === 'disputed').length;

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h1 className="text-3xl font-bold text-primary">Provider Dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">Manage live jobs, schedule, and daily performance.</p>
      </section>

      <div className="grid gap-4 md:grid-cols-4">
        <SectionCard title="Today's Jobs">
          <p className="text-2xl font-bold text-primary">{assignedJobs.length}</p>
        </SectionCard>
        <SectionCard title="Completion Rate">
          <p className="text-2xl font-bold text-primary">{state.bookings.length ? Math.round((completedCount / state.bookings.length) * 100) : 0}%</p>
        </SectionCard>
        <SectionCard title="Trust Score">
          <p className="text-2xl font-bold text-primary">{disputedCount > 0 ? '4.5' : '4.8'}</p>
        </SectionCard>
        <SectionCard title="Today's Earnings">
          <p className="text-2xl font-bold text-primary">
            Rs. {state.bookings.filter((booking) => booking.status === 'completed').reduce((sum, booking) => sum + booking.amount, 0)}
          </p>
        </SectionCard>
      </div>

      <SectionCard title="Assigned Jobs">
        <ScreenDataBoundary
          isLoading={isLoading}
          errorMessage={errorMessage}
          onRetry={retry}
          isEmpty={!assignedJobs.length}
          emptyTitle={SCREEN_MESSAGES.providerDashboard.emptyTitle}
          emptyDescription={SCREEN_MESSAGES.providerDashboard.emptyDescription}
        >
          <div className="space-y-3">
            {assignedJobs.map((job) => (
              <article key={job.id} className="rounded-xl border border-border bg-bg p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-primary">
                      {job.serviceName} ({job.id})
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {job.date} | {job.timeSlot}
                    </p>
                  </div>
                  <StatusBadge status={job.status} />
                </div>
                <div className="mt-3 flex gap-2">
                  <Link to={`/provider/jobs/${job.id}`} className="rounded-lg border border-border px-3 py-1.5 text-sm text-primary">
                    View Job
                  </Link>
                  <Link to={`/provider/active/${job.id}`} className="rounded-lg bg-primary px-3 py-1.5 text-sm text-surface">
                    Update Live Status
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </ScreenDataBoundary>
      </SectionCard>
    </div>
  );
};
