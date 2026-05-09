import React from 'react';
import { ActivityIndicator, Button, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { useExampleItems } from '@features/example/hooks/useExampleItems';
import type { ExampleItem } from '@features/example/types';
import type { RootStackParamList } from '@shared/navigation/types';
import { useThemedStyles } from '@shared/theme/hooks/useThemedStyles';

type HomeNav = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen(): React.JSX.Element {
  const { t } = useTranslation('example');
  const navigation = useNavigation<HomeNav>();
  const { data, isPending, isError, refetch } = useExampleItems();

  const themedStyles = useThemedStyles((c) =>
    StyleSheet.create({
      container: {
        flex: 1,
        backgroundColor: c.background,
        paddingHorizontal: 20,
        paddingTop: 8,
      },
      title: { fontSize: 24, fontWeight: '700', color: c.text, marginBottom: 12 },
      center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
      muted: { color: c.textMuted },
      row: {
        paddingVertical: 14,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: c.border,
      },
      rowTitle: { fontSize: 16, color: c.text, fontWeight: '600' },
    }),
  );

  const renderItem = ({ item }: { item: ExampleItem }) => (
    <Pressable
      style={themedStyles.row}
      onPress={() =>
        navigation.navigate('ExampleDetail', { itemId: item.id, title: item.title })
      }
      accessibilityRole="button"
      accessibilityLabel={item.title}
    >
      <Text style={themedStyles.rowTitle}>{item.title}</Text>
    </Pressable>
  );

  if (isPending) {
    return (
      <View style={[themedStyles.container, themedStyles.center]} testID="home-loading">
        <ActivityIndicator />
        <Text style={themedStyles.muted}>{t('home.loading')}</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={[themedStyles.container, themedStyles.center]}>
        <Text style={themedStyles.muted}>{t('home.error')}</Text>
        <Button title={t('home.retry')} onPress={() => void refetch()} />
      </View>
    );
  }

  return (
    <View style={themedStyles.container}>
      <Text style={themedStyles.title}>{t('home.title')}</Text>
      <FlatList
        testID="home-list"
        data={data ?? []}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        accessibilityLabel={t('home.listA11y')}
      />
    </View>
  );
}
