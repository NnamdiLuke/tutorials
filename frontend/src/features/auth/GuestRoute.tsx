import { Navigate, Outlet } from "react-router-dom";
import { FullPageLoader } from "../../components/ui/Feedback";
import { useAuth } from "./useAuth";

export function GuestRoute() {
  const { status } = useAuth();

  if (status === "loading") {
    return <FullPageLoader message="Checking your session..." />;
  }

  if (status === "authenticated") {
    return <Navigate to="/app" replace />;
  }

  return <Outlet />;
}
