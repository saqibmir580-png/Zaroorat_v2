import React from 'react';
import { Link } from 'react-router';
import { BookingStatus } from '../../../constants/booking';
import { isUpcomingStatus } from '../../../constants/bookingFlow';
import { SCREEN_MESSAGES } from '../../../constants/messages';
import { ScreenDataBoundary } from '../../components/mvp/ScreenDataBoundary';
import { SectionCard } from '../../components/mvp/SectionCard';
import { StatusBadge } from '../../components/mvp/StatusBadge';
import { useScreenDataState } from '../../hooks/useScreenDataState';
import { useMockPlatform } from '../../state/MockPlatformContext';

const FILTERS: { label: string; value: 'all' | 'upcoming' | BookingStatus }[] = [
  { label: 'All', value: 'all' },
  { label: 'Upcoming', value: 'upcoming' },
  { label: 'Completed', value: 'completed' },
  { label: 'Cancelled', value: 'cancelled' },
  { label: 'Disputed', value: 'disputed' },
];

export const CustomerBookings: React.FC = () => {
  const [filter, setFilter] = React.useState<'all' | 'upcoming' | BookingStatus>('all');
  const { isLoading, errorMessage, retry } = useScreenDataState({ screenKey: 'customer-bookings' });
  const { state } = useMockPlatform();
  const records = state.bookings.filter((booking) => {
    if (filter === 'all') {
      return true;
    }
    if (filter === 'upcoming') {
      return isUpcomingStatus(booking.status);
    }
    return booking.status === filter;
  });

  return (
    <div className="flex flex-col gap-6">
      <section>
        <h1 className="text-3xl font-bold text-primary">My Bookings</h1>
        <p className="mt-2 text-sm text-muted-foreground">Track upcoming, completed, and disputed services.</p>
      </section>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setFilter(item.value)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium ${
              filter === item.value ? 'bg-primary text-surface' : 'bg-surface text-muted-foreground'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <ScreenDataBoundary
        isLoading={isLoading}
        errorMessage={errorMessage}
        onRetry={retry}
        isEmpty={!records.length}
        emptyTitle={SCREEN_MESSAGES.customerBookings.emptyTitle}
        emptyDescription={SCREEN_MESSAGES.customerBookings.emptyDescription}
      >
        <div className="grid gap-4">
          {records.map((booking) => (
            <SectionCard
              key={booking.id}
              title={`${booking.serviceName} (${booking.id})`}
              description={`${booking.date} | ${booking.timeSlot}`}
              actions={<StatusBadge status={booking.status} />}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                <p className="text-muted-foreground">Amount: Rs. {booking.amount}</p>
                <Link to={`/customer/bookings/${booking.id}`} className="rounded-lg border border-border px-3 py-1.5 text-primary">
                  View Details
                </Link>
              </div>
            </SectionCard>
          ))}
        </div>
      </ScreenDataBoundary>
    </div>
  );
};
