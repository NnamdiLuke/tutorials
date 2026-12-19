import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { setUnauthorizedHandler } from "../../api/axios";
import { useAuthStore } from "../../stores/auth.store";

/**
 * Connects the Axios 401 interceptor to Zustand and TanStack Query.
 * Renders nothing; mounted once at the app root.
 */
export function AuthSessionSync() {
  const queryClient = useQueryClient();

  useEffect(() => {
    setUnauthorizedHandler(() => {
      useAuthStore.getState().expireSession();
      queryClient.clear();
    });
    return () => setUnauthorizedHandler(null);
  }, [queryClient]);

  return null;
}
