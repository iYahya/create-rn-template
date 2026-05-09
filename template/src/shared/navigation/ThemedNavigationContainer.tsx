import React, { useMemo, type PropsWithChildren } from 'react';
import { DarkTheme, DefaultTheme, NavigationContainer, type Theme as NavigationTheme } from '@react-navigation/native';
import { useTheme } from '@shared/theme/hooks/useTheme';
import { useThemeColors } from '@shared/theme/hooks/useThemeColors';

export const ThemedNavigationContainer = ({ children }: PropsWithChildren): React.JSX.Element => {
  const { theme } = useTheme();
  const colors = useThemeColors();

  const navigationTheme = useMemo<NavigationTheme>(() => {
    const base = theme === 'dark' ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
        notification: colors.error,
      },
    };
  }, [colors, theme]);

  return <NavigationContainer theme={navigationTheme}>{children}</NavigationContainer>;
};
