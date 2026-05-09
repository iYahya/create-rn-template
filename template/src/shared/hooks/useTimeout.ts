import { useCallback, useEffect, useRef } from 'react';

export function useTimeout(
  callback: () => void,
  delay: number | null,
): {
  reset: () => void;
  clear: () => void;
} {
  const callbackRef = useRef<() => void>(callback);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const clear = useCallback((): void => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const reset = useCallback((): void => {
    clear();
    if (delay === null) {
      return;
    }
    timeoutRef.current = setTimeout(() => callbackRef.current(), delay);
  }, [clear, delay]);

  useEffect(() => {
    reset();
    return clear;
  }, [clear, reset]);

  return { reset, clear };
}
