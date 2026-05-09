import { useMemo } from 'react';
import { useThemeColors } from '@shared/theme/hooks/useThemeColors';
import { createStyleSheet, type StyleFactory } from '@shared/theme/utils/createStyleSheet';

export const useThemedStyles = <T,>(factory: StyleFactory<T>): T => {
  const colors = useThemeColors();
  return useMemo<T>(() => createStyleSheet(factory, colors), [factory, colors]);
};
