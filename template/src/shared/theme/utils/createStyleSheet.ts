import { StyleSheet } from 'react-native';
import type { ColorPalette } from '@shared/theme/constants/colors';

export type StyleFactory<T> = (colors: ColorPalette) => T;

export const createStyleSheet = <T,>(factory: StyleFactory<T>, colors: ColorPalette): T => {
  // Keep factory usage consistent for all themed components.
  return StyleSheet.create(factory(colors) as never) as T;
};
