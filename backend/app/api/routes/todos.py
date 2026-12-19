from fastapi import APIRouter, Depends, HTTPException, Response, status
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.db.session import get_db
from app.models.todo import Todo
from app.models.user import User
from app.schemas.todo import TodoCreate, TodoRead, TodoUpdate

router = APIRouter(prefix="/todos", tags=["todos"])


def _get_todo_for_user(todo_id: int, db: Session, user: User) -> Todo:
    """
    Fetch a todo that belongs to the current user.

    We filter by BOTH id and owner_id. This prevents an IDOR bug where a user
    could read/update/delete someone else's todo by guessing its id.
    """
    todo = db.query(Todo).filter(Todo.id == todo_id, Todo.owner_id == user.id).first()
    if todo is None:
        # 404 (not 403) avoids leaking whether another user's todo exists.
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Todo not found")
    return todo


@router.get("", response_model=list[TodoRead])
def list_todos(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> list[Todo]:
    """List todos for the logged-in user only."""
    return (
        db.query(Todo)
        .filter(Todo.owner_id == current_user.id)
        .order_by(Todo.id.desc())
        .all()
    )


@router.post("", response_model=TodoRead, status_code=status.HTTP_201_CREATED)
def create_todo(
    todo_in: TodoCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> Todo:
    """Create a todo owned by the logged-in user."""
    todo = Todo(title=todo_in.title, owner_id=current_user.id)
    db.add(todo)
    db.commit()
    db.refresh(todo)
    return todo


@router.get("/{todo_id}", response_model=TodoRead)
def get_todo(
    todo_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> Todo:
    """Get a single todo (must belong to the logged-in user)."""
    return _get_todo_for_user(todo_id, db, current_user)


@router.patch("/{todo_id}", response_model=TodoRead)
def update_todo(
    todo_id: int,
    todo_in: TodoUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> Todo:
    """
    Partially update a todo.

    Only fields provided by the client are changed (PATCH semantics).
    """
    todo = _get_todo_for_user(todo_id, db, current_user)

    # `exclude_unset=True` means "only fields the client actually sent".
    updates = todo_in.model_dump(exclude_unset=True)
    for field, value in updates.items():
        setattr(todo, field, value)

    db.commit()
    db.refresh(todo)
    return todo


@router.delete("/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_todo(
    todo_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> Response:
    """Delete a todo (must belong to the logged-in user)."""
    todo = _get_todo_for_user(todo_id, db, current_user)
    db.delete(todo)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
