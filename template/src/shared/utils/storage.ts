import * as SecureStore from 'expo-secure-store';
import { logger } from '@shared/utils/logger';

export const STORAGE_KEYS = {
  TOKEN: 'rntemplate.token',
  USER: 'rntemplate.user',
} as const;

export const storage = {
  // SECURITY: Store auth token only in SecureStore.
  async setItem(key: string, value: string): Promise<void> {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      logger.error('SecureStore setItem failed', error);
    }
  },
  async getItem(key: string): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      logger.error('SecureStore getItem failed', error);
      return null;
    }
  },
  async deleteItem(key: string): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      logger.error('SecureStore deleteItem failed', error);
    }
  },
};
