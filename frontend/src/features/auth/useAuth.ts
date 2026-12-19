import { getErrorMessage } from "../../api/axios";
import { useCurrentUser, useLogout } from "../../queries/auth.queries";
import type { User } from "../../schemas/auth.schema";
import { useAuthStore } from "../../stores/auth.store";

export type AuthStatus = "unauthenticated" | "loading" | "authenticated" | "error";

export type AuthState = {
  token: string | null;
  user: User | null;
  status: AuthStatus;
  sessionExpired: boolean;
  sessionError: string | null;
  login: (token: string) => void;
  logout: () => void;
};

/**
 * Combines the Zustand auth store with the current-user TanStack Query.
 */
export function useAuth(): AuthState {
  const token = useAuthStore((state) => state.token);
  const sessionExpired = useAuthStore((state) => state.sessionExpired);
  const login = useAuthStore((state) => state.login);
  const logout = useLogout();

  const meQuery = useCurrentUser({ enabled: Boolean(token) });

  let status: AuthStatus;
  if (!token) {
    status = "unauthenticated";
  } else if (meQuery.isPending) {
    status = "loading";
  } else if (meQuery.isError) {
    status = "error";
  } else {
    status = "authenticated";
  }

  return {
    token,
    user: meQuery.data ?? null,
    status,
    sessionExpired,
    sessionError: meQuery.isError ? getErrorMessage(meQuery.error) : null,
    login,
    logout,
  };
}
