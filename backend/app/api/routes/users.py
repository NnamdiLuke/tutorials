from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_current_superuser
from app.db.session import get_db
from app.models.user import User
from app.schemas.user import UserRead

router = APIRouter(prefix="/users", tags=["users"])


@router.get("", response_model=list[UserRead])
def list_users(
    db: Session = Depends(get_db),
    # This dependency enforces "superuser only". Regular users get a 403.
    _admin: User = Depends(get_current_superuser),
) -> list[User]:
    """List all user accounts. Superuser-only."""
    return db.query(User).order_by(User.id.asc()).all()
