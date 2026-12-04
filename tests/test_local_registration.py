"""Local registration fallback behavior.

The MVP must be usable locally without Resend, while production keeps the real
verification requirement and fails closed when email delivery is unavailable.
"""

from app.core.config import settings


def _register(client, email="local.user@example.com", password="strongpass123"):
    return client.post(
        "/api/v1/auth/register",
        json={"email": email, "password": password, "full_name": "Local User"},
    )


def _login(client, email="local.user@example.com", password="strongpass123"):
    return client.post(
        "/api/v1/auth/login",
        data={"username": email, "password": password},
    )


def test_registration_auto_verifies_locally_without_email_provider(client, monkeypatch):
    monkeypatch.setattr(settings, "ENVIRONMENT", "development")
    monkeypatch.setattr(settings, "RESEND_API_KEY", None)
    monkeypatch.setattr(settings, "DEV_AUTO_VERIFY_EMAILS", True)

    registered = _register(client)

    assert registered.status_code == 201
    assert registered.json()["email_verified"] is True
    assert _login(client).status_code == 200


def test_registration_fails_closed_in_production_without_email_provider(client, monkeypatch):
    monkeypatch.setattr(settings, "ENVIRONMENT", "production")
    monkeypatch.setattr(settings, "RESEND_API_KEY", None)
    monkeypatch.setattr(settings, "DEV_AUTO_VERIFY_EMAILS", True)

    response = _register(client, email="prod.user@example.com")

    assert response.status_code == 503
    assert _login(client, email="prod.user@example.com").status_code == 403


def test_registration_fails_closed_when_local_fallback_is_disabled(client, monkeypatch):
    monkeypatch.setattr(settings, "ENVIRONMENT", "development")
    monkeypatch.setattr(settings, "RESEND_API_KEY", None)
    monkeypatch.setattr(settings, "DEV_AUTO_VERIFY_EMAILS", False)

    response = _register(client, email="no.fallback@example.com")

    assert response.status_code == 503
