import { useMemo } from 'react';
import { Dimensions, useWindowDimensions } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import { spacing, type SpacingScale } from '@shared/responsive/constants/spacing';
import { hp, rs, wp } from '@shared/responsive/utils/scale';

type UseResponsiveReturn = {
  width: number;
  height: number;
  isTablet: boolean;
  isLandscape: boolean;
  hp: (percent: number) => number;
  wp: (percent: number) => number;
  rs: (size: number) => number;
  spacing: SpacingScale;
};

export const useResponsive = (): UseResponsiveReturn => {
  const initialWindow = Dimensions.get('window');
  const dynamicWindow = useWindowDimensions();
  const width = dynamicWindow.width || initialWindow.width;
  const height = dynamicWindow.height || initialWindow.height;
  const isTablet = DeviceInfo.isTablet();
  const isLandscape = width > height;

  return useMemo<UseResponsiveReturn>(
    () => ({
      width,
      height,
      isTablet,
      isLandscape,
      hp: (percent: number) => hp(height, percent),
      wp: (percent: number) => wp(width, percent),
      rs: (size: number) => rs(width, size),
      spacing,
    }),
    [height, isLandscape, isTablet, width],
  );
};
