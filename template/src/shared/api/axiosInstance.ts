import { fetch } from 'react-native-nitro-fetch';
import { config } from '@shared/constants/config';
import { normalizeApiError } from '@shared/api/apiHelpers';
import { STORAGE_KEYS, storage } from '@shared/utils/storage';
import { useAuthStore } from '@features/auth/store/authStore';

let onUnauthorized: (() => void) | null = null;

export const registerUnauthorizedHandler = (handler: () => void): void => {
  onUnauthorized = handler;
};

type ApiResponse<T> = {
  data: T;
  status: number;
};

type RequestMethod = 'GET' | 'POST' | 'PATCH';

const request = async <T>(method: RequestMethod, path: string, body?: unknown): Promise<ApiResponse<T>> => {
  try {
    const token = await storage.getItem(STORAGE_KEYS.TOKEN);
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${config.apiUrl}${path}`, {
      method,
      headers,
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });

    if (response.status === 401) {
      await useAuthStore.getState().logout();
      onUnauthorized?.();
    }

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = (await response.json()) as T;
    return { data, status: response.status };
  } catch (error) {
    throw normalizeApiError(error);
  }
};

export const axiosInstance = {
  get: async <T>(path: string): Promise<ApiResponse<T>> => request<T>('GET', path),
  post: async <T>(path: string, payload: unknown): Promise<ApiResponse<T>> => request<T>('POST', path, payload),
  patch: async <T>(path: string, payload: unknown): Promise<ApiResponse<T>> => request<T>('PATCH', path, payload),
};
