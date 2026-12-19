# FastAPI Todo backend

Small, heavily-commented backend for learning TanStack Query with a real API.

## Setup (from this `backend/` folder)

```powershell
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env      # optional: change SECRET_KEY and admin credentials
alembic upgrade head        # create users + todos tables
uvicorn app.main:app --reload --port 8000
```

Open <http://localhost:8000/docs> to try endpoints directly.

## Seeded superuser

On startup the app creates a superuser if it does not exist (from `.env`):
- email: `admin@example.com`
- password: `admin12345`

Registered accounts get the normal `user` role and only see their own todos.

## Endpoints

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/auth/register` | public | create account |
| POST | `/auth/login` | public | get JWT (form fields: `username` = email, `password`) |
| GET | `/auth/me` | logged in | current user + role |
| GET/POST | `/todos` | logged in | list/create my todos |
| GET/PATCH/DELETE | `/todos/{id}` | logged in | read/update/delete my todo |
| GET | `/users` | **superuser** | list every account |

## Tests

```powershell
pip install -r requirements-dev.txt
.\.venv\Scripts\python -m pytest -q
```

Tests use their own temporary SQLite database, so `todo.db` is never touched.

## Files worth reading in order

1. `app/models/user.py` and `app/models/todo.py` — SQLAlchemy tables.
2. `app/schemas/` — Pydantic request/response contracts (why no password in responses).
3. `app/api/deps.py` — authentication (who are you?) vs authorization (what may you do?).
4. `app/api/routes/auth.py` — register/login/me.
5. `app/api/routes/todos.py` — CRUD + owner scoping (prevents IDOR bugs).
6. `app/api/routes/users.py` — superuser-only route.
7. `alembic/env.py` — how Alembic discovers models for migrations.
