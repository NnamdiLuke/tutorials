from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.core.config import settings

# SQLite needs `check_same_thread=False` because FastAPI may use the same
# connection across threads during a request. Other DBs don't need this arg.
connect_args = {"check_same_thread": False} if settings.DATABASE_URL.startswith("sqlite") else {}

engine = create_engine(
    settings.DATABASE_URL,
    connect_args=connect_args,
    # echo=True is handy while learning: it prints SQL statements to the console.
    echo=False,
)

# SessionLocal is a "factory" that creates a new DB session when called.
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def get_db():
    """
    FastAPI dependency that provides a DB session per request.

    `yield` gives the session to the route, then the `finally` block makes sure
    it is closed even if an error happens. This prevents connection leaks.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
