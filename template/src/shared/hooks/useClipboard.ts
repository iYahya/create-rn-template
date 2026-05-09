import { useCallback, useEffect, useRef, useState } from 'react';
import * as Clipboard from 'expo-clipboard';

export type UseClipboardReturn = {
  copy: (text: string) => Promise<void>;
  paste: () => Promise<string>;
  isCopied: boolean;
};

export function useClipboard(): UseClipboardReturn {
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearResetTimer = useCallback((): void => {
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  }, []);

  const copy = useCallback(
    async (text: string): Promise<void> => {
      await Clipboard.setStringAsync(text);
      setIsCopied(true);
      clearResetTimer();
      resetTimerRef.current = setTimeout(() => setIsCopied(false), 2000);
    },
    [clearResetTimer],
  );

  const paste = useCallback(async (): Promise<string> => Clipboard.getStringAsync(), []);

  useEffect(() => clearResetTimer, [clearResetTimer]);

  return { copy, paste, isCopied };
}
