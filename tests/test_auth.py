from urllib.parse import parse_qs, urlparse

import pytest

from app.core.config import settings
from app.repositories.user_repository import UserRepository
from app.services.auth_service import AuthService

sent_account_emails: list[dict[str, str]] = []


@pytest.fixture(autouse=True)
def require_verification_for_auth_tests(monkeypatch):
    """These tests exercise the production verification workflow explicitly."""
    monkeypatch.setattr(settings, "REQUIRE_EMAIL_VERIFICATION", True)


@pytest.fixture(autouse=True)
def stub_email_delivery(monkeypatch):
    sent_account_emails.clear()

    async def fake_send_account_email(**kwargs):
        sent_account_emails.append(kwargs)

    monkeypatch.setattr("app.routers.auth.send_account_email", fake_send_account_email)


def _register(client, email="dana@example.com", password="strongpass123", full_name="Dana"):
    return client.post(
        "/api/v1/auth/register",
        json={"email": email, "password": password, "full_name": full_name},
    )


def _login(client, email="dana@example.com", password="strongpass123"):
    return client.post(
        "/api/v1/auth/login",
        data={"username": email, "password": password},
    )


def _latest_token():
    action_url = sent_account_emails[-1]["action_url"]
    return parse_qs(urlparse(action_url).query)["token"][0]


def _verify_last_registration(client):
    return client.post("/api/v1/auth/verify-email", json={"token": _latest_token()})


def test_register_success_requires_email_verification(client):
    response = _register(client)
    assert response.status_code == 201
    body = response.json()
    assert body["email"] == "dana@example.com"
    assert body["full_name"] == "Dana"
    assert body["is_active"] is True
    assert body["email_verified"] is False
    assert "hashed_password" not in body
    assert "password" not in body
    assert sent_account_emails[-1]["action_label"] == "تأكيد البريد الإلكتروني"


def test_unverified_user_cannot_login_then_verification_allows_login(client):
    _register(client)
    assert _login(client).status_code == 403
    verified = _verify_last_registration(client)
    assert verified.status_code == 200
    response = _login(client)
    assert response.status_code == 200
    assert response.json()["access_token"]


def test_verification_token_is_single_use(client):
    _register(client)
    token = _latest_token()
    assert client.post("/api/v1/auth/verify-email", json={"token": token}).status_code == 200
    assert client.post("/api/v1/auth/verify-email", json={"token": token}).status_code == 401


def test_register_duplicate_email_rejected(client):
    _register(client)
    response = _register(client)
    assert response.status_code == 409


def test_register_invalid_email_rejected(client):
    response = client.post(
        "/api/v1/auth/register",
        json={"email": "not-an-email", "password": "strongpass123", "full_name": "Dana"},
    )
    assert response.status_code == 422


def test_register_short_password_rejected(client):
    response = client.post(
        "/api/v1/auth/register",
        json={"email": "x@example.com", "password": "short", "full_name": "Dana"},
    )
    assert response.status_code == 422


def test_login_wrong_password_rejected(client):
    _register(client)
    _verify_last_registration(client)
    assert _login(client, password="wrongpassword").status_code == 401


def test_login_nonexistent_user_rejected(client):
    assert _login(client, email="ghost@example.com").status_code == 401


def test_current_user_with_valid_token(client):
    _register(client)
    _verify_last_registration(client)
    token = _login(client).json()["access_token"]
    response = client.get("/api/v1/users/me", headers={"Authorization": f"Bearer {token}"})
    assert response.status_code == 200
    assert response.json()["email"] == "dana@example.com"
    assert response.json()["email_verified"] is True


def test_password_reset_changes_password_and_token_is_single_use(client):
    _register(client)
    _verify_last_registration(client)
    requested = client.post("/api/v1/auth/forgot-password", json={"email": "dana@example.com"})
    assert requested.status_code == 200
    token = _latest_token()
    reset_body = {"token": token, "new_password": "newstrongpass123"}
    assert client.post("/api/v1/auth/reset-password", json=reset_body).status_code == 200
    assert client.post("/api/v1/auth/reset-password", json=reset_body).status_code == 401
    assert _login(client, password="newstrongpass123").status_code == 200


def test_current_user_without_token_rejected(client):
    assert client.get("/api/v1/users/me").status_code == 401


def test_current_user_with_invalid_token_rejected(client):
    response = client.get("/api/v1/users/me", headers={"Authorization": "Bearer garbage.token.here"})
    assert response.status_code == 401


def test_unverified_user_token_cannot_access_protected_endpoint(client, db_session):
    _register(client, email="unverified@example.com")
    user = UserRepository(db_session).get_by_email("unverified@example.com")
    token = AuthService(db_session).create_token_for_user(user)
    response = client.get(
        "/api/v1/users/me", headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 403


def test_email_failure_is_not_fatal_outside_production(client, monkeypatch):
    async def broken_delivery(**kwargs):
        raise RuntimeError("RESEND_API_KEY is missing")

    monkeypatch.setattr("app.routers.auth.send_account_email", broken_delivery)
    monkeypatch.setattr(settings, "ENVIRONMENT", "test")
    response = _register(client, email="nodevemail@example.com")
    assert response.status_code == 201


def test_email_failure_is_fatal_in_production(client, monkeypatch):
    async def broken_delivery(**kwargs):
        raise RuntimeError("RESEND_API_KEY is missing")

    monkeypatch.setattr("app.routers.auth.send_account_email", broken_delivery)
    monkeypatch.setattr(settings, "ENVIRONMENT", "production")
    response = _register(client, email="prodemail@example.com")
    assert response.status_code == 503
