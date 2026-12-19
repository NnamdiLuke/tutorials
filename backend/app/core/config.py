from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """
    Central app configuration.

    Values are read from environment variables (and from backend/.env if present).
    This keeps secrets/config out of code and makes environments easy to switch.
    """

    # Database
    DATABASE_URL: str = "sqlite:///./todo.db"

    # JWT auth
    SECRET_KEY: str = "change-me-to-a-long-random-secret"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    # CORS (frontend dev server)
    FRONTEND_ORIGIN: str = "http://localhost:5173"

    # Optional bootstrap superuser (created on startup if missing)
    SUPERUSER_EMAIL: str = "admin@example.com"
    SUPERUSER_PASSWORD: str = "admin12345"

    # Tell pydantic-settings to read from a local .env file.
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")


# Single settings instance imported across the app.
settings = Settings()
