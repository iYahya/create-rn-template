import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@features/auth/store/authStore';
import { UserAvatar } from '@features/example/components/UserAvatar';
import { ThemeToggleButton } from '@shared/theme/components/ThemeToggleButton';
import { useThemedStyles } from '@shared/theme/hooks/useThemedStyles';

export default function SettingsScreen(): React.JSX.Element {
  const { t } = useTranslation('example');
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const themedStyles = useThemedStyles((c) =>
    StyleSheet.create({
      container: {
        flex: 1,
        backgroundColor: c.background,
        paddingHorizontal: 20,
        paddingTop: 8,
        gap: 16,
      },
      header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      },
      title: { fontSize: 24, fontWeight: '700', color: c.text },
      body: { alignItems: 'center', gap: 12, flex: 1, justifyContent: 'center' },
      email: { fontSize: 16, color: c.textMuted },
    }),
  );

  return (
    <View style={themedStyles.container}>
      <View style={themedStyles.header}>
        <Text style={themedStyles.title}>{t('settings.title')}</Text>
        <ThemeToggleButton testID="settings-theme-toggle" />
      </View>
      <View style={themedStyles.body}>
        <UserAvatar email={user?.email ?? 'Guest'} />
        <Text testID="settings-email" style={themedStyles.email}>
          {t('settings.email')}: {user?.email ?? 'Guest'}
        </Text>
        <Button testID="logout-button" title={t('settings.logout')} onPress={logout} />
      </View>
    </View>
  );
}
