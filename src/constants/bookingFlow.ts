import { BookingStatus } from './booking';

export const STATUS_LABELS: Record<BookingStatus, string> = {
  requested: 'Requested',
  matched: 'Matched',
  provider_assigned: 'Provider Assigned',
  en_route: 'Provider En Route',
  arrived: 'Provider Arrived',
  in_progress: 'Service In Progress',
  awaiting_payment: 'Awaiting Payment',
  completed: 'Completed',
  cancelled: 'Cancelled',
  disputed: 'Disputed',
  refunded: 'Refunded',
};

export const getStatusLabel = (status: BookingStatus): string => STATUS_LABELS[status];

export const isUpcomingStatus = (status: BookingStatus): boolean => {
  return ['requested', 'matched', 'provider_assigned', 'en_route', 'arrived', 'in_progress', 'awaiting_payment'].includes(status);
};

export const canCustomerReschedule = (status: BookingStatus): boolean => {
  return ['requested', 'matched', 'provider_assigned'].includes(status);
};

export const canCustomerCancel = (status: BookingStatus): boolean => {
  return ['requested', 'matched', 'provider_assigned', 'en_route'].includes(status);
};

export const canCustomerPay = (
  status: BookingStatus,
  paymentMethod: string,
  paymentStatus: 'pending' | 'captured' | 'refunded' | 'none',
): boolean => {
  return status === 'awaiting_payment' && paymentMethod !== 'cash' && paymentStatus !== 'captured' && paymentStatus !== 'refunded';
};

export const canCustomerReview = (status: BookingStatus): boolean => {
  return status === 'completed';
};

export const canCustomerDispute = (status: BookingStatus): boolean => {
  return ['in_progress', 'awaiting_payment', 'completed'].includes(status);
};

export const canProviderRespond = (status: BookingStatus): boolean => {
  return ['requested', 'matched'].includes(status);
};

export const getProviderAllowedStatusUpdates = (
  status: BookingStatus,
  paymentMethod: string,
  paymentStatus: 'pending' | 'captured' | 'refunded' | 'none',
): BookingStatus[] => {
  if (status === 'provider_assigned') return ['en_route'];
  if (status === 'en_route') return ['arrived'];
  if (status === 'arrived') return ['in_progress'];
  if (status === 'in_progress') return paymentMethod === 'cash' ? ['completed'] : ['awaiting_payment'];
  if (status === 'awaiting_payment' && paymentStatus === 'captured') return ['completed'];
  return [];
};

export const canAdminResolveDispute = (status: BookingStatus): boolean => {
  return status === 'disputed';
};

export const getCustomerGuidance = (
  status: BookingStatus,
  paymentMethod: string,
  paymentStatus: 'pending' | 'captured' | 'refunded' | 'none',
): string => {
  if (status === 'requested' || status === 'matched') return 'Provider matching is in progress. You can still reschedule or cancel.';
  if (status === 'provider_assigned') return 'Provider assigned. You can chat or reschedule before arrival.';
  if (status === 'en_route') return 'Provider is on the way. Cancellation may incur policy charges.';
  if (status === 'arrived' || status === 'in_progress') return 'Service is active. Use workspace to coordinate.';
  if (status === 'awaiting_payment') {
    if (paymentMethod === 'cash') return 'Cash collection pending at service completion.';
    if (paymentStatus === 'captured') return 'Payment captured. Provider can close booking.';
    return 'Please complete payment to close this booking.';
  }
  if (status === 'completed') return 'Service completed. You can submit review or raise dispute if needed.';
  if (status === 'cancelled') return 'Booking was cancelled.';
  if (status === 'disputed') return 'Booking is under dispute review.';
  return 'Booking is closed with refund completed.';
};
