from datetime import timedelta

from app.core.security import create_access_token


def test_register_creates_normal_user_without_exposing_password(client):
    response = client.post(
        "/auth/register", json={"email": "new@test.com", "password": "secret123"}
    )

    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "new@test.com"
    assert data["role"] == "user"
    assert "password" not in data
    assert "hashed_password" not in data


def test_register_rejects_duplicate_email(client):
    first = client.post(
        "/auth/register", json={"email": "dup@test.com", "password": "secret123"}
    )
    assert first.status_code == 201

    second = client.post(
        "/auth/register", json={"email": "dup@test.com", "password": "secret123"}
    )
    assert second.status_code == 400
    assert second.json()["detail"] == "Email is already registered"


def test_register_validates_email_and_password(client):
    bad_email = client.post(
        "/auth/register", json={"email": "not-an-email", "password": "secret123"}
    )
    assert bad_email.status_code == 422

    short_password = client.post(
        "/auth/register", json={"email": "x@test.com", "password": "123"}
    )
    assert short_password.status_code == 422


def test_login_success_and_failures(client):
    client.post("/auth/register", json={"email": "login@test.com", "password": "secret123"})

    success = client.post(
        "/auth/login", data={"username": "login@test.com", "password": "secret123"}
    )
    assert success.status_code == 200
    body = success.json()
    assert body["token_type"] == "bearer"
    assert body["access_token"]

    wrong_password = client.post(
        "/auth/login", data={"username": "login@test.com", "password": "wrongpass"}
    )
    assert wrong_password.status_code == 401
    assert wrong_password.json()["detail"] == "Incorrect email or password"

    unknown_email = client.post(
        "/auth/login", data={"username": "nobody@test.com", "password": "secret123"}
    )
    assert unknown_email.status_code == 401
    assert unknown_email.json()["detail"] == "Incorrect email or password"


def test_me_returns_current_user_and_requires_valid_token(client, auth_headers):
    headers = auth_headers("me@test.com")

    response = client.get("/auth/me", headers=headers)
    assert response.status_code == 200
    assert response.json()["email"] == "me@test.com"
    assert response.json()["role"] == "user"

    assert client.get("/auth/me").status_code == 401
    assert client.get("/auth/me", headers={"Authorization": "Bearer bad"}).status_code == 401


def test_expired_token_is_rejected(client):
    registered = client.post(
        "/auth/register", json={"email": "expired@test.com", "password": "secret123"}
    )
    user_id = registered.json()["id"]
    expired_token = create_access_token(str(user_id), expires_delta=timedelta(seconds=-1))

    response = client.get(
        "/auth/me", headers={"Authorization": f"Bearer {expired_token}"}
    )
    assert response.status_code == 401
