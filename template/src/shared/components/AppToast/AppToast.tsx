import React from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { AppText } from '@shared/components/AppText/AppText';
import { useResponsive } from '@shared/responsive/hooks/useResponsive';
import { useThemedStyles } from '@shared/theme/hooks/useThemedStyles';

export type ToastType = 'success' | 'error' | 'warning' | 'info';
export type ToastPosition = 'top' | 'bottom';

export type ToastConfig = {
  message: string;
  type?: ToastType;
  duration?: number;
  position?: ToastPosition;
  action?: { label: string; onPress: () => void };
};

type AppToastProps = {
  config: {
    message: string;
    type: ToastType;
    position: ToastPosition;
    action?: { label: string; onPress: () => void };
  };
  style?: StyleProp<ViewStyle>;
};

export const AppToast = ({ config, style }: AppToastProps): React.JSX.Element => {
  const { rs, spacing } = useResponsive();

  const themedStyles = useThemedStyles((colors) =>
    StyleSheet.create({
      container: {
        alignItems: 'center',
        backgroundColor:
          config.type === 'success'
            ? colors.success
            : config.type === 'error'
              ? colors.error
              : config.type === 'warning'
                ? colors.warning
                : colors.primary,
        borderRadius: rs(12),
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: rs(spacing.md),
        paddingVertical: rs(spacing.sm),
      },
      message: {
        flex: 1,
      },
      actionText: {
        marginLeft: rs(spacing.sm),
      },
    }),
  );

  return (
    <View style={[themedStyles.container, style]} accessibilityRole="alert" accessibilityLabel={config.message}>
      <AppText variant="bodySmall" color="primaryForeground" style={themedStyles.message}>
        {config.message}
      </AppText>
      {config.action ? (
        <Pressable accessibilityRole="button" accessibilityLabel={config.action.label} onPress={config.action.onPress}>
          <AppText variant="label" weight="bold" color="primaryForeground" style={themedStyles.actionText}>
            {config.action.label}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
};
