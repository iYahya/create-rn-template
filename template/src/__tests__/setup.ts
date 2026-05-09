import '@testing-library/jest-native/extend-expect';
import { server } from '@tests/mocks/server';
import { QueryClient } from '@tanstack/react-query';

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));
jest.mock('expo-secure-store', () => ({ setItemAsync: jest.fn(), getItemAsync: jest.fn(), deleteItemAsync: jest.fn() }));
jest.mock('@expo/vector-icons', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    Ionicons: ({ name }: { name?: string }) => React.createElement(Text, { testID: 'mock-ionicon' }, name ?? ''),
  };
});
export const createTestQueryClient = () => new QueryClient({ defaultOptions: { queries: { retry: false } } });
