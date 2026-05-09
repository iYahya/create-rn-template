import React, { Suspense, useMemo } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuthStore } from '@features/auth/store/authStore';
import { MainNavigator } from '@shared/navigation/MainNavigator';
import type { RootStackParamList } from '@shared/navigation/types';
import { AppLoading } from '@shared/components/AppLoading/AppLoading';
import { useThemeColors } from '@shared/theme/hooks/useThemeColors';

const LoginScreen = React.lazy(() => import('@features/auth/screens/LoginScreen'));
const ExampleDetailScreen = React.lazy(() => import('@features/example/screens/ExampleDetailScreen'));

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator(): React.JSX.Element {
  const token = useAuthStore((state) => state.token);
  const colors = useThemeColors();

  const screenOptions = useMemo(
    () => ({
      headerStyle: { backgroundColor: colors.surface },
      headerTintColor: colors.text,
      headerTitleStyle: { color: colors.text },
      contentStyle: { backgroundColor: colors.background },
    }),
    [colors],
  );

  return (
    <Suspense fallback={<AppLoading />}>
      <Stack.Navigator screenOptions={screenOptions}>
        {token ? (
          <>
            <Stack.Screen name="MainTabs" component={MainNavigator} options={{ headerShown: false }} />
            <Stack.Screen name="ExampleDetail" component={ExampleDetailScreen} />
          </>
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </Suspense>
  );
}
