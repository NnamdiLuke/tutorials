from logging.config import fileConfig

from alembic import context
from sqlalchemy import engine_from_config, pool

from app.core.config import settings
from app.db.base import Base
# Import model modules so their tables are registered on Base.metadata.
# (This lives here instead of base.py to avoid circular imports.)
import app.models.user  # noqa: F401
import app.models.todo  # noqa: F401

# Alembic Config object (gives access to values in alembic.ini).
config = context.config

# Logging setup from alembic.ini.
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# Override the DB URL with the one from our app settings (env/.env).
# Escape '%' because configparser uses it for interpolation.
config.set_main_option("sqlalchemy.url", settings.DATABASE_URL.replace("%", "%%"))

# This is what Alembic compares against the DB when autogenerating migrations.
target_metadata = Base.metadata


def run_migrations_offline() -> None:
    """Generate SQL scripts without connecting to the DB."""
    context.configure(
        url=config.get_main_option("sqlalchemy.url"),
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
        compare_type=True,
    )
    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    """Run migrations against the actual database."""
    connectable = engine_from_config(
        config.get_section(config.config_ini_section, {}),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    with connectable.connect() as connection:
        context.configure(
            connection=connection,
            target_metadata=target_metadata,
            # compare_type helps detect column type changes on autogenerate.
            compare_type=True,
        )
        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
