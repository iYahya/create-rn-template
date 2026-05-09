import type { Config } from 'jest';
import path from 'path';

// Full Expo preset object (not the string `preset: 'jest-expo'`) so we can extend `transform`.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const expoPreset = require('jest-expo/jest-preset') as Config;

const babelJestEntry = expoPreset.transform?.['\\.[jt]sx?$'];
const mjsBabelOpts =
  Array.isArray(babelJestEntry) && babelJestEntry[0] === 'babel-jest' && babelJestEntry[1]
    ? (babelJestEntry[1] as Record<string, unknown>)
    : {
        caller: { name: 'metro', bundler: 'metro', platform: 'ios' },
        configFile: path.resolve(__dirname, 'babel.config.js'),
      };

const config: Config = {
  ...expoPreset,
  setupFiles: [...(Array.isArray(expoPreset.setupFiles) ? expoPreset.setupFiles : []), '<rootDir>/src/__tests__/nitroFetchMock.ts'],
  setupFilesAfterEnv: ['<rootDir>/src/__tests__/setup.ts'],
  testMatch: [
    '**/__tests__/**/*.test.ts',
    '**/__tests__/**/*.test.tsx',
    '**/src/**/*.test.ts',
    '**/src/**/*.test.tsx',
  ],
  moduleNameMapper: {
    ...(typeof expoPreset.moduleNameMapper === 'object' && expoPreset.moduleNameMapper
      ? expoPreset.moduleNameMapper
      : {}),
    // Resolve MSW to built CJS so Jest does not follow `package.json` → TypeScript `src/`.
    '^msw$': '<rootDir>/node_modules/msw/lib/core/index.js',
    '^msw/node$': '<rootDir>/node_modules/msw/lib/node/index.js',
  },
  transform: {
    ...(typeof expoPreset.transform === 'object' && expoPreset.transform ? expoPreset.transform : {}),
    // MSW → rettime ships pure `.mjs`; default Jest transform only matches `.[jt]sx?$`.
    '^.+\\.mjs$': ['babel-jest', mjsBabelOpts],
  },
  transformIgnorePatterns: [
    '/node_modules/(?!(.pnpm|react-native|@react-native|@react-native-community|expo|@expo|@expo-google-fonts|react-navigation|@react-navigation|@sentry/react-native|native-base|msw|@mswjs|rettime|until-async|@open-draft|immer|zustand))',
    '/node_modules/react-native-reanimated/plugin/',
  ],
};

export default config;
