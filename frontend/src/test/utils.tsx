import { render } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MemoryRouter } from "react-router-dom";
import { getToken } from "../api/axios";
import { AppRoutes } from "../app/routes";
import { AuthSessionSync } from "../features/auth/AuthSessionSync";
import { useAuthStore } from "../stores/auth.store";

export const API = "http://localhost:8000";

export const normalUser = {
  id: 2,
  email: "learner@example.com",
  role: "user" as const,
  created_at: "2026-01-01T00:00:00Z",
};

export const superuser = {
  id: 1,
  email: "admin@example.com",
  role: "superuser" as const,
  created_at: "2026-01-01T00:00:00Z",
};

/** Render the whole app with a fresh QueryClient, router, and no retries (fast tests). */
export function renderApp(initialEntries: string[] = ["/app"]) {
  // Mimic a fresh app load hydrating the Zustand store from localStorage.
  useAuthStore.setState({ token: getToken(), sessionExpired: false });

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={initialEntries}>
        <AuthSessionSync />
        <AppRoutes />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}
