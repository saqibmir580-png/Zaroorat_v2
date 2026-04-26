import React from 'react';
import { SCREEN_MESSAGES } from '../../../constants/messages';
import { ScreenDataBoundary } from '../../components/mvp/ScreenDataBoundary';
import { SectionCard } from '../../components/mvp/SectionCard';
import { useScreenDataState } from '../../hooks/useScreenDataState';
import { useMockPlatform } from '../../state/MockPlatformContext';

export const CustomerNotifications: React.FC = () => {
  const { isLoading, errorMessage, retry } = useScreenDataState({ screenKey: 'customer-notifications' });
  const { state } = useMockPlatform();

  return (
    <div className="mx-auto w-full max-w-5xl">
      <SectionCard title="Notifications" description="Realtime updates for booking progress and actions.">
        <ScreenDataBoundary
          isLoading={isLoading}
          errorMessage={errorMessage}
          onRetry={retry}
          isEmpty={!state.notifications.length}
          emptyTitle={SCREEN_MESSAGES.notifications.emptyTitle}
          emptyDescription={SCREEN_MESSAGES.notifications.emptyDescription}
        >
          <div className="space-y-3">
            {state.notifications.map((item) => (
              <article key={item.id} className="rounded-xl border border-border bg-bg p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-primary">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.message}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </div>
              </article>
            ))}
          </div>
        </ScreenDataBoundary>
      </SectionCard>
    </div>
  );
};
