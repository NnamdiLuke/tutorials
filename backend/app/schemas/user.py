from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class UserCreate(BaseModel):
    """Data the client sends when registering a new account."""

    email: EmailStr
    # min_length gives a tiny bit of safety; real apps enforce stronger rules.
    password: str = Field(min_length=6, max_length=128)


class UserRead(BaseModel):
    """
    Data we return for a user.

    Notice: there is NO password/hash here. Never expose secrets in responses.
    """

    id: int
    email: EmailStr
    role: Literal["user", "superuser"]
    created_at: datetime

    # Allows Pydantic to build this schema from a SQLAlchemy model object.
    model_config = ConfigDict(from_attributes=True)


class Token(BaseModel):
    """Response shape for a successful login."""

    access_token: str
    token_type: str = "bearer"


class TokenPayload(BaseModel):
    """Shape of the data we expect inside a JWT (used for clarity)."""

    sub: str | None = None
