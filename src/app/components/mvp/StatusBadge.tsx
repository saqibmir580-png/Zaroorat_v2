import React from 'react';
import { BookingStatus } from '../../../constants/booking';
import { getStatusLabel } from '../../../constants/bookingFlow';

interface StatusBadgeProps {
  status: BookingStatus;
}

const STATUS_STYLE: Record<BookingStatus, string> = {
  requested: 'bg-muted text-muted-foreground',
  matched: 'bg-accent/15 text-accent',
  provider_assigned: 'bg-accent/15 text-accent',
  en_route: 'bg-warning/15 text-warning',
  arrived: 'bg-warning/15 text-warning',
  in_progress: 'bg-primary/10 text-primary',
  awaiting_payment: 'bg-warning/15 text-warning',
  completed: 'bg-success/15 text-success',
  cancelled: 'bg-danger/15 text-danger',
  disputed: 'bg-danger/15 text-danger',
  refunded: 'bg-muted text-muted-foreground',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${STATUS_STYLE[status]}`}>
      {getStatusLabel(status)}
    </span>
  );
};
