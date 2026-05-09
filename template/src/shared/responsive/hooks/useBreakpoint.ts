import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';
import { BREAKPOINT_VALUES, type Breakpoint } from '@shared/responsive/constants/breakpoints';

export const useBreakpoint = (): Breakpoint => {
  const { width } = useWindowDimensions();

  return useMemo<Breakpoint>(() => {
    if (width >= BREAKPOINT_VALUES.xl) return 'xl';
    if (width >= BREAKPOINT_VALUES.lg) return 'lg';
    if (width >= BREAKPOINT_VALUES.md) return 'md';
    if (width >= BREAKPOINT_VALUES.sm) return 'sm';
    return 'xs';
  }, [width]);
};
