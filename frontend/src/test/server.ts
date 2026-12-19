import { setupServer } from "msw/node";

// Tests add request handlers with `server.use(...)`.
export const server = setupServer();
