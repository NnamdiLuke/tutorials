def test_todo_crud_lifecycle(client, auth_headers):
    headers = auth_headers("todos@test.com")

    assert client.get("/todos", headers=headers).json() == []

    created = client.post("/todos", json={"title": "First todo"}, headers=headers)
    assert created.status_code == 201
    todo = created.json()
    assert todo["title"] == "First todo"
    assert todo["completed"] is False
    todo_id = todo["id"]

    listed = client.get("/todos", headers=headers)
    assert listed.status_code == 200
    assert [item["id"] for item in listed.json()] == [todo_id]

    single = client.get(f"/todos/{todo_id}", headers=headers)
    assert single.status_code == 200
    assert single.json()["title"] == "First todo"

    toggled = client.patch(
        f"/todos/{todo_id}", json={"completed": True}, headers=headers
    )
    assert toggled.status_code == 200
    assert toggled.json()["completed"] is True
    assert toggled.json()["title"] == "First todo"

    renamed = client.patch(f"/todos/{todo_id}", json={"title": "Renamed"}, headers=headers)
    assert renamed.status_code == 200
    assert renamed.json()["title"] == "Renamed"
    assert renamed.json()["completed"] is True

    deleted = client.delete(f"/todos/{todo_id}", headers=headers)
    assert deleted.status_code == 204
    assert client.get(f"/todos/{todo_id}", headers=headers).status_code == 404


def test_todo_routes_require_authentication(client):
    assert client.get("/todos").status_code == 401
    assert client.post("/todos", json={"title": "No auth"}).status_code == 401
    assert client.get("/todos/1").status_code == 401
    assert client.patch("/todos/1", json={"completed": True}).status_code == 401
    assert client.delete("/todos/1").status_code == 401


def test_todos_are_isolated_per_user(client, auth_headers):
    alice = auth_headers("alice@test.com")
    bob = auth_headers("bob@test.com")

    todo = client.post("/todos", json={"title": "Alice secret"}, headers=alice).json()
    todo_id = todo["id"]

    # Bob cannot see Alice's todo in his list.
    assert client.get("/todos", headers=bob).json() == []

    # Bob cannot read, update, or delete Alice's todo.
    assert client.get(f"/todos/{todo_id}", headers=bob).status_code == 404
    assert (
        client.patch(f"/todos/{todo_id}", json={"completed": True}, headers=bob).status_code
        == 404
    )
    assert client.delete(f"/todos/{todo_id}", headers=bob).status_code == 404

    # Alice's todo is still there and unchanged.
    still_there = client.get(f"/todos/{todo_id}", headers=alice)
    assert still_there.status_code == 200
    assert still_there.json()["completed"] is False


def test_todo_validation(client, auth_headers):
    headers = auth_headers("validation@test.com")

    assert client.post("/todos", json={"title": ""}, headers=headers).status_code == 422
    assert client.post("/todos", json={}, headers=headers).status_code == 422
