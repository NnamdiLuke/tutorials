from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from app.core.security import decode_access_token
from app.db.session import get_db
from app.models.user import User

# This tells FastAPI where clients can obtain a token (used in /docs "Authorize").
# It also extracts the `Authorization: Bearer <token>` header for us.
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> User:
    """
    Dependency: resolve the currently authenticated user from the JWT.

    How it works:
    1. Read the bearer token from the request (oauth2_scheme).
    2. Decode/validate the token.
    3. Load the user from the database.
    4. Return the user, or raise 401 if anything is invalid.
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        # This header tells clients the auth scheme to use.
        headers={"WWW-Authenticate": "Bearer"},
    )

    subject = decode_access_token(token)
    if subject is None:
        raise credentials_exception

    # We stored the user id as the token subject.
    try:
        user_id = int(subject)
    except ValueError:
        raise credentials_exception

    user = db.query(User).filter(User.id == user_id).first()
    if user is None:
        raise credentials_exception

    return user


def get_current_superuser(current_user: User = Depends(get_current_user)) -> User:
    """
    Dependency: allow only superusers through.

    We reuse `get_current_user` (authentication) and add a role check
    (authorization). This is "defense in depth" on the backend even if the
    frontend hides the UI.
    """
    if current_user.role != "superuser":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Superuser access required",
        )
    return current_user
