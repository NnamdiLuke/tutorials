import { BrowserRouter } from "react-router-dom";
import { AuthSessionSync } from "./features/auth/AuthSessionSync";
import { AppRoutes } from "./routes/route";

export default function App() {
  return (
    <BrowserRouter>
      <AuthSessionSync />
      <AppRoutes />
    </BrowserRouter>
  );
}
