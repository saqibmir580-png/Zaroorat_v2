import React from 'react';
import { useParams } from 'react-router';
import { canCustomerPay } from '../../../constants/bookingFlow';
import { CUSTOMER_PAYMENT_SCHEMA } from '../../../constants/formSchemas';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { StateView } from '../../components/mvp/StateView';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const CustomerPayments: React.FC = () => {
  const { bookingId } = useParams();
  const { state, submitPayment } = useMockPlatform();
  const booking = state.bookings.find((item) => item.id === bookingId);
  const [paymentState, setPaymentState] = React.useState<'idle' | 'paid'>('idle');

  if (!booking) {
    return <StateView title="Booking Not Found" description="Payment can be completed only for a valid booking." />;
  }

  const handleSubmit = (values: FormValues) => {
    const method = String(values.method || 'upi');
    submitPayment(booking.id, method);
    setPaymentState('paid');
  };

  const paymentAllowed = canCustomerPay(booking.status, booking.paymentMethod, booking.paymentStatus);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <SectionCard title={`Payment For ${booking.id}`} description="Choose method and confirm the payment request.">
        {booking.paymentMethod === 'cash' ? (
          <p className="rounded-lg bg-bg px-3 py-2 text-sm text-muted-foreground">
            Cash selected at checkout. Provider will collect payment after service completion.
          </p>
        ) : booking.paymentStatus === 'captured' || booking.paymentStatus === 'refunded' ? (
          <p className="rounded-lg bg-success/15 px-3 py-2 text-sm text-success">
            Payment already {booking.paymentStatus} for this booking.
          </p>
        ) : !paymentAllowed ? (
          <p className="rounded-lg bg-bg px-3 py-2 text-sm text-muted-foreground">
            Payment is not available at this stage. Wait until booking reaches awaiting payment.
          </p>
        ) : (
          <SchemaForm fields={CUSTOMER_PAYMENT_SCHEMA} submitLabel="Confirm Payment" onSubmit={handleSubmit} />
        )}
      </SectionCard>

      <SectionCard title="Invoice Summary">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Service Charges</span>
            <span>Rs. {booking.amount}</span>
          </div>
          <div className="flex justify-between">
            <span>Payment Mode</span>
            <span>{booking.paymentMethod.toUpperCase()}</span>
          </div>
          <div className="border-t border-border pt-2 text-base font-semibold text-primary">Total: Rs. {booking.amount}</div>
        </div>
        {paymentState === 'paid' ? (
          <p className="mt-3 rounded-lg bg-success/15 px-3 py-2 text-sm text-success">Payment successful.</p>
        ) : null}
      </SectionCard>
    </div>
  );
};
