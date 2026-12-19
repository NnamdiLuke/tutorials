import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll } from "vitest";
import { setUnauthorizedHandler } from "../api/axios";
import { useAuthStore } from "../stores/auth.store";
import { server } from "./server";

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));

afterEach(() => {
  cleanup();
  server.resetHandlers();
  localStorage.clear();
  setUnauthorizedHandler(null);
  useAuthStore.setState({ token: null, sessionExpired: false });
});

afterAll(() => server.close());
