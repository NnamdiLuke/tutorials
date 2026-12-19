import { Route, Routes } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import { GuestRoute } from "../features/auth/GuestRoute";
import { ProtectedRoute } from "../features/auth/ProtectedRoute";
import { RequireRole } from "../features/auth/RequireRole";
import AccountsPage from "../app/protected/AccountsPage";
import DashboardPage from "../app/protected/DashboardPage";
import LandingPage from "../app/public/LandingPage";
import LoginPage from "../app/public/LoginPage";
import NotFoundPage from "../app/public/NotFoundPage";
import RegisterPage from "../app/public/RegisterPage";
import TodosPage from "../app/protected/TodosPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="todos" element={<TodosPage />} />
          <Route
            path="accounts"
            element={
              <RequireRole role="superuser">
                <AccountsPage />
              </RequireRole>
            }
          />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
