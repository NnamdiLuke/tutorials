from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class TodoCreate(BaseModel):
    """Data the client sends to create a todo."""

    title: str = Field(min_length=1, max_length=255)


class TodoUpdate(BaseModel):
    """
    Data the client sends to update a todo.

    Both fields are optional so the client can send a partial update (PATCH).
    """

    title: str | None = Field(default=None, min_length=1, max_length=255)
    completed: bool | None = None


class TodoRead(BaseModel):
    """Data we return for a todo."""

    id: int
    title: str
    completed: bool
    owner_id: int
    created_at: datetime

    # Allows Pydantic to read data directly from SQLAlchemy model instances.
    model_config = ConfigDict(from_attributes=True)
