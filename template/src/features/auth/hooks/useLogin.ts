import { useState } from 'react';
import { useAuthStore } from '@features/auth/store/authStore';
import { loginSchema } from '@shared/utils/validators';

export const useLogin = () => {
  const login = useAuthStore((s) => s.login);
  const [error, setError] = useState<string | null>(null);

  const submit = async (email: string, password: string): Promise<void> => {
    // SECURITY: Validate user input before API/store action.
    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Invalid credentials');
      return;
    }
    setError(null);
    await login(parsed.data);
  };

  return { submit, error };
};
