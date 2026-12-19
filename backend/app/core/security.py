from datetime import datetime, timedelta, timezone

from jose import JWTError, jwt
from passlib.context import CryptContext

from app.core.config import settings

# passlib handles password hashing. We use bcrypt, a slow hash designed for passwords.
# "Slow" is good here: it makes brute-force attacks much harder.
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def hash_password(password: str) -> str:
    """Turn a plain password into a safe hash for storage."""
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Check a login password against the stored hash."""
    return pwd_context.verify(plain_password, hashed_password)


def create_access_token(subject: str, expires_delta: timedelta | None = None) -> str:
    """
    Create a signed JWT access token.

    - `sub` (subject) identifies the user (we store the user id as a string).
    - `exp` is the expiry time; expired tokens are rejected during decode.
    - The token is signed with SECRET_KEY so the server can trust it later.
    """
    expire = datetime.now(timezone.utc) + (
        expires_delta or timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    to_encode = {"sub": subject, "exp": expire}
    return jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)


def decode_access_token(token: str) -> str | None:
    """
    Decode and validate a JWT. Returns the subject (user id) or None if invalid.

    We return None instead of raising so the caller can decide how to respond
    (our auth dependency turns this into a 401).
    """
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        subject: str | None = payload.get("sub")
        return subject
    except JWTError:
        # Covers bad signature, expired token, malformed token, etc.
        return None
