import React from 'react';
import { Link, useSearchParams } from 'react-router';
import { getStatusLabel } from '../../../constants/bookingFlow';
import { ROUTES } from '../../../constants/routes';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const CustomerBookingSuccess: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { state } = useMockPlatform();
  const bookingId = searchParams.get('bookingId') || state.lastBookingId;
  const booking = state.bookings.find((item) => item.id === bookingId);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 items-center justify-center">
      <SectionCard title="Booking Confirmed" description="Your service request has been created successfully.">
        <div className="space-y-4">
          <p className="rounded-lg bg-success/15 px-3 py-2 text-sm text-success">Booking ID: {booking?.id ?? 'N/A'}</p>
          <p className="text-sm text-muted-foreground">
            {booking?.status === 'requested'
              ? 'Provider assignment in progress. Expected update: within 12 minutes.'
              : `Current status: ${booking ? getStatusLabel(booking.status) : 'Unknown'}`}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to={ROUTES.CUSTOMER_BOOKINGS} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-surface">
              View Bookings
            </Link>
            <Link to={ROUTES.CUSTOMER_HOME} className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-primary">
              Back Home
            </Link>
          </div>
        </div>
      </SectionCard>
    </div>
  );
};
