jest.mock('react-native-nitro-fetch', () => ({
  fetch: jest.fn(),
}));

jest.mock('react-native-device-info', () => ({
  __esModule: true,
  default: {
    isTablet: jest.fn(() => false),
  },
}));
