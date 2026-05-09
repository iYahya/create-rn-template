import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { AppText } from '@shared/components/AppText/AppText';
import { useResponsive } from '@shared/responsive/hooks/useResponsive';
import { useThemedStyles } from '@shared/theme/hooks/useThemedStyles';

type AppBadgeVariant = 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info' | 'neutral';
type AppBadgeSize = 'sm' | 'md' | 'lg';

export type AppBadgeProps = {
  label: string | number;
  variant?: AppBadgeVariant;
  size?: AppBadgeSize;
  dot?: boolean;
  style?: StyleProp<ViewStyle>;
};

const sizeConfig: Record<AppBadgeSize, { minHeight: number; horizontal: number; dot: number }> = {
  sm: { minHeight: 18, horizontal: 6, dot: 8 },
  md: { minHeight: 22, horizontal: 8, dot: 10 },
  lg: { minHeight: 26, horizontal: 10, dot: 12 },
};

export const AppBadge = ({
  label,
  variant = 'neutral',
  size = 'md',
  dot = false,
  style,
}: AppBadgeProps): React.JSX.Element => {
  const { rs } = useResponsive();

  const themedStyles = useThemedStyles((colors) => {
    const palette = {
      primary: { background: colors.primary, text: colors.primaryForeground },
      secondary: { background: colors.secondary, text: colors.text },
      success: { background: colors.success, text: colors.primaryForeground },
      error: { background: colors.error, text: colors.primaryForeground },
      warning: { background: colors.warning, text: colors.primaryForeground },
      info: { background: colors.primary, text: colors.primaryForeground },
      neutral: { background: colors.border, text: colors.text },
    }[variant];
    const config = sizeConfig[size];

    return StyleSheet.create({
      root: {
        alignItems: 'center',
        alignSelf: 'flex-start',
        backgroundColor: palette.background,
        borderRadius: rs(999),
        justifyContent: 'center',
        minHeight: dot ? rs(config.dot) : rs(config.minHeight),
        minWidth: dot ? rs(config.dot) : rs(config.minHeight),
        paddingHorizontal: dot ? 0 : rs(config.horizontal),
      },
      text: {
        color: palette.text,
      },
    });
  });

  return (
    <View style={[themedStyles.root, style]} accessibilityRole="text" accessibilityLabel={String(label)}>
      {dot ? null : (
        <AppText variant="caption" weight="semiBold" align="center" style={themedStyles.text}>
          {label}
        </AppText>
      )}
    </View>
  );
};
