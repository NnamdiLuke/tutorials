import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { server } from "./server";
import { API, normalUser, renderApp, superuser } from "./utils";

const loginRoute = `${API}/auth/login`;

function loginSucceeds(accessToken = "test-token") {
  return http.post(loginRoute, () =>
    HttpResponse.json({ access_token: accessToken, token_type: "bearer" }),
  );
}

describe("authentication flow", () => {
  it("logs in and shows the dashboard for a normal user", async () => {
    const user = userEvent.setup();
    server.use(
      loginSucceeds("abc"),
      http.get(`${API}/auth/me`, () => HttpResponse.json(normalUser)),
      http.get(`${API}/todos`, () => HttpResponse.json([])),
    );

    renderApp();
    expect(screen.getByRole("heading", { name: "Log in" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Log in" }));

    expect(await screen.findByText("My todos")).toBeInTheDocument();
    expect(screen.getByText(normalUser.email)).toBeInTheDocument();
    expect(await screen.findByText("No todos yet — add your first one.")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Accounts" })).not.toBeInTheDocument();
    expect(screen.queryByText("All accounts (superuser)")).not.toBeInTheDocument();
    expect(localStorage.getItem("todo_token")).toBe("abc");
  });

  it("shows an error and stays on the login form for wrong credentials", async () => {
    const user = userEvent.setup();
    server.use(
      http.post(loginRoute, () =>
        HttpResponse.json({ detail: "Incorrect email or password" }, { status: 401 }),
      ),
    );

    renderApp();
    await user.click(screen.getByRole("button", { name: "Log in" }));

    expect(await screen.findByText("Incorrect email or password")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Log in" })).toBeInTheDocument();
    expect(localStorage.getItem("todo_token")).toBeNull();
  });

  it("shows a friendly error when the backend cannot be reached", async () => {
    const user = userEvent.setup();
    server.use(http.post(loginRoute, () => HttpResponse.error()));

    renderApp();
    await user.click(screen.getByRole("button", { name: "Log in" }));

    expect(await screen.findByText(/Cannot reach the API/)).toBeInTheDocument();
    expect(localStorage.getItem("todo_token")).toBeNull();
  });

  it("shows the accounts table for a superuser", async () => {
    const user = userEvent.setup();
    server.use(
      loginSucceeds(),
      http.get(`${API}/auth/me`, () => HttpResponse.json(superuser)),
      http.get(`${API}/todos`, () => HttpResponse.json([])),
      http.get(`${API}/users`, () => HttpResponse.json([superuser, normalUser])),
    );

    renderApp();
    await user.click(screen.getByRole("button", { name: "Log in" }));

    expect(await screen.findByText("My todos")).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: "Accounts" }));

    expect(await screen.findByText("All accounts (superuser)")).toBeInTheDocument();
    const table = await screen.findByRole("table");
    expect(within(table).getByText(normalUser.email)).toBeInTheDocument();
    expect(within(table).getByText(superuser.email)).toBeInTheDocument();
  });

  it("registers a new account and logs in automatically", async () => {
    const user = userEvent.setup();
    let registeredEmail = "";
    let loginCalls = 0;

    server.use(
      http.post(`${API}/auth/register`, async ({ request }) => {
        const body = (await request.json()) as { email: string; password: string };
        registeredEmail = body.email;
        return HttpResponse.json(
          { id: 3, email: body.email, role: "user", created_at: "2026-01-01T00:00:00Z" },
          { status: 201 },
        );
      }),
      http.post(loginRoute, async ({ request }) => {
        loginCalls += 1;
        const form = new URLSearchParams(await request.text());
        expect(form.get("username")).toBe("new@example.com");
        expect(form.get("password")).toBe("secret123");
        return HttpResponse.json({ access_token: "new-token", token_type: "bearer" });
      }),
      http.get(`${API}/auth/me`, () =>
        HttpResponse.json({
          id: 3,
          email: "new@example.com",
          role: "user",
          created_at: "2026-01-01T00:00:00Z",
        }),
      ),
      http.get(`${API}/todos`, () => HttpResponse.json([])),
    );

    renderApp();
    await user.click(screen.getByRole("link", { name: "Create one" }));

    const emailInput = screen.getByLabelText("Email");
    const passwordInput = screen.getByLabelText("Password");
    await user.clear(emailInput);
    await user.type(emailInput, "new@example.com");
    await user.clear(passwordInput);
    await user.type(passwordInput, "secret123");
    await user.click(screen.getByRole("button", { name: "Register" }));

    expect(await screen.findByText("new@example.com")).toBeInTheDocument();
    expect(screen.getByText("My todos")).toBeInTheDocument();
    expect(registeredEmail).toBe("new@example.com");
    expect(loginCalls).toBe(1);
    expect(localStorage.getItem("todo_token")).toBe("new-token");
  });

  it("returns to login with a message when the stored token is rejected", async () => {
    localStorage.setItem("todo_token", "stale-token");
    server.use(
      http.get(`${API}/auth/me`, () =>
        HttpResponse.json({ detail: "Could not validate credentials" }, { status: 401 }),
      ),
    );

    renderApp();

    expect(await screen.findByText("Your session expired. Please log in again.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Log in" })).toBeInTheDocument();
    expect(localStorage.getItem("todo_token")).toBeNull();
  });

  it("logs out and clears the stored token", async () => {
    const user = userEvent.setup();
    localStorage.setItem("todo_token", "valid-token");
    server.use(
      http.get(`${API}/auth/me`, () => HttpResponse.json(normalUser)),
      http.get(`${API}/todos`, () => HttpResponse.json([])),
    );

    renderApp();
    expect(await screen.findByText("My todos")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Log out" }));

    expect(await screen.findByRole("heading", { name: "Log in" })).toBeInTheDocument();
    expect(localStorage.getItem("todo_token")).toBeNull();
  });
});

describe("todo CRUD", () => {
  it("adds, toggles, and deletes todos", async () => {
    const user = userEvent.setup();
    localStorage.setItem("todo_token", "valid-token");

    let todos = [
      {
        id: 1,
        title: "Learn TanStack Query",
        completed: false,
        owner_id: 2,
        created_at: "2026-01-01T00:00:00Z",
      },
    ];
    let postedTitle = "";

    server.use(
      http.get(`${API}/auth/me`, () => HttpResponse.json(normalUser)),
      http.get(`${API}/todos`, () => HttpResponse.json(todos)),
      http.post(`${API}/todos`, async ({ request }) => {
        const body = (await request.json()) as { title: string };
        postedTitle = body.title;
        const created = {
          id: 2,
          title: body.title,
          completed: false,
          owner_id: 2,
          created_at: "2026-01-01T00:00:00Z",
        };
        todos = [created, ...todos];
        return HttpResponse.json(created, { status: 201 });
      }),
      http.patch(`${API}/todos/:id`, async ({ request, params }) => {
        const body = (await request.json()) as { completed: boolean };
        const id = Number(params.id);
        todos = todos.map((todo) =>
          todo.id === id ? { ...todo, completed: body.completed } : todo,
        );
        return HttpResponse.json(todos.find((todo) => todo.id === id));
      }),
      http.delete(`${API}/todos/:id`, ({ params }) => {
        const id = Number(params.id);
        todos = todos.filter((todo) => todo.id !== id);
        return new HttpResponse(null, { status: 204 });
      }),
    );

    renderApp();
    expect(await screen.findByText("Learn TanStack Query")).toBeInTheDocument();

    // CREATE
    await user.type(screen.getByLabelText("New todo"), "Write tests");
    await user.click(screen.getByRole("button", { name: "Add todo" }));
    expect(await screen.findByText("Write tests")).toBeInTheDocument();
    expect(postedTitle).toBe("Write tests");

    // UPDATE (toggle completed)
    const checkbox = screen.getByLabelText("Mark Learn TanStack Query complete");
    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    await waitFor(() => expect(checkbox).toBeChecked());

    // DELETE
    const row = screen.getByText("Write tests").closest("li");
    expect(row).not.toBeNull();
    await user.click(within(row as HTMLElement).getByRole("button", { name: "Delete" }));
    await waitFor(() => expect(screen.queryByText("Write tests")).not.toBeInTheDocument());
    expect(screen.getByText("Learn TanStack Query")).toBeInTheDocument();
  });
});
