import { useAuthStore } from '@features/auth/store/useAuthStore';
describe('useAuthStore', () => {
  afterEach(() => {
    useAuthStore.setState({ user: null, token: null });
  });

  it('has correct initial state', () => {
    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.token).toBeNull();
  });

  it('login sets user and token', async () => {
    await useAuthStore.getState().login({ email: 'demo@test.com', password: 'password123' });
    const state = useAuthStore.getState();
    expect(state.user?.email).toBe('demo@test.com');
    expect(state.token).toContain('mock-jwt-');
  });

  it('logout clears state', async () => {
    await useAuthStore.getState().login({ email: 'demo@test.com', password: 'password123' });
    await useAuthStore.getState().logout();
    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.token).toBeNull();
  });
});
