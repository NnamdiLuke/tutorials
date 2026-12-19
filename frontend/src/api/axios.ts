import axios from "axios";

/**
 * One shared Axios instance for the whole app.
 *
 * - `baseURL` means services can write `api.get("/todos")` instead of a full URL.
 * - Interceptors attach the auth token and handle 401 responses in one place.
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
  headers: { "Content-Type": "application/json" },
});

const TOKEN_KEY = "todo_token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

/**
 * AuthSessionSync registers a handler here so the auth store can react when a token expires.
 * (Without this, the Axios interceptor could clear localStorage but React
 * wouldn't know that it needs to show the login screen again.)
 */
let unauthorizedHandler: (() => void) | null = null;

export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler;
}

// Attach the token to every request.
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If a request fails because the token is invalid/expired, clear it and notify AuthSessionSync.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const hadToken = Boolean(getToken());
    if (error.response?.status === 401 && hadToken) {
      clearToken();
      unauthorizedHandler?.();
    }
    return Promise.reject(error);
  },
);

/** Turn any error into a short message we can show in the UI. */
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return `Cannot reach the API at ${api.defaults.baseURL}. Is the backend running?`;
    }

    const detail = (error.response.data as { detail?: unknown } | undefined)?.detail;
    if (typeof detail === "string") return detail;

    // FastAPI validation errors (422) look like: [{ msg: "...", ... }]
    if (Array.isArray(detail)) {
      return detail
        .map((item) => (item && typeof item === "object" && "msg" in item ? String(item.msg) : ""))
        .filter(Boolean)
        .join(", ");
    }

    return error.message;
  }

  if (error instanceof Error) {
    // Zod throws a ZodError when the response doesn't match our schema.
    if (error.name === "ZodError") return "The server returned an unexpected response.";
    return error.message;
  }

  return "Something went wrong";
}
