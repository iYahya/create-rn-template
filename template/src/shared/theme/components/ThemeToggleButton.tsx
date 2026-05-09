import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@shared/theme/hooks/useTheme';
import { useResponsive } from '@shared/responsive/hooks/useResponsive';

type ThemeToggleButtonProps = {
  testID?: string;
};

/** Telegram-style day/night track (solid sky tones). */
const TRACK_SKY_LIGHT = '#6CB4EE';
const TRACK_SKY_DARK = '#1E3A5F';
const SUN_COLOR = '#FFCA28';
const MOON_COLOR = '#E8EAF6';

const SPRING = {
  friction: 7,
  tension: 78,
  useNativeDriver: true as const,
};

export const ThemeToggleButton = ({ testID = 'theme-toggle' }: ThemeToggleButtonProps): React.JSX.Element => {
  const { theme, toggleTheme } = useTheme();
  const { rs } = useResponsive();

  const trackW = rs(56);
  const trackH = rs(32);
  const iconSize = rs(21);
  const pad = rs(5);
  const travelX = Math.max(0, (trackW - iconSize) / 2 - pad);

  const [progress] = useState(() => new Animated.Value(0));
  const [trackPress] = useState(() => new Animated.Value(1));
  const didInitialRef = useRef(false);

  const isDark = theme === 'dark';

  useEffect(() => {
    const to = isDark ? 1 : 0;
    if (!didInitialRef.current) {
      didInitialRef.current = true;
      progress.setValue(to);
      return;
    }
    Animated.spring(progress, {
      ...SPRING,
      toValue: to,
    }).start();
  }, [isDark, progress]);

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [-travelX, travelX],
  });

  const skyLightOpacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });

  const skyDarkOpacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const sunOpacity = progress.interpolate({
    inputRange: [0, 0.35, 1],
    outputRange: [1, 0.2, 0],
  });

  const moonOpacity = progress.interpolate({
    inputRange: [0, 0.65, 1],
    outputRange: [0, 0.25, 1],
  });

  const thumbRoll = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['-18deg', '198deg'],
  });

  const onPressIn = (): void => {
    Animated.spring(trackPress, {
      toValue: 0.94,
      friction: 6,
      tension: 220,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = (): void => {
    Animated.spring(trackPress, {
      toValue: 1,
      friction: 6,
      tension: 220,
      useNativeDriver: true,
    }).start();
  };

  const onPress = (): void => {
    void toggleTheme();
  };

  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onPress={onPress}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      hitSlop={10}
    >
      <Animated.View style={{ transform: [{ scale: trackPress }] }}>
        <View style={[styles.track, { width: trackW, height: trackH, borderRadius: trackH / 2 }]}>
          <Animated.View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              styles.trackLayer,
              { backgroundColor: TRACK_SKY_LIGHT, opacity: skyLightOpacity, borderRadius: trackH / 2 },
            ]}
          />
          <Animated.View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              styles.trackLayer,
              { backgroundColor: TRACK_SKY_DARK, opacity: skyDarkOpacity, borderRadius: trackH / 2 },
            ]}
          />
          <View style={styles.thumbRail}>
            <Animated.View
              style={[
                styles.thumb,
                {
                  width: iconSize,
                  height: iconSize,
                  transform: [{ translateX }, { rotate: thumbRoll }],
                },
              ]}
            >
              <Animated.View style={[styles.glyph, { opacity: sunOpacity }]}>
                <Ionicons name="sunny" size={iconSize * 0.92} color={SUN_COLOR} />
              </Animated.View>
              <Animated.View style={[styles.glyph, { opacity: moonOpacity }]}>
                <Ionicons name="moon" size={iconSize * 0.88} color={MOON_COLOR} />
              </Animated.View>
            </Animated.View>
          </View>
        </View>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  track: {
    overflow: 'hidden',
    justifyContent: 'center',
  },
  trackLayer: {
    borderCurve: 'continuous',
  },
  thumbRail: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumb: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyph: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
