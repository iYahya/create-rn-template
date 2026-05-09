import React, { Suspense, useMemo } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { MainTabParamList } from '@shared/navigation/types';
import { AppLoading } from '@shared/components/AppLoading/AppLoading';
import { useThemeColors } from '@shared/theme/hooks/useThemeColors';

const HomeScreen = React.lazy(() => import('@features/example/screens/HomeScreen'));
const SettingsScreen = React.lazy(() => import('@features/example/screens/SettingsScreen'));

const Tabs = createBottomTabNavigator<MainTabParamList>();

export const MainNavigator = (): React.JSX.Element => {
  const colors = useThemeColors();

  const screenOptions = useMemo(
    () => ({
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.textMuted,
      tabBarStyle: {
        backgroundColor: colors.surface,
        borderTopColor: colors.border,
      },
      headerStyle: { backgroundColor: colors.surface },
      headerTintColor: colors.text,
      headerTitleStyle: { color: colors.text },
      sceneContainerStyle: { backgroundColor: colors.background },
    }),
    [colors],
  );

  return (
    <Suspense fallback={<AppLoading />}>
      <Tabs.Navigator screenOptions={screenOptions}>
        <Tabs.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
        <Tabs.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
      </Tabs.Navigator>
    </Suspense>
  );
};
