import React from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { useLogin } from '@features/auth/hooks/useLogin';
import { useThemeColors } from '@shared/theme/hooks/useThemeColors';
import { useThemedStyles } from '@shared/theme/hooks/useThemedStyles';

export const LoginForm = (): React.JSX.Element => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const { submit, error } = useLogin();
  const onPress = React.useCallback(() => submit(email, password), [email, password, submit]);
  const colors = useThemeColors();

  const themedStyles = useThemedStyles((c) =>
    StyleSheet.create({
      field: {
        borderWidth: 1,
        borderColor: c.border,
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 16,
        color: c.text,
        backgroundColor: c.surface,
      },
      error: { color: c.error, fontSize: 14 },
      form: { gap: 12 },
    }),
  );

  return (
    <View style={themedStyles.form}>
      <TextInput
        testID="login-email"
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        placeholderTextColor={colors.textMuted}
        autoCapitalize="none"
        style={themedStyles.field}
      />
      <TextInput
        testID="login-password"
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        placeholderTextColor={colors.textMuted}
        secureTextEntry
        style={themedStyles.field}
      />
      {error ? (
        <Text testID="login-error" style={themedStyles.error}>
          {error}
        </Text>
      ) : null}
      <Button testID="login-button" title="Login" onPress={onPress} />
    </View>
  );
};
