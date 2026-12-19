import { Navigate, Outlet, useLocation } from "react-router-dom";
import { FullPageLoader } from "../../components/ui/Feedback";
import { useAuth } from "./useAuth";

export function ProtectedRoute() {
  const { status, sessionError, logout } = useAuth();
  const location = useLocation();

  if (status === "unauthenticated") {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (status === "loading") {
    return <FullPageLoader message="Checking your session..." />;
  }

  if (status === "error") {
    return (
      <main className="centered-page">
        <div className="card auth-card">
          <p className="eyebrow">Session error</p>
          <h1>Could not load your account</h1>
          <p className="error">{sessionError}</p>
          <button type="button" className="btn btn-primary" onClick={logout}>
            Back to login
          </button>
        </div>
      </main>
    );
  }

  return <Outlet />;
}
