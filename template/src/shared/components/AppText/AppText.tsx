import React from 'react';
import {
  StyleSheet,
  Text,
  type AccessibilityProps,
  type StyleProp,
  type TextStyle,
  type TextProps,
} from 'react-native';
import { typography } from '@shared/fonts/constants/typography';
import { useLocale } from '@shared/i18n/hooks/useLocale';
import { useResponsive } from '@shared/responsive/hooks/useResponsive';
import { useThemeColors } from '@shared/theme/hooks/useThemeColors';
import { useThemedStyles } from '@shared/theme/hooks/useThemedStyles';
import type { ColorPalette } from '@shared/theme/constants/colors';

type AppTextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'bodySmall' | 'caption' | 'label' | 'overline';
type AppTextWeight = 'regular' | 'medium' | 'semiBold' | 'bold' | 'extraBold';
type AppTextAlign = 'left' | 'center' | 'right' | 'auto';

export type AppTextProps = {
  variant?: AppTextVariant;
  weight?: AppTextWeight;
  color?: keyof ColorPalette;
  align?: AppTextAlign;
  numberOfLines?: number;
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
} & AccessibilityProps &
  Pick<TextProps, 'ellipsizeMode' | 'testID'>;

type VariantConfig = Record<AppTextVariant, { size: keyof typeof typography.sizes; defaultWeight: AppTextWeight }>;

const variantConfig: VariantConfig = {
  h1: { size: '5xl', defaultWeight: 'extraBold' },
  h2: { size: '4xl', defaultWeight: 'bold' },
  h3: { size: '3xl', defaultWeight: 'bold' },
  h4: { size: '2xl', defaultWeight: 'semiBold' },
  body: { size: 'md', defaultWeight: 'regular' },
  bodySmall: { size: 'sm', defaultWeight: 'regular' },
  caption: { size: 'xs', defaultWeight: 'regular' },
  label: { size: 'sm', defaultWeight: 'medium' },
  overline: { size: 'xs', defaultWeight: 'semiBold' },
};

const fontByWeight: Record<AppTextWeight, keyof typeof typography.fonts> = {
  regular: 'regular',
  medium: 'medium',
  semiBold: 'semiBold',
  bold: 'bold',
  extraBold: 'extraBold',
};

const stylesFactory = (textColor: string, align: TextStyle['textAlign']): { text: TextStyle } =>
  StyleSheet.create({
    text: {
      color: textColor,
      textAlign: align,
    },
  });

export const AppText = ({
  variant = 'body',
  weight,
  color = 'text',
  align,
  numberOfLines,
  children,
  style,
  accessibilityLabel,
  accessibilityHint,
  accessibilityLanguage,
  accessibilityRole,
  accessibilityState,
  accessibilityValue,
  accessibilityActions,
  onAccessibilityAction,
  importantForAccessibility,
  ellipsizeMode,
  testID,
}: AppTextProps): React.JSX.Element => {
  const { isRTL } = useLocale();
  const colors = useThemeColors();
  const { rs } = useResponsive();
  const mappedVariant = variantConfig[variant];
  const finalWeight = weight ?? mappedVariant.defaultWeight;
  const textAlign: TextStyle['textAlign'] = align ?? (isRTL ? 'right' : 'left');
  const themedStyles = useThemedStyles(() => stylesFactory(colors[color], textAlign));
  const fontSize = rs(typography.sizes[mappedVariant.size]);

  return (
    <Text
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityLanguage={accessibilityLanguage}
      accessibilityRole={accessibilityRole}
      accessibilityState={accessibilityState}
      accessibilityValue={accessibilityValue}
      accessibilityActions={accessibilityActions}
      onAccessibilityAction={onAccessibilityAction}
      importantForAccessibility={importantForAccessibility}
      numberOfLines={numberOfLines}
      ellipsizeMode={ellipsizeMode}
      testID={testID}
      style={[
        themedStyles.text,
        {
          fontFamily: typography.fonts[fontByWeight[finalWeight]],
          fontSize,
          lineHeight: fontSize * typography.lineHeights.normal,
          textTransform: variant === 'overline' ? 'uppercase' : 'none',
          letterSpacing: variant === 'overline' ? rs(0.8) : 0,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
};
