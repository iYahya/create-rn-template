import React, { useRef } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useResponsive } from '@shared/responsive/hooks/useResponsive';
import { useThemedStyles } from '@shared/theme/hooks/useThemedStyles';
import type { SpacingScale } from '@shared/responsive/constants/spacing';

type AppCardVariant = 'elevated' | 'outlined' | 'filled';
type AppCardRadius = 'sm' | 'md' | 'lg' | 'xl' | 'full';

export type AppCardProps = {
  variant?: AppCardVariant;
  padding?: keyof SpacingScale;
  radius?: AppCardRadius;
  onPress?: () => void;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

const radiusScale: Record<AppCardRadius, number> = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  full: 999,
};

export const AppCard = ({
  variant = 'elevated',
  padding = 'lg',
  radius = 'md',
  onPress,
  children,
  style,
}: AppCardProps): React.JSX.Element => {
  const { rs, spacing } = useResponsive();
  const scale = useRef(new Animated.Value(1)).current;
  const animated = Boolean(onPress);

  const themedStyles = useThemedStyles((colors) =>
    StyleSheet.create({
      card: {
        backgroundColor: variant === 'filled' ? colors.secondary : colors.surface,
        borderColor: colors.border,
        borderRadius: rs(radiusScale[radius]),
        borderWidth: variant === 'outlined' ? rs(1) : 0,
        padding: rs(spacing[padding]),
        ...(variant === 'elevated'
          ? {
              elevation: 4,
              shadowColor: Platform.OS === 'ios' ? '#000000' : colors.border,
              shadowOffset: { width: 0, height: rs(4) },
              shadowOpacity: 0.14,
              shadowRadius: rs(8),
            }
          : null),
      },
    }),
  );

  if (!onPress) {
    return <View style={[themedStyles.card, style]}>{children}</View>;
  }

  const animateTo = (toValue: number): void => {
    Animated.spring(scale, {
      toValue,
      useNativeDriver: true,
      tension: 180,
      friction: 14,
    }).start();
  };

  return (
    <Animated.View style={animated ? { transform: [{ scale }] } : null}>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        onPressIn={(): void => animateTo(0.98)}
        onPressOut={(): void => animateTo(1)}
        style={[themedStyles.card, style]}
      >
        {children}
      </Pressable>
    </Animated.View>
  );
};
