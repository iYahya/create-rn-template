import type { ColorPalette } from '@shared/theme/constants/colors';

export type SemanticTokens = {
  surface: {
    default: string;
    card: string;
    elevated: string;
  };
  text: {
    default: string;
    muted: string;
    inverse: string;
  };
  border: {
    default: string;
    strong: string;
  };
  intent: {
    info: string;
    success: string;
    warning: string;
    danger: string;
  };
};

export const getSemanticTokens = (colors: ColorPalette): SemanticTokens => ({
  surface: {
    default: colors.background,
    card: colors.surface,
    elevated: colors.secondary,
  },
  text: {
    default: colors.text,
    muted: colors.textMuted,
    inverse: colors.primaryForeground,
  },
  border: {
    default: colors.border,
    strong: colors.textMuted,
  },
  intent: {
    info: colors.primary,
    success: colors.success,
    warning: colors.warning,
    danger: colors.error,
  },
});
