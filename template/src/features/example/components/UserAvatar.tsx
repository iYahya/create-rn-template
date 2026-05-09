import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useThemeColors } from '@shared/theme/hooks/useThemeColors';

type UserAvatarProps = {
  email: string;
};

function initialsFromEmail(email: string): string {
  const local = email.split('@')[0] ?? email;
  const parts = local.split(/[._-]/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0]![0] ?? ''}${parts[1]![0] ?? ''}`.toUpperCase();
  }
  return (local.slice(0, 2) || '??').toUpperCase();
}

export function UserAvatar({ email }: UserAvatarProps): React.JSX.Element {
  const colors = useThemeColors();
  const initials = useMemo(() => initialsFromEmail(email), [email]);

  return (
    <View
      style={[
        styles.circle,
        { backgroundColor: colors.secondary, borderColor: colors.border },
      ]}
      accessibilityRole="image"
      accessibilityLabel={`Avatar for ${email}`}
    >
      <Text style={[styles.text, { color: colors.primary }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { fontSize: 28, fontWeight: '700' },
});
