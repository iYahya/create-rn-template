import Constants from 'expo-constants';

type ExtraConfig = {
  apiUrl?: string;
  appEnv?: string;
  sentryDsn?: string;
};

const extra = (Constants.expoConfig?.extra ?? {}) as ExtraConfig;

export const config = {
  apiUrl: extra.apiUrl ?? 'https://jsonplaceholder.typicode.com',
  appEnv: extra.appEnv ?? 'development',
  sentryDsn: extra.sentryDsn ?? '',
};
