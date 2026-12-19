from sqlalchemy.orm import DeclarativeBase


class Base(DeclarativeBase):
    """
    Base class for all SQLAlchemy models.

    Alembic's autogenerate compares the database to `Base.metadata`, so every
    model must inherit from this class to be detected.
    """

    pass


# NOTE: Models import Base from this file. To avoid circular imports, we do NOT
# import models here. Instead, tools that need all tables (e.g. Alembic's env.py)
# import each model module before reading `Base.metadata`.
