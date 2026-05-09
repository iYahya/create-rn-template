import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useResponsive } from '@shared/responsive/hooks/useResponsive';
import type { SpacingScale } from '@shared/responsive/constants/spacing';
import type { ColorPalette } from '@shared/theme/constants/colors';
import { useThemedStyles } from '@shared/theme/hooks/useThemedStyles';

type AppDividerOrientation = 'horizontal' | 'vertical';

export type AppDividerProps = {
  orientation?: AppDividerOrientation;
  color?: keyof ColorPalette;
  thickness?: number;
  spacing?: keyof SpacingScale;
  style?: StyleProp<ViewStyle>;
};

export const AppDivider = ({
  orientation = 'horizontal',
  color = 'border',
  thickness = 1,
  spacing = 'md',
  style,
}: AppDividerProps): React.JSX.Element => {
  const { rs, spacing: scale } = useResponsive();

  const themedStyles = useThemedStyles((colors) =>
    StyleSheet.create({
      divider: {
        alignSelf: 'stretch',
        backgroundColor: colors[color],
        height: orientation === 'horizontal' ? rs(thickness) : '100%',
        marginHorizontal: orientation === 'horizontal' ? 0 : rs(scale[spacing]),
        marginVertical: orientation === 'horizontal' ? rs(scale[spacing]) : 0,
        width: orientation === 'vertical' ? rs(thickness) : '100%',
      },
    }),
  );

  return <View style={[themedStyles.divider, style]} accessibilityRole="none" />;
};
