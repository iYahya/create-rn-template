import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { AppToast, type ToastConfig, type ToastType } from '@shared/components/AppToast/AppToast';
import { useResponsive } from '@shared/responsive/hooks/useResponsive';

type ToastItem = Required<Pick<ToastConfig, 'message' | 'duration' | 'position' | 'type'>> & {
  action?: { label: string; onPress: () => void };
};

type ToastContextValue = {
  show: (config: ToastConfig) => void;
  hide: () => void;
  success: (message: string, duration?: number) => void;
  error: (message: string, duration?: number) => void;
  warning: (message: string, duration?: number) => void;
  info: (message: string, duration?: number) => void;
};

type ToastProviderProps = {
  children: React.ReactNode;
};

const ToastContext = createContext<ToastContextValue | null>(null);
const DEFAULT_DURATION = 3000;

const normalizeToast = (config: ToastConfig): ToastItem => ({
  message: config.message,
  type: config.type ?? 'info',
  duration: config.duration ?? DEFAULT_DURATION,
  position: config.position ?? 'top',
  ...(config.action ? { action: config.action } : {}),
});

export const ToastProvider = ({ children }: ToastProviderProps): React.JSX.Element => {
  const [queue, setQueue] = useState<ToastItem[]>([]);
  const [activeToast, setActiveToast] = useState<ToastItem | null>(null);
  const { rs, hp, spacing } = useResponsive();
  const translate = useRef(new Animated.Value(-50)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback((): void => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const hide = useCallback((): void => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 0, duration: 180, useNativeDriver: true }),
      Animated.spring(translate, { toValue: activeToast?.position === 'top' ? -50 : 50, useNativeDriver: true }),
    ]).start(() => {
      setActiveToast(null);
    });
  }, [activeToast?.position, opacity, translate]);

  useEffect(() => {
    if (!activeToast && queue.length > 0) {
      const [next, ...rest] = queue;
      setQueue(rest);
      setActiveToast(next);
    }
  }, [activeToast, queue]);

  useEffect(() => {
    if (!activeToast) {
      return;
    }

    clearTimer();
    translate.setValue(activeToast.position === 'top' ? -50 : 50);
    opacity.setValue(0);

    Animated.parallel([
      Animated.spring(translate, { toValue: 0, useNativeDriver: true }),
      Animated.spring(opacity, { toValue: 1, useNativeDriver: true }),
    ]).start();

    timerRef.current = setTimeout(() => hide(), activeToast.duration);

    return clearTimer;
  }, [activeToast, clearTimer, hide, opacity, translate]);

  const show = useCallback((config: ToastConfig): void => {
    setQueue((prev) => [...prev, normalizeToast(config)]);
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const byType = useCallback(
    (type: ToastType, message: string, duration?: number): void =>
      show(duration === undefined ? { type, message } : { type, message, duration }),
    [show],
  );

  const value = useMemo<ToastContextValue>(
    () => ({
      show,
      hide,
      success: (message: string, duration?: number): void => byType('success', message, duration),
      error: (message: string, duration?: number): void => byType('error', message, duration),
      warning: (message: string, duration?: number): void => byType('warning', message, duration),
      info: (message: string, duration?: number): void => byType('info', message, duration),
    }),
    [byType, hide, show],
  );

  const toastPosition = activeToast?.position ?? 'top';
  const wrapperStyle = useMemo(
    () => ({
      left: rs(spacing.md),
      right: rs(spacing.md),
      top: toastPosition === 'top' ? hp(6) : undefined,
      bottom: toastPosition === 'bottom' ? hp(6) : undefined,
    }),
    [hp, rs, spacing.md, toastPosition],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      {activeToast ? (
        <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
          <Animated.View style={[styles.absolute, wrapperStyle, { opacity, transform: [{ translateY: translate }] }]}>
            <AppToast config={activeToast} />
          </Animated.View>
        </View>
      ) : null}
    </ToastContext.Provider>
  );
};

export const useToastContext = (): ToastContextValue => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }

  return context;
};

const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
  },
});
