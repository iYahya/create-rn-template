import React, { useMemo, useRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { AppText } from '@shared/components/AppText/AppText';
import { useLocale } from '@shared/i18n/hooks/useLocale';
import { useResponsive } from '@shared/responsive/hooks/useResponsive';
import { useThemeColors } from '@shared/theme/hooks/useThemeColors';
import { useThemedStyles } from '@shared/theme/hooks/useThemedStyles';
import { getComponentTokens } from '@shared/theme/constants/componentTokens';

type AppInputVariant = 'outlined' | 'filled' | 'underlined';
type AppInputSize = 'sm' | 'md' | 'lg';

export type AppInputProps = {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  variant?: AppInputVariant;
  size?: AppInputSize;
  isError?: boolean;
  errorMessage?: string;
  isDisabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  secureTextEntry?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  style?: StyleProp<ViewStyle>;
} & TextInputProps;

const sizeConfig: Record<AppInputSize, { minHeight: number; vertical: number; horizontal: number; iconSize: number }> = {
  sm: { minHeight: 40, vertical: 8, horizontal: 10, iconSize: 16 },
  md: { minHeight: 46, vertical: 10, horizontal: 12, iconSize: 18 },
  lg: { minHeight: 52, vertical: 12, horizontal: 14, iconSize: 20 },
};

type VariantConfig = Record<AppInputVariant, { backgroundColor: string; borderWidth: number; borderBottomWidth: number }>;

export const AppInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  variant = 'outlined',
  size = 'md',
  isError = false,
  errorMessage,
  isDisabled = false,
  leftIcon,
  rightIcon,
  secureTextEntry = false,
  multiline = false,
  numberOfLines,
  style,
  onFocus,
  onBlur,
  ...rest
}: AppInputProps): React.JSX.Element => {
  const { isRTL } = useLocale();
  const { rs, spacing } = useResponsive();
  const colors = useThemeColors();
  const tokens = getComponentTokens(colors);
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false);
  const inputRef = useRef<TextInput | null>(null);
  const sizeStyles = sizeConfig[size];

  const variantStyles = useMemo<VariantConfig>(
    () => ({
      outlined: { backgroundColor: tokens.input.background, borderWidth: rs(1), borderBottomWidth: rs(1) },
      filled: { backgroundColor: colors.secondary, borderWidth: rs(1), borderBottomWidth: rs(1) },
      underlined: { backgroundColor: 'transparent', borderWidth: 0, borderBottomWidth: rs(1.4) },
    }),
    [colors.secondary, rs, tokens.input.background],
  );

  const borderColor = isError ? colors.error : isFocused ? colors.primary : tokens.input.border;

  const themedStyles = useThemedStyles(() =>
    StyleSheet.create({
      container: {
        width: '100%',
      },
      label: {
        marginBottom: rs(spacing.xs),
      },
      inputContainer: {
        alignItems: multiline ? 'flex-start' : 'center',
        backgroundColor: variantStyles[variant].backgroundColor,
        borderBottomColor: borderColor,
        borderBottomWidth: variantStyles[variant].borderBottomWidth,
        borderColor,
        borderRadius: variant === 'underlined' ? 0 : rs(12),
        borderWidth: variantStyles[variant].borderWidth,
        flexDirection: isRTL ? 'row-reverse' : 'row',
        minHeight: rs(sizeStyles.minHeight),
        opacity: isDisabled ? 0.6 : 1,
        paddingHorizontal: rs(sizeStyles.horizontal),
        paddingVertical: multiline ? rs(sizeStyles.vertical) : 0,
      },
      iconContainer: {
        marginHorizontal: rs(6),
      },
      input: {
        color: tokens.input.foreground,
        flex: 1,
        minHeight: rs(sizeStyles.minHeight),
        paddingVertical: multiline ? 0 : rs(sizeStyles.vertical),
        textAlign: isRTL ? 'right' : 'left',
      },
      errorText: {
        marginTop: rs(spacing.xs),
      },
      toggleText: {
        color: colors.primary,
      },
    }),
  );

  const handleFocus: TextInputProps['onFocus'] = (event): void => {
    setIsFocused(true);
    onFocus?.(event);
  };

  const handleBlur: TextInputProps['onBlur'] = (event): void => {
    setIsFocused(false);
    onBlur?.(event);
  };

  const showPasswordToggle = secureTextEntry && !rightIcon;

  return (
    <View style={[themedStyles.container, style]}>
      {label ? (
        <AppText variant="label" weight="medium" style={themedStyles.label}>
          {label}
        </AppText>
      ) : null}

      <Pressable
        accessibilityRole="none"
        onPress={(): void => inputRef.current?.focus()}
        style={themedStyles.inputContainer}
      >
        {leftIcon ? <View style={themedStyles.iconContainer}>{leftIcon}</View> : null}

        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={tokens.input.placeholder}
          editable={!isDisabled}
          onFocus={handleFocus}
          onBlur={handleBlur}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          multiline={multiline}
          numberOfLines={numberOfLines}
          style={[themedStyles.input, multiline ? { textAlignVertical: 'top' } : null]}
          {...rest}
        />

        {showPasswordToggle ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isPasswordVisible ? 'Hide password' : 'Show password'}
            onPress={(): void => setIsPasswordVisible((prev) => !prev)}
            style={themedStyles.iconContainer}
          >
            <AppText variant="caption" weight="semiBold" style={themedStyles.toggleText}>
              {isPasswordVisible ? 'Hide' : 'Show'}
            </AppText>
          </Pressable>
        ) : null}

        {!showPasswordToggle && rightIcon ? <View style={themedStyles.iconContainer}>{rightIcon}</View> : null}
      </Pressable>

      {isError && errorMessage ? (
        <AppText variant="caption" color="error" style={themedStyles.errorText}>
          {errorMessage}
        </AppText>
      ) : null}
    </View>
  );
};
