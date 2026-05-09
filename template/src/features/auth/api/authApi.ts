import type { LoginPayload, User } from '@features/auth/types';

export const authApi = {
  async login(payload: LoginPayload): Promise<{ token: string; user: User }> {
    return {
      token: `mock-jwt-${Date.now()}`,
      user: { id: '1', email: payload.email },
    };
  },
};
