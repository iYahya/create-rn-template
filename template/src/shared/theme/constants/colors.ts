export type ColorPalette = {
  background: string;
  surface: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  text: string;
  textMuted: string;
  border: string;
  error: string;
  success: string;
  warning: string;
  overlay: string;
};

export const lightColors: ColorPalette = {
  background: '#F7F8FA',
  surface: '#FFFFFF',
  primary: '#2E6BFF',
  primaryForeground: '#FFFFFF',
  secondary: '#EEF3FF',
  text: '#1B1F2A',
  textMuted: '#6F778A',
  border: '#DCE2EF',
  error: '#D92D20',
  success: '#16A34A',
  warning: '#F59E0B',
  overlay: 'rgba(13, 18, 30, 0.45)',
};

export const darkColors: ColorPalette = {
  background: '#0D111A',
  surface: '#171D2B',
  primary: '#6E93FF',
  primaryForeground: '#0D111A',
  secondary: '#1F2A42',
  text: '#F4F7FF',
  textMuted: '#A8B0C5',
  border: '#2A354D',
  error: '#FF6B6B',
  success: '#34D399',
  warning: '#FBBF24',
  overlay: 'rgba(3, 6, 12, 0.6)',
};
