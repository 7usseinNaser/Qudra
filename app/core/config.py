from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings, loaded from environment variables / .env file.

    Nothing here is hardcoded per spec section 10 (security principles):
    all secrets and connection info come from the environment.
    """

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    # App
    PROJECT_NAME: str = "QUDRA Backend"
    API_V1_PREFIX: str = "/api/v1"
    ENVIRONMENT: str = "development"

    # Database
    DATABASE_URL: str = (
        "postgresql+psycopg://qudra:qudra@localhost:5432/qudra"
    )

    # Email verification. Enforced by default; local/test setups can explicitly
    # opt out via REQUIRE_EMAIL_VERIFICATION=false.
    REQUIRE_EMAIL_VERIFICATION: bool = True

    # Evidence submitted by its owner must be reviewed. Local/test suites can
    # explicitly opt in to self-verification to exercise scoring flows.
    ALLOW_SELF_VERIFIED_EVIDENCE: bool = False

    # Mock AI providers are only allowed when explicitly enabled for tests or
    # local development. Production must use a configured real provider.
    ALLOW_MOCK_AI: bool = False

    # JWT
    JWT_SECRET_KEY: str
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24  # 24h

    # Public frontend URL and allowlisted browser origins (comma-separated).
    FRONTEND_BASE_URL: str = "http://localhost:5173"
    ALLOWED_ORIGINS: str = "http://localhost:5173,http://127.0.0.1:5173,https://qudra-platform.pages.dev"

    # Optional integrations. Never store these in source control.
    RESEND_API_KEY: str | None = None
    MAIL_FROM: str = "QUDRA <onboarding@resend.dev>"
    GEMINI_API_KEY: str | None = None
    GEMINI_MODEL: str = "gemini-3.8-flash"

    # Google Identity Services (ID token flow). Set the same web client ID in
    # the frontend (VITE_GOOGLE_CLIENT_ID) and here.
    GOOGLE_CLIENT_ID: str | None = None

    # Local/demo convenience: when no email provider is configured and the
    # environment is not production, new accounts are verified immediately so
    # the MVP can be exercised without Resend. Production always fails closed
    # and requires real email delivery + verification.
    DEV_AUTO_VERIFY_EMAILS: bool = True


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
