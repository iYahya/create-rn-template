import type { ColorPalette } from '@shared/theme/constants/colors';

export type ButtonTokens = {
  background: string;
  foreground: string;
  disabledBackground: string;
  disabledForeground: string;
};

export type InputTokens = {
  background: string;
  foreground: string;
  border: string;
  placeholder: string;
};

export type ComponentTokens = {
  button: ButtonTokens;
  input: InputTokens;
};

export const getComponentTokens = (colors: ColorPalette): ComponentTokens => ({
  button: {
    background: colors.primary,
    foreground: colors.primaryForeground,
    disabledBackground: colors.border,
    disabledForeground: colors.textMuted,
  },
  input: {
    background: colors.surface,
    foreground: colors.text,
    border: colors.border,
    placeholder: colors.textMuted,
  },
});
