import { useFontProviderState } from '@shared/fonts/providers/FontProvider';

type UseFontReadyReturn = {
  fontsLoaded: boolean;
  fontError: Error | null;
};

export const useFontReady = (): UseFontReadyReturn => {
  const { fontsLoaded, fontError } = useFontProviderState();
  return { fontsLoaded, fontError };
};

export const useFonts = (): UseFontReadyReturn => useFontReady();
