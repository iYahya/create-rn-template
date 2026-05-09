import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Login: undefined;
  MainTabs: undefined;
  ExampleDetail: { itemId: string; title: string };
};

export type MainTabParamList = {
  Home: undefined;
  Settings: undefined;
};


export type ExampleDetailScreenProps = NativeStackScreenProps<RootStackParamList, 'ExampleDetail'>;

