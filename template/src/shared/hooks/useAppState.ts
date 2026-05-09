import { AppState, type AppStateStatus as RNAppStateStatus } from 'react-native';
import { useEffect, useRef, useState } from 'react';

export type AppStateStatus = 'active' | 'background' | 'inactive';
export type UseAppStateReturn = {
  appState: AppStateStatus;
  isActive: boolean;
  isBackground: boolean;
  previousAppState: AppStateStatus | null;
};

const normalize = (state: RNAppStateStatus): AppStateStatus =>
  state === 'active' || state === 'background' || state === 'inactive' ? state : 'inactive';

export function useAppState(): UseAppStateReturn {
  const initial = normalize(AppState.currentState);
  const [appState, setAppState] = useState<AppStateStatus>(initial);
  const [previousAppState, setPreviousAppState] = useState<AppStateStatus | null>(null);
  const currentRef = useRef<AppStateStatus>(initial);

  useEffect(() => {
    const sub = AppState.addEventListener('change', (nextState) => {
      const next = normalize(nextState);
      setPreviousAppState(currentRef.current);
      setAppState(next);
      currentRef.current = next;
    });

    return () => sub.remove();
  }, []);

  return {
    appState,
    isActive: appState === 'active',
    isBackground: appState === 'background',
    previousAppState,
  };
}
