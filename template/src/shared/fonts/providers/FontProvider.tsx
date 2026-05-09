import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { useFonts as useExpoFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';

type FontContextValue = {
  fontsLoaded: boolean;
  fontError: Error | null;
};

type FontProviderProps = {
  children: React.ReactNode;
};

const FontContext = createContext<FontContextValue>({
  fontsLoaded: false,
  fontError: null,
});

void SplashScreen.preventAutoHideAsync();

export const FontProvider = ({ children }: FontProviderProps): React.JSX.Element | null => {
  // Download Inter fonts from https://fonts.google.com/specimen/Inter and place files in assets/fonts.
  const [fontsLoaded, fontError] = useExpoFonts({
    'Inter-Regular': require('@assets/fonts/Inter-Regular.ttf'),
    'Inter-Medium': require('@assets/fonts/Inter-Medium.ttf'),
    'Inter-SemiBold': require('@assets/fonts/Inter-SemiBold.ttf'),
    'Inter-Bold': require('@assets/fonts/Inter-Bold.ttf'),
    'Inter-ExtraBold': require('@assets/fonts/Inter-ExtraBold.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      void SplashScreen.hideAsync();
    }
  }, [fontError, fontsLoaded]);

  const contextValue = useMemo<FontContextValue>(
    () => ({
      fontsLoaded,
      fontError: fontError ?? null,
    }),
    [fontError, fontsLoaded],
  );

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return <FontContext.Provider value={contextValue}>{children}</FontContext.Provider>;
};

export const useFontProviderState = (): FontContextValue => useContext(FontContext);
