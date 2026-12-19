import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getErrorMessage } from "../../api/axios";
import { useLogin, useRegister } from "../../queries/auth.queries";
import { useAuth } from "./useAuth";

type AuthFormProps = {
  mode: "login" | "register";
};

type LocationState = { from?: string } | null;

export default function AuthForm({ mode }: AuthFormProps) {
  const { sessionExpired } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("admin12345");

  const redirectAfterLogin = () => {
    const state = location.state as LocationState;
    navigate(state?.from ?? "/app", { replace: true });
  };

  const loginMutation = useLogin();
  const registerMutation = useRegister();
  const active = mode === "login" ? loginMutation : registerMutation;

  const error = active.error ? getErrorMessage(active.error) : null;
  const message =
    mode === "login" && sessionExpired ? "Your session expired. Please log in again." : null;

  return (
    <div className="auth-card">
      <div className="auth-card-header">
        <p className="eyebrow">{mode === "login" ? "Welcome back" : "Get started"}</p>
        <h1>{mode === "login" ? "Log in" : "Create account"}</h1>
        <p className="hint">
          {mode === "login"
            ? "Sign in to manage your tasks."
            : "Create an account to start tracking your todos."}
        </p>
      </div>

      {mode === "login" && (
        <p className="notice">
          Seeded superuser: <code>admin@example.com</code> / <code>admin12345</code>
        </p>
      )}

      {message && <p className="notice notice-warning">{message}</p>}

      <form
        className="auth-form"
        onSubmit={(event) => {
          event.preventDefault();
          const credentials = { email, password };
          if (mode === "login") {
            loginMutation.mutate(credentials, { onSuccess: redirectAfterLogin });
          } else {
            registerMutation.mutate(credentials, { onSuccess: redirectAfterLogin });
          }
        }}
      >
        <label className="field">
          Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        </label>
        <label className="field">
          Password
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            minLength={6}
            required
          />
        </label>
        <button type="submit" className="btn btn-primary btn-block" disabled={active.isPending}>
          {active.isPending ? "Please wait..." : mode === "login" ? "Log in" : "Register"}
        </button>
      </form>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <p className="auth-switch">
        {mode === "login" ? (
          <>
            Don't have an account? <Link to="/register">Create one</Link>
          </>
        ) : (
          <>
            Already have an account? <Link to="/login">Log in</Link>
          </>
        )}
      </p>
    </div>
  );
}
