import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { User } from "../../schemas/auth.schema";
import { useAuth } from "./useAuth";

type RequireRoleProps = {
  role: User["role"];
  children: ReactNode;
};

export function RequireRole({ role, children }: RequireRoleProps) {
  const { user } = useAuth();

  if (user?.role !== role) {
    return (
      <section className="page">
        <div className="card empty-state">
          <p className="eyebrow">403</p>
          <h1>Access denied</h1>
          <p className="hint">You don't have permission to view this page.</p>
          <Link className="btn btn-primary" to="/">
            Back to dashboard
          </Link>
        </div>
      </section>
    );
  }

  return <>{children}</>;
}
