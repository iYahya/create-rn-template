import { screen } from '@testing-library/react-native';
import LoginScreen from '@features/auth/screens/LoginScreen';
import { renderWithProviders } from '@tests/utils/testUtils';

it('renders login title', () => {
  renderWithProviders(<LoginScreen />);
  expect(screen.getAllByText('Login').length).toBeGreaterThanOrEqual(1);
});
