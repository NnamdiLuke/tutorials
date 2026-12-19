def test_superuser_can_list_all_accounts(client, admin_headers, auth_headers):
    auth_headers("learner@test.com")

    response = client.get("/users", headers=admin_headers)
    assert response.status_code == 200

    users = response.json()
    emails = {user["email"] for user in users}
    assert {"admin@test.com", "learner@test.com"} <= emails
    assert all("hashed_password" not in user for user in users)
    assert all(user["role"] in {"user", "superuser"} for user in users)


def test_normal_user_cannot_list_accounts(client, auth_headers):
    headers = auth_headers("learner@test.com")

    response = client.get("/users", headers=headers)
    assert response.status_code == 403
    assert response.json()["detail"] == "Superuser access required"


def test_users_requires_authentication(client):
    assert client.get("/users").status_code == 401
