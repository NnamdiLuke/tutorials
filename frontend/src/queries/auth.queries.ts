import { useCallback } from "react";
import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { LoginCredentials, RegisterPayload } from "../schemas/auth.schema";
import { getCurrentUser, login, register } from "../services/auth.service";
import { useAuthStore } from "../stores/auth.store";

export const authKeys = {
  all: ["auth"] as const,
  me: () => ["auth", "me"] as const,
};

export function currentUserQueryOptions(enabled: boolean) {
  return queryOptions({
    queryKey: authKeys.me(),
    queryFn: getCurrentUser,
    enabled,
    retry: false,
  });
}

export function useCurrentUser(options: { enabled?: boolean } = {}) {
  const { enabled = true } = options;
  return useQuery(currentUserQueryOptions(enabled));
}

export function useLogin() {
  const setSessionToken = useAuthStore((state) => state.login);

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => login(credentials),
    onSuccess: (accessToken) => {
      setSessionToken(accessToken);
    },
  });
}

export function useRegister() {
  const setSessionToken = useAuthStore((state) => state.login);

  return useMutation({
    mutationFn: async (payload: RegisterPayload) => {
      // 1. Create the account, 2. log in with the same credentials.
      await register(payload);
      return login(payload);
    },
    onSuccess: (accessToken) => {
      setSessionToken(accessToken);
    },
  });
}

/**
 * Logout is client-side only: the backend has no logout/revocation endpoint.
 * Clears the token/session in Zustand and clears the TanStack Query cache.
 */
export function useLogout() {
  const queryClient = useQueryClient();
  const logout = useAuthStore((state) => state.logout);

  return useCallback(() => {
    logout();
    queryClient.clear();
  }, [logout, queryClient]);
}
