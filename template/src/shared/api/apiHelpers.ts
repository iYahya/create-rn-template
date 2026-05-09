import type { ApiError } from '@shared/types/api.types';

export const normalizeApiError = (error: unknown): ApiError => {
  if (typeof error === 'object' && error !== null) {
    const maybeMessage = (error as { message?: unknown }).message;
    return {
      message: typeof maybeMessage === 'string' ? maybeMessage : 'Something went wrong',
    };
  }
  return { message: 'Something went wrong' };
};
