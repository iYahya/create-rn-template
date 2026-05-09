import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Screen = ({ children }: { children: React.ReactNode }): React.JSX.Element => (
  <SafeAreaView style={{ flex: 1 }}>{children}</SafeAreaView>
);
