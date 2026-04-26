import React from 'react';
import { ADMIN_BOOKING_FILTER_SCHEMA } from '../../../constants/formSchemas';
import { SCREEN_MESSAGES } from '../../../constants/messages';
import { FormValues } from '../../../types/forms';
import { ScreenDataBoundary } from '../../components/mvp/ScreenDataBoundary';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { StatusBadge } from '../../components/mvp/StatusBadge';
import { useScreenDataState } from '../../hooks/useScreenDataState';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const AdminBookings: React.FC = () => {
  const { isLoading, errorMessage, retry } = useScreenDataState({ screenKey: 'admin-bookings' });
  const { state } = useMockPlatform();
  const [filter, setFilter] = React.useState({
    status: 'all',
    category: '',
  });

  const handleFilterSubmit = (values: FormValues) => {
    setFilter({
      status: String(values.status || 'all'),
      category: String(values.category || ''),
    });
  };

  const filteredBookings = state.bookings.filter((booking) => {
    const statusMatch = filter.status === 'all' || booking.status === filter.status;
    const categoryMatch = !filter.category || booking.category === filter.category;
    return statusMatch && categoryMatch;
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[1.8fr_1fr]">
      <SectionCard title="Bookings Operations">
        <ScreenDataBoundary
          isLoading={isLoading}
          errorMessage={errorMessage}
          onRetry={retry}
          isEmpty={!filteredBookings.length}
          emptyTitle={SCREEN_MESSAGES.adminBookings.emptyTitle}
          emptyDescription={SCREEN_MESSAGES.adminBookings.emptyDescription}
        >
          <div className="space-y-3">
            {filteredBookings.map((booking) => (
              <article key={booking.id} className="rounded-xl border border-border bg-bg p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-primary">
                      {booking.id} - {booking.serviceName}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {booking.customerName} | {booking.date}
                    </p>
                  </div>
                  <StatusBadge status={booking.status} />
                </div>
              </article>
            ))}
          </div>
        </ScreenDataBoundary>
      </SectionCard>

      <SectionCard title="Filter / Override">
        <SchemaForm fields={ADMIN_BOOKING_FILTER_SCHEMA} submitLabel="Apply Filters" onSubmit={handleFilterSubmit} />
      </SectionCard>
    </div>
  );
};
