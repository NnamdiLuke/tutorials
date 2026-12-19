import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    environmentOptions: {
      // Use the same origin as the API so jsdom doesn't send CORS preflights.
      jsdom: { url: "http://localhost:8000" },
    },
    setupFiles: "./src/test/setup.ts",
  },
});
