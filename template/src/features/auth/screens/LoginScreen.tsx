import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LoginForm } from '@features/auth/components/LoginForm';
import { ThemeToggleButton } from '@shared/theme/components/ThemeToggleButton';
import { useThemedStyles } from '@shared/theme/hooks/useThemedStyles';

export default function LoginScreen(): React.JSX.Element {
  const themedStyles = useThemedStyles((c) =>
    StyleSheet.create({
      safe: { flex: 1, backgroundColor: c.background },
      container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
        paddingTop: 40,
        paddingBottom: 24,
        gap: 16,
      },
      header: {
        position: 'absolute',
        top: 8,
        right: 20,
        zIndex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-end',
      },
      heading: { fontSize: 28, fontWeight: '700', color: c.text, marginBottom: 4 },
    }),
  );

  return (
    <SafeAreaView style={themedStyles.safe} edges={['top', 'left', 'right']}>
      <View style={themedStyles.header}>
        <ThemeToggleButton testID="login-theme-toggle" />
      </View>
      <View style={themedStyles.container}>
        <Text style={themedStyles.heading}>Login</Text>
        <LoginForm />
      </View>
    </SafeAreaView>
  );
}
