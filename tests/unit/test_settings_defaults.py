"""Default safety settings must fail closed unless explicitly opted in."""

from app.core.config import Settings


def test_security_flags_default_to_safe_values(monkeypatch):
    for name in (
        "REQUIRE_EMAIL_VERIFICATION",
        "ALLOW_SELF_VERIFIED_EVIDENCE",
        "ALLOW_MOCK_AI",
    ):
        monkeypatch.delenv(name, raising=False)

    settings = Settings(_env_file=None, JWT_SECRET_KEY="unit-test-secret")

    assert settings.REQUIRE_EMAIL_VERIFICATION is True
    assert settings.ALLOW_SELF_VERIFIED_EVIDENCE is False
    assert settings.ALLOW_MOCK_AI is False
