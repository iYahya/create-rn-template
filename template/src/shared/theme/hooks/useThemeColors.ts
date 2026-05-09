import { useMemo } from 'react';
import { darkColors, lightColors, type ColorPalette } from '@shared/theme/constants/colors';
import { useTheme } from '@shared/theme/hooks/useTheme';

export const useThemeColors = (): ColorPalette => {
  const { theme } = useTheme();
  return useMemo<ColorPalette>(() => (theme === 'dark' ? darkColors : lightColors), [theme]);
};
