import React from 'react';
import { useParams } from 'react-router';
import { canCustomerReview } from '../../../constants/bookingFlow';
import { CUSTOMER_REVIEW_SCHEMA } from '../../../constants/formSchemas';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';
import { StateView } from '../../components/mvp/StateView';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const CustomerReview: React.FC = () => {
  const { bookingId } = useParams();
  const { state, submitReview } = useMockPlatform();
  const booking = state.bookings.find((item) => item.id === bookingId);
  const [submitted, setSubmitted] = React.useState(false);

  if (!booking) {
    return <StateView title="Booking Not Found" description="Review requires a valid booking." />;
  }

  const reviewAllowed = canCustomerReview(booking.status);

  const handleSubmit = (values: FormValues) => {
    if (!reviewAllowed) {
      return;
    }
    submitReview(booking.id, values);
    setSubmitted(true);
  };

  return (
    <div className="mx-auto w-full max-w-4xl">
      <SectionCard title={`Review Booking ${booking.id}`} description="Rate your service and share feedback.">
        {booking.rating ? (
          <p className="mb-3 rounded-lg bg-bg px-3 py-2 text-sm text-muted-foreground">
            Existing review: {booking.rating} stars {booking.reviewText ? `| ${booking.reviewText}` : ''}
          </p>
        ) : null}
        {reviewAllowed ? (
          <SchemaForm fields={CUSTOMER_REVIEW_SCHEMA} submitLabel="Submit Review" onSubmit={handleSubmit} />
        ) : (
          <p className="mb-3 rounded-lg bg-bg px-3 py-2 text-sm text-muted-foreground">
            Review is available only after the booking is completed.
          </p>
        )}
        {submitted ? (
          <p className="mt-3 rounded-lg bg-success/15 px-3 py-2 text-sm text-success">Thank you for your review.</p>
        ) : null}
      </SectionCard>
    </div>
  );
};
