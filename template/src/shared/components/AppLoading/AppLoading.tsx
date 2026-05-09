import React, { useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Easing,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { AppText } from '@shared/components/AppText/AppText';
import { useResponsive } from '@shared/responsive/hooks/useResponsive';
import { useThemeColors } from '@shared/theme/hooks/useThemeColors';
import { useThemedStyles } from '@shared/theme/hooks/useThemedStyles';
import type { ColorPalette } from '@shared/theme/constants/colors';

type AppLoadingVariant = 'spinner' | 'overlay' | 'skeleton';
type AppLoadingSize = 'sm' | 'md' | 'lg';

export type AppLoadingProps = {
  variant?: AppLoadingVariant;
  size?: AppLoadingSize;
  color?: keyof ColorPalette;
  text?: string;
  style?: StyleProp<ViewStyle>;
};

const spinnerSizeByVariant: Record<AppLoadingSize, number> = {
  sm: 16,
  md: 24,
  lg: 32,
};

export const AppLoading = ({
  variant = 'spinner',
  size = 'md',
  color = 'primary',
  text,
  style,
}: AppLoadingProps): React.JSX.Element => {
  const { rs, spacing } = useResponsive();
  const colors = useThemeColors();
  const shimmer = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    if (variant !== 'skeleton') {
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, {
          toValue: 1,
          duration: 700,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: false,
        }),
        Animated.timing(shimmer, {
          toValue: 0.4,
          duration: 700,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: false,
        }),
      ]),
    );

    loop.start();
    return () => loop.stop();
  }, [shimmer, variant]);

  const themedStyles = useThemedStyles((palette) =>
    StyleSheet.create({
      root: {
        alignItems: 'center',
        justifyContent: 'center',
      },
      overlay: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        backgroundColor: palette.overlay,
        justifyContent: 'center',
      },
      text: {
        marginTop: rs(spacing.sm),
      },
      skeleton: {
        backgroundColor: palette.secondary,
        borderRadius: rs(12),
        height: rs(82),
        overflow: 'hidden',
        width: '100%',
      },
    }),
  );

  const spinnerNode = <ActivityIndicator color={colors[color]} size={rs(spinnerSizeByVariant[size])} />;

  if (variant === 'overlay') {
    return (
      <View pointerEvents="auto" style={[themedStyles.overlay, style]}>
        {spinnerNode}
        {text ? (
          <AppText variant="bodySmall" color="primaryForeground" align="center" style={themedStyles.text}>
            {text}
          </AppText>
        ) : null}
      </View>
    );
  }

  if (variant === 'skeleton') {
    return (
      <Animated.View style={[themedStyles.skeleton, { opacity: shimmer }, style]} accessibilityRole="progressbar" />
    );
  }

  return (
    <View style={[themedStyles.root, style]} accessibilityRole="progressbar" testID="loading-spinner">
      {spinnerNode}
      {text ? (
        <AppText variant="bodySmall" color="textMuted" align="center" style={themedStyles.text}>
          {text}
        </AppText>
      ) : null}
    </View>
  );
};
