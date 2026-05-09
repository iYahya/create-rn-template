// SECURITY: Never log sensitive data. Silent in production.
const isDev = process.env.EXPO_PUBLIC_APP_ENV !== 'production';

export const logger = {
  log: (...args: unknown[]) => isDev && console.log('[LOG]', ...args),
  warn: (...args: unknown[]) => isDev && console.warn('[WARN]', ...args),
  error: (...args: unknown[]) => isDev && console.error('[ERROR]', ...args),
};
