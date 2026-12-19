import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="auth-page">
      <div className="auth-container">
        <div className="auth-brand">
          <span className="brand-mark" aria-hidden="true">
            T
          </span>
          <div>
            <p className="brand-name">TaskFlow</p>
            <p className="brand-sub">TanStack Query + FastAPI</p>
          </div>
        </div>
        {children}
      </div>
    </main>
  );
}
