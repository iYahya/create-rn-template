import { ConfigContext, ExpoConfig } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: process.env.EXPO_PUBLIC_APP_NAME ?? 'RN Template',
  slug: process.env.EXPO_PUBLIC_APP_SLUG ?? 'rn-template',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/logo.png',
  splash: {
    image: './assets/images/logo.png',
    resizeMode: 'contain',
    backgroundColor: '#ffffff',
  },
  ios: {
    supportsTablet: false,
    bundleIdentifier: process.env.IOS_APP_IDENTIFIER ?? 'com.rntemplate.app',
  },
  android: {
    package: process.env.ANDROID_PACKAGE_NAME ?? 'com.rntemplate.app',
    adaptiveIcon: {
      foregroundImage: './assets/images/logo.png',
      backgroundColor: '#ffffff',
    },
    blockedPermissions: [
      'android.permission.CAMERA',
      'android.permission.RECORD_AUDIO',
    ],
  },
  extra: {
    apiUrl: process.env.EXPO_PUBLIC_API_URL,
    appEnv: process.env.EXPO_PUBLIC_APP_ENV ?? 'development',
    sentryDsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
    eas: { projectId: process.env.EAS_PROJECT_ID },
  },
  plugins: ['expo-secure-store', 'expo-font'],
});
