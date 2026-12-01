"""Auth integration: verification required, issued tokens cannot bypass the gate."""

from urllib.parse import parse_qs, urlparse

from app.core.config import settings
from app.repositories.user_repository import UserRepository
from app.services.auth_service import AuthService

sent_emails: list[dict[str, str]] = []


def _capture_email(monkeypatch):
    sent_emails.clear()

    async def fake_send(**kwargs):
        sent_emails.append(kwargs)

    monkeypatch.setattr("app.routers.auth.send_account_email", fake_send)


def test_unverified_user_cannot_use_a_freshly_issued_token(client, db_session, monkeypatch):
    monkeypatch.setattr(settings, "REQUIRE_EMAIL_VERIFICATION", True)
    _capture_email(monkeypatch)

    registered = client.post(
        "/api/v1/auth/register",
        json={
            "email": "auth-gate@example.com",
            "password": "strongpass123",
            "full_name": "Auth Gate",
        },
    )
    assert registered.status_code == 201
    assert registered.json()["email_verified"] is False

    user = UserRepository(db_session).get_by_email("auth-gate@example.com")
    token = AuthService(db_session).create_token_for_user(user)
    forbidden = client.get(
        "/api/v1/users/me", headers={"Authorization": f"Bearer {token}"}
    )
    assert forbidden.status_code == 403

    raw_token = parse_qs(urlparse(sent_emails[-1]["action_url"]).query)["token"][0]
    assert client.post("/api/v1/auth/verify-email", json={"token": raw_token}).status_code == 200
    assert (
        client.get("/api/v1/users/me", headers={"Authorization": f"Bearer {token}"}).status_code
        == 200
    )
