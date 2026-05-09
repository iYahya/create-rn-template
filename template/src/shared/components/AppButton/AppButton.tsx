import React, { useMemo, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  View,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { AppText } from '@shared/components/AppText/AppText';
import { useLocale } from '@shared/i18n/hooks/useLocale';
import { useResponsive } from '@shared/responsive/hooks/useResponsive';
import { useThemeColors } from '@shared/theme/hooks/useThemeColors';
import { useThemedStyles } from '@shared/theme/hooks/useThemedStyles';
import { getComponentTokens } from '@shared/theme/constants/componentTokens';

type AppButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type AppButtonSize = 'sm' | 'md' | 'lg';

export type AppButtonProps = {
  variant?: AppButtonVariant;
  size?: AppButtonSize;
  label: string;
  onPress: () => void;
  isLoading?: boolean;
  isDisabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
};

type VariantStyleConfig = Record<
  AppButtonVariant,
  {
    backgroundColor: string;
    textColor: string;
    borderColor: string;
    borderWidth: number;
  }
>;

const sizeScale: Record<AppButtonSize, { vertical: number; horizontal: number; radius: number; minWidth: number }> = {
  sm: { vertical: 8, horizontal: 12, radius: 10, minWidth: 92 },
  md: { vertical: 10, horizontal: 16, radius: 12, minWidth: 112 },
  lg: { vertical: 12, horizontal: 20, radius: 14, minWidth: 132 },
};

export const AppButton = ({
  variant = 'primary',
  size = 'md',
  label,
  onPress,
  isLoading = false,
  isDisabled = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  style,
}: AppButtonProps): React.JSX.Element => {
  const { rs } = useResponsive();
  const { isRTL } = useLocale();
  const colors = useThemeColors();
  const componentTokens = getComponentTokens(colors);
  const animatedScale = useRef(new Animated.Value(1)).current;

  const variantStyles = useMemo<VariantStyleConfig>(
    () => ({
      primary: {
        backgroundColor: componentTokens.button.background,
        textColor: componentTokens.button.foreground,
        borderColor: componentTokens.button.background,
        borderWidth: 0,
      },
      secondary: {
        backgroundColor: colors.secondary,
        textColor: colors.text,
        borderColor: colors.secondary,
        borderWidth: 0,
      },
      outline: {
        backgroundColor: 'transparent',
        textColor: colors.text,
        borderColor: colors.border,
        borderWidth: rs(1),
      },
      ghost: {
        backgroundColor: 'transparent',
        textColor: colors.text,
        borderColor: 'transparent',
        borderWidth: 0,
      },
      danger: {
        backgroundColor: colors.error,
        textColor: colors.primaryForeground,
        borderColor: colors.error,
        borderWidth: 0,
      },
    }),
    [colors, componentTokens.button.background, componentTokens.button.foreground, rs],
  );

  const uiSize = sizeScale[size];
  const disabled = isDisabled || isLoading;
  const themedStyles = useThemedStyles(() =>
    StyleSheet.create({
      button: {
        alignItems: 'center',
        alignSelf: fullWidth ? 'stretch' : 'flex-start',
        backgroundColor: disabled ? componentTokens.button.disabledBackground : variantStyles[variant].backgroundColor,
        borderColor: variantStyles[variant].borderColor,
        borderRadius: rs(uiSize.radius),
        borderWidth: variantStyles[variant].borderWidth,
        flexDirection: isRTL ? 'row-reverse' : 'row',
        justifyContent: 'center',
        minWidth: rs(uiSize.minWidth),
        opacity: disabled ? 0.7 : 1,
        paddingHorizontal: rs(uiSize.horizontal),
        paddingVertical: rs(uiSize.vertical),
      },
      label: {
        color: disabled ? componentTokens.button.disabledForeground : variantStyles[variant].textColor,
      },
      content: {
        alignItems: 'center',
        flexDirection: isRTL ? 'row-reverse' : 'row',
        justifyContent: 'center',
      },
      icon: {
        marginHorizontal: rs(6),
      },
      loadingBox: {
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: rs(20),
      },
    }),
  );

  const animateTo = (toValue: number): void => {
    Animated.spring(animatedScale, {
      toValue,
      useNativeDriver: true,
      tension: 180,
      friction: 15,
    }).start();
  };

  const onPressIn = (): void => animateTo(0.97);
  const onPressOut = (): void => animateTo(1);

  const handlePress = (_event: GestureResponderEvent): void => {
    if (!disabled) {
      onPress();
    }
  };

  return (
    <Animated.View style={{ transform: [{ scale: animatedScale }] }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={handlePress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        disabled={disabled}
        style={[themedStyles.button, style]}
      >
        {isLoading ? (
          <View style={themedStyles.loadingBox}>
            <ActivityIndicator
              color={disabled ? componentTokens.button.disabledForeground : variantStyles[variant].textColor}
              size="small"
            />
          </View>
        ) : (
          <View style={themedStyles.content}>
            {leftIcon ? <View style={themedStyles.icon}>{leftIcon}</View> : null}
            <AppText
              variant={size === 'lg' ? 'body' : 'label'}
              weight="semiBold"
              align="center"
              style={themedStyles.label}
            >
              {label}
            </AppText>
            {rightIcon ? <View style={themedStyles.icon}>{rightIcon}</View> : null}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
};
