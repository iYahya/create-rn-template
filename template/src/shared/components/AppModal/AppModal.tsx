import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { AppText } from '@shared/components/AppText/AppText';
import { useLocale } from '@shared/i18n/hooks/useLocale';
import { useResponsive } from '@shared/responsive/hooks/useResponsive';
import { useThemedStyles } from '@shared/theme/hooks/useThemedStyles';

type AppModalPosition = 'center' | 'bottom';

export type AppModalProps = {
  isVisible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  position?: AppModalPosition;
  showCloseButton?: boolean;
  closeOnBackdropPress?: boolean;
  style?: StyleProp<ViewStyle>;
};

export const AppModal = ({
  isVisible,
  onClose,
  title,
  children,
  position = 'center',
  showCloseButton = true,
  closeOnBackdropPress = true,
  style,
}: AppModalProps): React.JSX.Element => {
  const [isMounted, setIsMounted] = useState<boolean>(isVisible);
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(40)).current;
  const scale = useRef(new Animated.Value(0.95)).current;
  const { hp, rs, spacing } = useResponsive();
  const { isRTL } = useLocale();

  const animateIn = useCallback((): void => {
    if (position === 'bottom') {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 220, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration: 260, useNativeDriver: true }),
      ]).start();
      return;
    }

    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1, duration: 220, useNativeDriver: true }),
    ]).start();
  }, [opacity, position, scale, translateY]);

  const animateOut = useCallback(
    (done: () => void): void => {
    if (position === 'bottom') {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration: 180, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 40, duration: 200, useNativeDriver: true }),
      ]).start(done);
      return;
    }

    Animated.parallel([
      Animated.timing(opacity, { toValue: 0, duration: 180, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 0.95, duration: 180, useNativeDriver: true }),
    ]).start(done);
    },
    [opacity, position, scale, translateY],
  );

  useEffect(() => {
    if (isVisible) {
      setIsMounted(true);
      animateIn();
    } else if (isMounted) {
      animateOut(() => setIsMounted(false));
    }
  }, [animateIn, animateOut, isMounted, isVisible]);

  const themedStyles = useThemedStyles((colors) =>
    StyleSheet.create({
      root: {
        flex: 1,
        justifyContent: position === 'bottom' ? 'flex-end' : 'center',
      },
      backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: colors.overlay,
      },
      sheet: {
        alignSelf: 'stretch',
        backgroundColor: colors.surface,
        borderTopLeftRadius: position === 'bottom' ? rs(18) : rs(16),
        borderTopRightRadius: position === 'bottom' ? rs(18) : rs(16),
        borderRadius: position === 'center' ? rs(16) : undefined,
        marginHorizontal: position === 'center' ? rs(spacing.lg) : 0,
        maxHeight: hp(80),
        padding: rs(spacing.lg),
      },
      header: {
        alignItems: 'center',
        flexDirection: isRTL ? 'row-reverse' : 'row',
        justifyContent: 'space-between',
        marginBottom: rs(spacing.sm),
      },
      closeButton: {
        padding: rs(spacing.xs),
      },
    }),
  );

  const sheetTransform = useMemo(
    () => [{ translateY: position === 'bottom' ? translateY : 0 }, { scale: position === 'center' ? scale : 1 }],
    [position, scale, translateY],
  );

  const requestClose = (): void => {
    animateOut(() => {
      setIsMounted(false);
      onClose();
    });
  };

  if (!isMounted) {
    return <></>;
  }

  return (
    <Modal transparent visible={isMounted} onRequestClose={requestClose} animationType="none" statusBarTranslucent>
      <View style={themedStyles.root}>
        <Animated.View style={[themedStyles.backdrop, { opacity }]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close modal"
            onPress={closeOnBackdropPress ? requestClose : undefined}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>

        <Animated.View style={[themedStyles.sheet, { opacity, transform: sheetTransform }, style]}>
          {(title || showCloseButton) && (
            <View style={themedStyles.header}>
              {title ? (
                <AppText variant="h4" weight="semiBold">
                  {title}
                </AppText>
              ) : (
                <View />
              )}

              {showCloseButton ? (
                <Pressable accessibilityRole="button" accessibilityLabel="Close modal" onPress={requestClose}>
                  <AppText variant="label" color="primary" style={themedStyles.closeButton}>
                    Close
                  </AppText>
                </Pressable>
              ) : null}
            </View>
          )}
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
};
