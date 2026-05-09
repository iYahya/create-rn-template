import { create } from 'zustand';
import type { AuthState, LoginPayload, User } from '@features/auth/types';
import { STORAGE_KEYS, storage } from '@shared/utils/storage';
import { queryClient } from '@shared/api/queryClient';

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  async login(credentials: LoginPayload) {
    const token = `mock-jwt-${Date.now()}`;
    const user: User = { id: '1', email: credentials.email };
    await storage.setItem(STORAGE_KEYS.TOKEN, token);
    await storage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    set({ token, user });
  },
  async logout() {
    // SECURITY: On logout clear secure storage and query cache.
    await storage.deleteItem(STORAGE_KEYS.TOKEN);
    await storage.deleteItem(STORAGE_KEYS.USER);
    queryClient.clear();
    set({ token: null, user: null });
  },
}));
