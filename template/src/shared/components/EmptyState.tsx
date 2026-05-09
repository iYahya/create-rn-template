import React from 'react';
import { Text, View } from 'react-native';

export const EmptyState = ({ title }: { title: string }): React.JSX.Element => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text>{title}</Text>
  </View>
);
