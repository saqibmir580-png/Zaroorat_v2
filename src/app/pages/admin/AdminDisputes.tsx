import React from 'react';
import { canAdminResolveDispute } from '../../../constants/bookingFlow';
import { ADMIN_DISPUTE_SCHEMA } from '../../../constants/formSchemas';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const AdminDisputes: React.FC = () => {
  const { state, adminResolveDispute } = useMockPlatform();
  const disputes = state.bookings.filter((booking) => canAdminResolveDispute(booking.status));

  const handleSubmit = (values: FormValues) => {
    adminResolveDispute(values);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <SectionCard title="Open Disputes">
        <div className="space-y-3">
          {disputes.length ? (
            disputes.map((booking) => (
              <article key={booking.id} className="rounded-xl border border-border bg-bg p-4 text-sm">
                <h3 className="font-semibold text-primary">
                  {booking.id} | {booking.serviceName}
                </h3>
                <p className="mt-1 text-muted-foreground">{booking.reviewText || 'Issue flagged by customer for admin review.'}</p>
              </article>
            ))
          ) : (
            <p className="rounded-xl border border-border bg-bg p-4 text-sm text-muted-foreground">No open disputes right now.</p>
          )}
        </div>
      </SectionCard>
      <SectionCard title="Resolve Dispute">
        {disputes.length ? (
          <SchemaForm fields={ADMIN_DISPUTE_SCHEMA} submitLabel="Submit Resolution" onSubmit={handleSubmit} />
        ) : (
          <p className="text-sm text-muted-foreground">No active disputes to resolve.</p>
        )}
      </SectionCard>
    </div>
  );
};
