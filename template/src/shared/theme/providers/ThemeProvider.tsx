import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';
import { Animated, LayoutAnimation, useColorScheme } from 'react-native';
import { useThemeStore } from '@shared/theme/store/themeStore';

type ThemeProviderContextValue = {
  hydrated: boolean;
};

const ThemeProviderContext = createContext<ThemeProviderContextValue | null>(null);

const THEME_TRANSITION_MS = 280;

export const ThemeProvider = ({ children }: PropsWithChildren): React.JSX.Element => {
  const scheme = useColorScheme();
  const hydrated = useThemeStore((state) => state.hydrated);
  const themeOverride = useThemeStore((state) => state.themeOverride);
  const hydrate = useThemeStore((state) => state.hydrate);
  const setSystemTheme = useThemeStore((state) => state.setSystemTheme);

  const resolvedTheme = useMemo(
    () => themeOverride ?? (scheme === 'dark' ? 'dark' : 'light'),
    [scheme, themeOverride],
  );

  const [rootOpacity] = useState(() => new Animated.Value(1));
  const prevResolvedRef = useRef<string | null>(null);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  useEffect(() => {
    setSystemTheme(scheme === 'dark' ? 'dark' : 'light');
  }, [scheme, setSystemTheme]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }
    if (prevResolvedRef.current === null) {
      prevResolvedRef.current = resolvedTheme;
      return;
    }
    if (prevResolvedRef.current === resolvedTheme) {
      return;
    }
    prevResolvedRef.current = resolvedTheme;

    LayoutAnimation.configureNext(
      LayoutAnimation.create(THEME_TRANSITION_MS, LayoutAnimation.Types.easeInEaseOut, LayoutAnimation.Properties.opacity),
    );

    rootOpacity.setValue(1);
    Animated.sequence([
      Animated.timing(rootOpacity, {
        toValue: 0.94,
        duration: Math.round(THEME_TRANSITION_MS * 0.35),
        useNativeDriver: true,
      }),
      Animated.timing(rootOpacity, {
        toValue: 1,
        duration: Math.round(THEME_TRANSITION_MS * 0.65),
        useNativeDriver: true,
      }),
    ]).start();
  }, [hydrated, resolvedTheme, rootOpacity]);

  return (
    <ThemeProviderContext.Provider value={{ hydrated }}>
      <Animated.View style={{ flex: 1, opacity: rootOpacity }}>{children}</Animated.View>
    </ThemeProviderContext.Provider>
  );
};

export const useThemeProviderState = (): ThemeProviderContextValue => {
  return useContext(ThemeProviderContext) ?? { hydrated: true };
};
