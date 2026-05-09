import { useCallback, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { useThemeStore, type ThemeMode } from '@shared/theme/store/themeStore';

type UseThemeReturn = {
  theme: ThemeMode;
  toggleTheme: () => Promise<void>;
  setTheme: (nextTheme: ThemeMode | null) => Promise<void>;
  isSystemTheme: boolean;
};

export const useTheme = (): UseThemeReturn => {
  const deviceScheme = useColorScheme();
  const override = useThemeStore((state) => state.themeOverride);
  const setThemeOverride = useThemeStore((state) => state.setThemeOverride);

  const systemTheme: ThemeMode = deviceScheme === 'dark' ? 'dark' : 'light';
  const theme = useMemo<ThemeMode>(() => override ?? systemTheme, [override, systemTheme]);

  const setTheme = useCallback(
    async (nextTheme: ThemeMode | null): Promise<void> => {
      await setThemeOverride(nextTheme);
    },
    [setThemeOverride],
  );

  const toggleTheme = useCallback(async (): Promise<void> => {
    const nextTheme: ThemeMode = theme === 'light' ? 'dark' : 'light';
    await setThemeOverride(nextTheme);
  }, [setThemeOverride, theme]);

  return {
    theme,
    toggleTheme,
    setTheme,
    isSystemTheme: override === null,
  };
};
