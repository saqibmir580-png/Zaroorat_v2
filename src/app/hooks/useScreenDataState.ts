import React from 'react';
import { COMMON_MESSAGES } from '../../constants/messages';

interface UseScreenDataStateOptions {
  screenKey: string;
  loadMs?: number;
}

interface ScreenDataState {
  isLoading: boolean;
  errorMessage: string | null;
  retry: () => void;
}

const shouldShowForcedError = (screenKey: string): boolean => {
  if (typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  const state = params.get('state');
  const screen = params.get('screen');
  return state === 'error' && (!screen || screen === screenKey);
};

export const useScreenDataState = ({ screenKey, loadMs = 250 }: UseScreenDataStateOptions): ScreenDataState => {
  const [isLoading, setIsLoading] = React.useState(true);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const load = React.useCallback(() => {
    setIsLoading(true);
    setErrorMessage(null);

    const timer = window.setTimeout(() => {
      if (shouldShowForcedError(screenKey)) {
        setErrorMessage(COMMON_MESSAGES.genericErrorDescription);
      }
      setIsLoading(false);
    }, loadMs);

    return () => window.clearTimeout(timer);
  }, [loadMs, screenKey]);

  React.useEffect(() => {
    const clearTimer = load();
    return clearTimer;
  }, [load]);

  return {
    isLoading,
    errorMessage,
    retry: load,
  };
};
