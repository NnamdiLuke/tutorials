# TanStack Query Todo app (React + FastAPI)

This repo now contains:
- `frontend/` — React + TanStack Query frontend (Axios + Zod validated API layer).
- `backend/` — FastAPI + SQLAlchemy + Alembic API with JWT auth, CRUD todos, and a superuser role.

## Quick start

Backend (terminal 1): see [`backend/README.md`](./backend/README.md).

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

Frontend (terminal 2):

```powershell
cd frontend
npm install
npm run dev      # http://localhost:5173
```

The seeded superuser is `admin@example.com` / `admin12345` (can view all accounts).
Register a normal user to see owner-scoped todos.

## Frontend structure

```
frontend/src/
├── api/
│   ├── axios.ts          # shared Axios instance, token helpers, 401 handling, error messages
│   └── crud.factory.ts   # generic getAll/getById/create/update/delete factory
├── schemas/
│   ├── auth.schema.ts    # login/register/user/token Zod schemas + inferred types
│   └── todo.schema.ts    # todo entity/create/update Zod schemas + inferred types
├── services/
│   ├── auth.service.ts   # login, register, getCurrentUser
│   ├── todo.service.ts   # todo CRUD via the CRUD factory
│   └── accounts.service.ts # superuser GET /users
├── queries/
│   ├── auth.queries.ts   # auth keys + useCurrentUser/useLogin/useRegister/useLogout
│   ├── todo.queries.ts   # todo keys + useTodos/useTodo/useCreateTodo/useUpdateTodo/useDeleteTodo
│   └── accounts.queries.ts # account keys + useAccounts
├── stores/
│   └── auth.store.ts     # Zustand auth store (token, session expired, login/logout)
├── app/                  # App root and React Router route definitions
├── components/
│   ├── layout/           # AppLayout (sidebar shell), AuthLayout
│   └── ui/               # PageHeader, StatCard, Feedback
├── features/
│   ├── auth/             # useAuth hook, AuthSessionSync, guards, AuthForm
│   ├── landing/          # SaaS landing page sections and components
│   ├── todos/            # TodoList
│   └── accounts/         # AccountsTable
├── pages/                # Landing, Login, Register, Dashboard, Todos, Accounts, NotFound
├── styles/               # design tokens, app styles, landing styles
└── test/                 # Vitest + Testing Library + MSW
```

Routes: `/` (public landing page), `/login`, `/register`, `/app` (Dashboard), `/app/todos`, `/app/accounts` (superuser only).

### Learning map

1. `frontend/src/api/axios.ts` — shared Axios instance + token helpers + error messages.
2. `frontend/src/api/crud.factory.ts` — reusable generic CRUD client bound to `/todos`.
3. `frontend/src/schemas/*.schema.ts` — Zod schemas (runtime validation + inferred TS types).
4. `frontend/src/services/*.service.ts` — all HTTP calls for auth, todos, and accounts.
5. `frontend/src/queries/*.queries.ts` — TanStack Query keys, queryOptions, queries, and mutations.
6. `frontend/src/stores/auth.store.ts` + `features/auth/useAuth.ts` — Zustand auth state combined with `useCurrentUser`.
7. `frontend/src/features/auth/ProtectedRoute.tsx` — redirects unauthenticated users to `/login`.
8. `frontend/src/features/auth/AuthForm.tsx` — uses `useLogin`/`useRegister` (auto-login).
9. `frontend/src/app/routes.tsx` — page routes with guest/protected/role guards.

### TanStack Query in one paragraph

- `useQuery` = read data (GET). It caches the result under `queryKey`.
- `useMutation` = change data (POST/PATCH/DELETE). `mutationFn` makes the request, `onSuccess` runs when it works, and `.mutate(...)` triggers it.
- `queryClient.invalidateQueries({ queryKey: ["todos"] })` (via `todo.queries.ts`) = "this cache is old, fetch it again".

## Tests

Backend (pytest, isolated temp SQLite database):

```powershell
cd backend
pip install -r requirements-dev.txt
.\.venv\Scripts\python -m pytest -q
```

Frontend (Vitest + Testing Library + MSW):

```powershell
cd frontend
npm test
npm run lint
npm run build
```

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
