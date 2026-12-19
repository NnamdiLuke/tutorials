from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from app.api.routes import auth, todos, users
from app.core.config import settings
from app.core.security import hash_password
from app.db.session import SessionLocal
from app.models.user import User


@asynccontextmanager
async def lifespan(_app: FastAPI):
    # NOTE: We do NOT auto-create tables here. Alembic migrations are the
    # source of truth for schema changes. Run: `alembic upgrade head`.
    ensure_superuser()
    yield


app = FastAPI(title="Todo API", version="1.0.0", lifespan=lifespan)

# CORS lets the Vite frontend (different origin/port) call this API from the browser.
# Without this, the browser would block requests.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_ORIGIN],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount route groups. Each router defines its own prefix (/auth, /todos, /users).
app.include_router(auth.router)
app.include_router(todos.router)
app.include_router(users.router)


def ensure_superuser() -> None:
    """
    Create the bootstrap superuser if it doesn't exist yet.

    This is a learning-friendly convenience so you can test the superuser role
    without manually editing the database. In real systems you'd use a proper
    admin provisioning flow.
    """
    db: Session = SessionLocal()
    try:
        existing = db.query(User).filter(User.email == settings.SUPERUSER_EMAIL).first()
        if existing:
            # If the account exists, make sure it has the superuser role.
            if existing.role != "superuser":
                existing.role = "superuser"
                db.commit()
            return

        superuser = User(
            email=settings.SUPERUSER_EMAIL,
            hashed_password=hash_password(settings.SUPERUSER_PASSWORD),
            role="superuser",
        )
        db.add(superuser)
        db.commit()
    except Exception:
        # If tables don't exist yet (migrations not run), skip silently.
        # Run `alembic upgrade head` then restart the server.
        db.rollback()
    finally:
        db.close()


@app.get("/")
def health() -> dict[str, str]:
    """Simple health check."""
    return {"status": "ok"}
