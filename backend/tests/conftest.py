import os
import tempfile
from pathlib import Path

import pytest

# IMPORTANT: set env vars BEFORE importing the app, because settings are read at import time.
# This makes tests use their own temporary database instead of backend/todo.db.
_TEST_DB = Path(tempfile.gettempdir()) / f"todo_api_test_{os.getpid()}.db"
_TEST_DB.unlink(missing_ok=True)
os.environ["DATABASE_URL"] = f"sqlite:///{_TEST_DB.as_posix()}"
os.environ["SECRET_KEY"] = "test-secret-key"
os.environ["ACCESS_TOKEN_EXPIRE_MINUTES"] = "60"
os.environ["SUPERUSER_EMAIL"] = "admin@test.com"
os.environ["SUPERUSER_PASSWORD"] = "adminpass123"

from fastapi.testclient import TestClient  # noqa: E402

import app.models.todo  # noqa: E402,F401
import app.models.user  # noqa: E402,F401
from app.db.base import Base  # noqa: E402
from app.db.session import engine  # noqa: E402
from app.main import app  # noqa: E402


@pytest.fixture()
def client():
    """Fresh database + app for every test (startup creates the superuser)."""
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    with TestClient(app) as test_client:
        yield test_client


@pytest.fixture()
def admin_headers(client):
    """Authorization headers for the seeded superuser."""
    response = client.post(
        "/auth/login",
        data={"username": "admin@test.com", "password": "adminpass123"},
    )
    assert response.status_code == 200
    return {"Authorization": f"Bearer {response.json()['access_token']}"}


@pytest.fixture()
def auth_headers(client):
    """Factory that registers a normal user and returns their auth headers."""

    def make(email: str = "user@test.com", password: str = "secret123"):
        registered = client.post(
            "/auth/register", json={"email": email, "password": password}
        )
        assert registered.status_code == 201, registered.text
        logged_in = client.post(
            "/auth/login", data={"username": email, "password": password}
        )
        assert logged_in.status_code == 200, logged_in.text
        return {"Authorization": f"Bearer {logged_in.json()['access_token']}"}

    return make
