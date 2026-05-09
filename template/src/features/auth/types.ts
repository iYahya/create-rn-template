export type User = { id: string; email: string };
export type LoginPayload = { email: string; password: string };

// TS: Zustand store interface
export interface AuthState {
  user: User | null;
  token: string | null;
  login: (credentials: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
}
