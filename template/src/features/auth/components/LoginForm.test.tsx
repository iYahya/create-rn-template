import { screen } from '@testing-library/react-native';
import { LoginForm } from '@features/auth/components/LoginForm';
import { renderWithProviders } from '@tests/utils/testUtils';

it('shows login button', () => {
  renderWithProviders(<LoginForm />);
  expect(screen.getByTestId('login-button')).toBeTruthy();
});
