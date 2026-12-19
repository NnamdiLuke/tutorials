import { Link } from "react-router-dom";
import { useAuth } from "../features/auth/useAuth";

export default function NotFoundPage() {
  const { status } = useAuth();
  const homePath = status === "authenticated" ? "/" : "/login";

  return (
    <main className="centered-page">
      <div className="card empty-state">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="hint">The page you're looking for doesn't exist or has moved.</p>
        <Link className="btn btn-primary" to={homePath}>
          {status === "authenticated" ? "Back to dashboard" : "Go to login"}
        </Link>
      </div>
    </main>
  );
}
