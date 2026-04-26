import React from 'react';
import { COMMON_LABELS, COMMON_MESSAGES } from '../../../constants/messages';
import { SectionCard } from './SectionCard';
import { StateView } from './StateView';

interface ScreenDataBoundaryProps {
  isLoading: boolean;
  errorMessage?: string | null;
  isEmpty: boolean;
  emptyTitle: string;
  emptyDescription: string;
  onRetry?: () => void;
  children: React.ReactNode;
}

export const ScreenDataBoundary: React.FC<ScreenDataBoundaryProps> = ({
  isLoading,
  errorMessage,
  isEmpty,
  emptyTitle,
  emptyDescription,
  onRetry,
  children,
}) => {
  if (isLoading) {
    return (
      <SectionCard title={COMMON_MESSAGES.loadingTitle} description={COMMON_MESSAGES.loadingDescription}>
        <div className="space-y-3">
          <div className="h-14 animate-pulse rounded-xl bg-bg" />
          <div className="h-14 animate-pulse rounded-xl bg-bg" />
          <div className="h-14 animate-pulse rounded-xl bg-bg" />
        </div>
      </SectionCard>
    );
  }

  if (errorMessage) {
    return (
      <StateView
        title={COMMON_MESSAGES.genericErrorTitle}
        description={errorMessage}
        action={
          <button
            type="button"
            onClick={onRetry}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-surface"
          >
            {COMMON_LABELS.retry}
          </button>
        }
      />
    );
  }

  if (isEmpty) {
    return <StateView title={emptyTitle} description={emptyDescription} />;
  }

  return <>{children}</>;
};
