import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../features/auth/useAuth";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "nav-link active" : "nav-link";

export default function AppLayout() {
  const { user, logout } = useAuth();
  if (!user) return null;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            T
          </span>
          <div>
            <p className="brand-name">TaskFlow</p>
            <p className="brand-sub">TanStack Query + FastAPI</p>
          </div>
        </div>

        <nav className="nav" aria-label="Main navigation">
          <NavLink to="/app" end className={navLinkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/app/todos" className={navLinkClass}>
            Todos
          </NavLink>
          {user.role === "superuser" && (
            <NavLink to="/app/accounts" className={navLinkClass}>
              Accounts
            </NavLink>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="user-card">
            <span className="avatar" aria-hidden="true">
              {user.email.charAt(0).toUpperCase()}
            </span>
            <div className="user-meta">
              <span className="user-email">{user.email}</span>
              <span className={`badge role ${user.role}`}>{user.role}</span>
            </div>
          </div>
          <button type="button" className="btn btn-ghost btn-block" onClick={logout}>
            Log out
          </button>
        </div>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
