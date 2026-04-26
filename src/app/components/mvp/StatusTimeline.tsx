import React from 'react';
import { BookingStatus, STATUS_ORDER } from '../../../constants/booking';
import { getStatusLabel } from '../../../constants/bookingFlow';

interface StatusTimelineProps {
  currentStatus: BookingStatus;
}

export const StatusTimeline: React.FC<StatusTimelineProps> = ({ currentStatus }) => {
  const activeIndex = STATUS_ORDER.findIndex((status) => status === currentStatus);
  const isOutOfFlow = activeIndex === -1;

  return (
    <ol className="space-y-3">
      {isOutOfFlow ? (
        <li className="flex items-center gap-3">
          <span className="h-3 w-3 rounded-full bg-danger" />
          <span className="text-sm font-semibold capitalize text-danger">{getStatusLabel(currentStatus)}</span>
        </li>
      ) : null}
      {STATUS_ORDER.map((status, index) => {
        const isCompleted = index <= activeIndex;
        return (
          <li key={status} className="flex items-center gap-3">
            <span
              className={`h-3 w-3 rounded-full ${
                isCompleted ? 'bg-success' : 'border border-border bg-bg'
              }`}
            />
            <span className={`text-sm capitalize ${isCompleted ? 'font-semibold text-primary' : 'text-muted-foreground'}`}>
              {getStatusLabel(status)}
            </span>
          </li>
        );
      })}
    </ol>
  );
};
