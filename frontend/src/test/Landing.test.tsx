import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { server } from "./server";
import { API, normalUser, renderApp } from "./utils";

describe("landing page", () => {
  it("renders the hero, preview, features, workflow, benefits, CTA, and footer", () => {
    renderApp(["/"]);

    expect(
      screen.getByRole("heading", { name: "Take Control of Your Day. Get More Done." }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Organize your tasks, focus on what matters and turn your daily goals/),
    ).toBeInTheDocument();

    expect(screen.getByRole("heading", { name: "Your whole day, at a glance" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Everything you need to stay in flow" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "From busy to focused in three steps" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Your Next Productive Day Starts Here." })).toBeInTheDocument();

    for (const feature of [
      "Task Management",
      "Stay Organized",
      "Track Progress",
      "Priority Management",
      "Simple Workflow",
      "Access Anywhere",
    ]) {
      expect(screen.getByRole("heading", { name: feature })).toBeInTheDocument();
    }

    for (const step of ["Create Your Account", "Organize Your Tasks", "Get Things Done"]) {
      expect(screen.getByRole("heading", { name: step })).toBeInTheDocument();
    }

    expect(screen.getByText(/© \d{4} TaskFlow\. All rights reserved\./)).toBeInTheDocument();
  });

  it("links navigation and CTAs to authentication for guests", () => {
    renderApp(["/"]);

    const header = screen.getByRole("banner");
    expect(within(header).getByRole("link", { name: "Login" })).toHaveAttribute("href", "/login");
    expect(within(header).getByRole("link", { name: "Get Started" })).toHaveAttribute(
      "href",
      "/register",
    );

    const nav = screen.getByRole("navigation", { name: "Landing navigation" });
    expect(within(nav).getByRole("link", { name: "Features" })).toHaveAttribute("href", "#features");

    const hero = screen.getByRole("region", { name: /Take Control of Your Day/ });
    expect(within(hero).getByRole("link", { name: "Get Started" })).toHaveAttribute(
      "href",
      "/register",
    );
    expect(within(hero).getByRole("link", { name: "Explore Features" })).toHaveAttribute(
      "href",
      "#features",
    );

    expect(screen.getByRole("link", { name: "Continue" })).toHaveAttribute("href", "/login");
  });

  it("sends authenticated users straight to the app from the landing CTAs", async () => {
    localStorage.setItem("todo_token", "valid-token");
    server.use(http.get(`${API}/auth/me`, () => HttpResponse.json(normalUser)));

    renderApp(["/"]);

    const header = screen.getByRole("banner");
    await waitFor(() =>
      expect(within(header).getByRole("link", { name: "Get Started" })).toHaveAttribute(
        "href",
        "/app",
      ),
    );

    const continueLinks = screen.getAllByRole("link", { name: "Continue" });
    expect(continueLinks.length).toBeGreaterThan(0);
    for (const link of continueLinks) {
      expect(link).toHaveAttribute("href", "/app");
    }
  });

  it("opens and closes the mobile menu", async () => {
    const user = userEvent.setup();
    renderApp(["/"]);

    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const mobileNav = screen.getByRole("navigation", { name: "Mobile navigation" });
    expect(within(mobileNav).getByRole("link", { name: "Features" })).toBeInTheDocument();

    await user.click(within(mobileNav).getByRole("link", { name: "Features" }));
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).not.toBeInTheDocument();
  });

  it("navigates from the landing page to the existing login page", async () => {
    const user = userEvent.setup();
    renderApp(["/"]);

    const header = screen.getByRole("banner");
    await user.click(within(header).getByRole("link", { name: "Login" }));

    expect(screen.getByRole("heading", { name: "Log in" })).toBeInTheDocument();
  });

  it("redirects unauthenticated users from /app to login", () => {
    renderApp(["/app"]);
    expect(screen.getByRole("heading", { name: "Log in" })).toBeInTheDocument();
  });
});
