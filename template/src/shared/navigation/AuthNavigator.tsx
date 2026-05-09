import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '@features/auth/screens/LoginScreen';
import type { RootStackParamList } from '@shared/navigation/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AuthNavigator = (): React.JSX.Element => (
  <Stack.Navigator>
    <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
  </Stack.Navigator>
);
