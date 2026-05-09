export const queryKeys = {
  example: {
    all: () => ['example'] as const,
    list: () => ['example', 'list'] as const,
  },
  auth: {
    user: () => ['auth', 'user'] as const,
  },
} as const;
