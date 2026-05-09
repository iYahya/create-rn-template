import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { AppLoading } from '@shared/components/AppLoading/AppLoading';
import { AppText } from '@shared/components/AppText/AppText';
import { useResponsive } from '@shared/responsive/hooks/useResponsive';
import { useThemedStyles } from '@shared/theme/hooks/useThemedStyles';

export type AppFlashListProps<T> = {
  data: T[];
  renderItem: ({ item, index }: { item: T; index: number }) => React.ReactNode;
  keyExtractor: (item: T, index: number) => string;
  estimatedItemSize: number;
  isLoading?: boolean;
  isEmpty?: boolean;
  emptyComponent?: React.ReactNode;
  loadingComponent?: React.ReactNode;
  headerComponent?: React.JSX.Element;
  footerComponent?: React.JSX.Element;
  onEndReached?: () => void;
  onEndReachedThreshold?: number;
  refreshing?: boolean;
  onRefresh?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function AppFlashList<T>({
  data,
  renderItem,
  keyExtractor,
  estimatedItemSize,
  isLoading = false,
  isEmpty = false,
  emptyComponent,
  loadingComponent,
  headerComponent,
  footerComponent,
  onEndReached,
  onEndReachedThreshold,
  refreshing,
  onRefresh,
  style,
}: AppFlashListProps<T>): React.JSX.Element {
  const { rs, spacing } = useResponsive();
  void estimatedItemSize;
  const themedStyles = useThemedStyles(() =>
    StyleSheet.create({
      empty: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: rs(spacing.xl),
      },
      loading: {
        padding: rs(spacing.md),
      },
    }),
  );

  if (isLoading) {
    return (
      <View style={[themedStyles.loading, style]}>{loadingComponent ?? <AppLoading variant="skeleton" size="md" />}</View>
    );
  }

  if (isEmpty) {
    return (
      <View style={[themedStyles.empty, style]}>
        {emptyComponent ?? (
          <AppText variant="body" color="textMuted" align="center">
            No items found
          </AppText>
        )}
      </View>
    );
  }

  return (
    <FlashList
      data={data}
      renderItem={({ item, index }): React.JSX.Element => <>{renderItem({ item, index })}</>}
      keyExtractor={keyExtractor}
      ListHeaderComponent={headerComponent}
      ListFooterComponent={footerComponent}
      onEndReached={onEndReached}
      onEndReachedThreshold={onEndReachedThreshold}
      refreshing={refreshing}
      onRefresh={onRefresh}
      contentContainerStyle={style as ViewStyle}
      accessibilityRole="list"
    />
  );
}
