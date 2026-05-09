import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { ExampleDetailScreenProps } from '@shared/navigation/types';
import { useExampleStore } from '@features/example/store/exampleStore';
import { useThemedStyles } from '@shared/theme/hooks/useThemedStyles';

export default function ExampleDetailScreen({ route }: ExampleDetailScreenProps): React.JSX.Element {
  const { t } = useTranslation('example');
  const { itemId, title } = route.params;
  const setLastOpened = useExampleStore((s) => s.setLastOpenedItemId);

  React.useEffect(() => {
    setLastOpened(itemId);
  }, [itemId, setLastOpened]);

  const themedStyles = useThemedStyles((c) =>
    StyleSheet.create({
      container: {
        flex: 1,
        backgroundColor: c.background,
        padding: 20,
        gap: 12,
      },
      title: { fontSize: 22, fontWeight: '700', color: c.text },
      meta: { fontSize: 15, color: c.textMuted },
    }),
  );

  return (
    <View style={themedStyles.container}>
      <Text style={themedStyles.title}>{title}</Text>
      <Text style={themedStyles.meta}>
        {t('detail.idLabel')} {itemId}
      </Text>
    </View>
  );
}
