"""Google ID-token login tests.

Token verification is monkeypatched so the suite never needs live Google
credentials or network access. The verification module itself is covered
separately for configuration failures.
"""

import pytest

from app.core.config import settings
from app.core.exceptions import InvalidGoogleTokenError
from app.db.models.user import User
from app.services.google_auth import GoogleIdentity

VALID_CREDENTIAL = "google-id-token-" + "x" * 32


def _identity(
    *,
    email: str = "google.user@example.com",
    subject: str = "google-subject-123",
    full_name: str = "Google User",
    email_verified: bool = True,
) -> GoogleIdentity:
    return GoogleIdentity(
        subject=subject,
        email=email,
        full_name=full_name,
        email_verified=email_verified,
    )


def _patch_identity(monkeypatch, identity: GoogleIdentity) -> None:
    monkeypatch.setattr(
        "app.services.auth_service.verify_google_id_token",
        lambda credential: identity,
    )


def _register(client, email="google.user@example.com", password="strongpass123"):
    return client.post(
        "/api/v1/auth/register",
        json={"email": email, "password": password, "full_name": "Existing User"},
    )


def _google_login(client, credential: str = VALID_CREDENTIAL):
    return client.post("/api/v1/auth/google", json={"credential": credential})


def _me(client, token: str):
    return client.get("/api/v1/users/me", headers={"Authorization": f"Bearer {token}"})


def test_google_login_creates_verified_account_and_token_works(client, db_session, monkeypatch):
    _patch_identity(monkeypatch, _identity())

    response = _google_login(client)

    assert response.status_code == 200
    token = response.json()["access_token"]
    assert token

    me = _me(client, token)
    assert me.status_code == 200
    assert me.json()["email"] == "google.user@example.com"
    assert me.json()["email_verified"] is True

    db_session.expire_all()
    users = db_session.query(User).all()
    assert len(users) == 1
    assert users[0].google_sub == "google-subject-123"
    assert users[0].email_verified is True


def test_google_login_reuses_existing_google_account(client, db_session, monkeypatch):
    _patch_identity(monkeypatch, _identity())

    first = _google_login(client)
    second = _google_login(client)

    assert first.status_code == 200
    assert second.status_code == 200
    db_session.expire_all()
    assert db_session.query(User).count() == 1


def test_google_login_links_existing_email_account_without_duplicate(client, db_session, monkeypatch):
    registered = _register(client)
    assert registered.status_code == 201
    registered_id = registered.json()["id"]

    _patch_identity(monkeypatch, _identity(email="GOOGLE.USER@example.com"))
    response = _google_login(client)

    assert response.status_code == 200
    me = _me(client, response.json()["access_token"])
    assert me.status_code == 200
    assert me.json()["id"] == registered_id
    assert me.json()["email_verified"] is True

    db_session.expire_all()
    users = db_session.query(User).all()
    assert len(users) == 1
    assert users[0].google_sub == "google-subject-123"


def test_google_login_marks_existing_unverified_account_verified(client, db_session, monkeypatch):
    registered = _register(client)
    assert registered.status_code == 201
    db_session.expire_all()
    user = db_session.query(User).one()
    user.email_verified = False
    db_session.commit()

    _patch_identity(monkeypatch, _identity())
    response = _google_login(client)

    assert response.status_code == 200
    db_session.expire_all()
    assert db_session.query(User).one().email_verified is True


def test_google_login_rejects_unverified_google_email(client, db_session, monkeypatch):
    _patch_identity(monkeypatch, _identity(email_verified=False))

    response = _google_login(client)

    assert response.status_code == 401
    db_session.expire_all()
    assert db_session.query(User).count() == 0


def test_google_login_rejects_invalid_token(client, monkeypatch):
    def reject(credential):
        raise InvalidGoogleTokenError()

    monkeypatch.setattr("app.services.auth_service.verify_google_id_token", reject)

    response = _google_login(client)

    assert response.status_code == 401
    assert "detail" in response.json()


def test_google_login_rejects_conflicting_subject_for_same_email(client, db_session, monkeypatch):
    registered = _register(client)
    assert registered.status_code == 201

    db_session.expire_all()
    user = db_session.query(User).one()
    user.google_sub = "a-different-google-subject"
    db_session.commit()

    _patch_identity(monkeypatch, _identity(subject="google-subject-123"))
    response = _google_login(client)

    assert response.status_code == 409
    db_session.expire_all()
    users = db_session.query(User).all()
    assert len(users) == 1
    assert users[0].google_sub == "a-different-google-subject"


def test_google_login_rejects_inactive_account(client, db_session, monkeypatch):
    registered = _register(client)
    assert registered.status_code == 201

    db_session.expire_all()
    user = db_session.query(User).one()
    user.is_active = False
    db_session.commit()

    _patch_identity(monkeypatch, _identity())
    response = _google_login(client)

    assert response.status_code == 403


def test_google_login_returns_503_when_client_id_is_not_configured(client, monkeypatch):
    monkeypatch.setattr(settings, "GOOGLE_CLIENT_ID", None)

    response = _google_login(client)

    assert response.status_code == 503
    assert "Google" in response.json()["detail"]


def test_google_login_validates_payload(client):
    assert client.post("/api/v1/auth/google", json={}).status_code == 422
    assert client.post("/api/v1/auth/google", json={"credential": "short"}).status_code == 422


def test_google_login_is_available_on_api_alias(client, monkeypatch):
    _patch_identity(monkeypatch, _identity())

    response = client.post("/api/auth/google", json={"credential": VALID_CREDENTIAL})

    assert response.status_code == 200
