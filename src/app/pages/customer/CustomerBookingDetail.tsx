import React from 'react';
import { Link, useParams } from 'react-router';
import {
  canCustomerCancel,
  canCustomerDispute,
  canCustomerPay,
  canCustomerReschedule,
  canCustomerReview,
  getCustomerGuidance,
} from '../../../constants/bookingFlow';
import { ROUTES } from '../../../constants/routes';
import { SectionCard } from '../../components/mvp/SectionCard';
import { StateView } from '../../components/mvp/StateView';
import { StatusBadge } from '../../components/mvp/StatusBadge';
import { StatusTimeline } from '../../components/mvp/StatusTimeline';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const CustomerBookingDetail: React.FC = () => {
  const { id } = useParams();
  const { state, rescheduleBooking, cancelBooking, raiseDispute } = useMockPlatform();
  const booking = state.bookings.find((record) => record.id === id);
  const [newDate, setNewDate] = React.useState('');
  const [newTime, setNewTime] = React.useState('');

  if (!booking) {
    return <StateView title="Booking Not Found" description="The requested booking ID does not exist." />;
  }

  const canReschedule = canCustomerReschedule(booking.status);
  const canCancel = canCustomerCancel(booking.status);
  const canPay = canCustomerPay(booking.status, booking.paymentMethod, booking.paymentStatus);
  const canReview = canCustomerReview(booking.status);
  const canDispute = canCustomerDispute(booking.status);
  const guidance = getCustomerGuidance(booking.status, booking.paymentMethod, booking.paymentStatus);

  const disabledButtonClass = 'rounded-lg border border-border bg-bg px-3 py-2 text-center text-muted-foreground opacity-70';

  return (
    <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
      <SectionCard
        title={`${booking.serviceName} (${booking.id})`}
        description={`${booking.date} | ${booking.timeSlot}`}
        actions={<StatusBadge status={booking.status} />}
      >
        <div className="space-y-4 text-sm">
          <p className="text-muted-foreground">Provider: {booking.providerName}</p>
          <p className="text-muted-foreground">Contact person: {booking.contactPerson}</p>
          <p className="text-muted-foreground">Amount: Rs. {booking.amount}</p>
          <p className="rounded-lg bg-bg px-3 py-2 text-xs text-muted-foreground">{guidance}</p>
          {booking.notes ? <p className="text-muted-foreground">Notes: {booking.notes}</p> : null}
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              type="date"
              value={newDate}
              disabled={!canReschedule}
              onChange={(event) => setNewDate(event.target.value)}
              className="rounded-lg border border-border bg-bg px-3 py-2 text-sm disabled:opacity-60"
            />
            <input
              type="time"
              value={newTime}
              disabled={!canReschedule}
              onChange={(event) => setNewTime(event.target.value)}
              className="rounded-lg border border-border bg-bg px-3 py-2 text-sm disabled:opacity-60"
            />
          </div>
          <div className="grid gap-2 sm:grid-cols-3">
            <button
              type="button"
              disabled={!canReschedule}
              onClick={() => {
                if (!newDate || !newTime || !booking.id) return;
                rescheduleBooking(booking.id, newDate, `${newTime} onward`);
              }}
              className={`rounded-lg border px-3 py-2 ${
                canReschedule ? 'border-border text-primary' : 'border-border text-muted-foreground opacity-70'
              }`}
            >
              Reschedule
            </button>
            <button
              type="button"
              disabled={!canCancel}
              onClick={() => booking.id && cancelBooking(booking.id)}
              className={`rounded-lg border px-3 py-2 ${
                canCancel ? 'border-danger/30 text-danger' : 'border-border text-muted-foreground opacity-70'
              }`}
            >
              Cancel Booking
            </button>
            <Link to={ROUTES.CUSTOMER_SUPPORT} className="rounded-lg border border-border px-3 py-2 text-center text-primary">
              Raise Support
            </Link>
          </div>
          <div className="grid gap-2 sm:grid-cols-3">
            <Link to={`/customer/workspace/${booking.id}`} className="rounded-lg border border-border px-3 py-2 text-center text-primary">
              Open Workspace
            </Link>
            {canPay ? (
              <Link to={`/customer/payments/${booking.id}`} className="rounded-lg border border-border px-3 py-2 text-center text-primary">
                Complete Payment
              </Link>
            ) : (
              <span className={disabledButtonClass}>Payment Unavailable</span>
            )}
            {canReview ? (
              <Link to={`/customer/review/${booking.id}`} className="rounded-lg border border-border px-3 py-2 text-center text-primary">
                Submit Review
              </Link>
            ) : (
              <span className={disabledButtonClass}>Review After Completion</span>
            )}
          </div>
          <button
            type="button"
            disabled={!canDispute}
            onClick={() => booking.id && raiseDispute(booking.id, 'Raised from booking detail page')}
            className={`rounded-lg border px-3 py-2 ${
              canDispute ? 'border-warning/30 text-warning' : 'border-border text-muted-foreground opacity-70'
            }`}
          >
            Mark As Disputed
          </button>
        </div>
      </SectionCard>

      <SectionCard title="Live Timeline">
        <StatusTimeline currentStatus={booking.status} />
        <div className="mt-5 rounded-lg border border-border bg-bg p-3 text-sm text-muted-foreground">
          Invoice Summary: Total Rs. {booking.amount}, payment status: {booking.paymentStatus}.
        </div>
      </SectionCard>
    </div>
  );
};
