"""Regression tests: evidence owners must not be able to verify their own evidence."""

from app.core.config import settings


def _auth_headers(client, email: str) -> dict[str, str]:
    client.post(
        "/api/v1/auth/register",
        json={"email": email, "password": "strongpass123", "full_name": "Evidence Owner"},
    )
    response = client.post(
        "/api/v1/auth/login",
        data={"username": email, "password": "strongpass123"},
    )
    assert response.status_code == 200
    return {"Authorization": f"Bearer {response.json()['access_token']}"}


def test_owner_cannot_create_self_verified_evidence(client, monkeypatch):
    monkeypatch.setattr(settings, "ALLOW_SELF_VERIFIED_EVIDENCE", False)
    headers = _auth_headers(client, "no-self-verify@example.com")
    cap = client.post(
        "/api/v1/capabilities",
        json={"name": "Verified by Reviewer Only"},
        headers=headers,
    ).json()

    response = client.post(
        "/api/v1/evidence",
        json={
            "capability_id": cap["id"],
            "type": "PRACTICAL",
            "title": "Owner claim",
            "strength": 90.0,
            "verification_status": "VERIFIED",
        },
        headers=headers,
    )
    assert response.status_code == 201
    assert response.json()["verification_status"] == "PENDING"


def test_owner_cannot_patch_evidence_to_verified(client, monkeypatch):
    monkeypatch.setattr(settings, "ALLOW_SELF_VERIFIED_EVIDENCE", False)
    headers = _auth_headers(client, "no-self-verify-patch@example.com")
    cap = client.post(
        "/api/v1/capabilities",
        json={"name": "Patch Verification Guard"},
        headers=headers,
    ).json()
    created = client.post(
        "/api/v1/evidence",
        json={
            "capability_id": cap["id"],
            "type": "PRACTICAL",
            "title": "Owner claim",
            "strength": 80.0,
        },
        headers=headers,
    )
    assert created.status_code == 201

    response = client.patch(
        f"/api/v1/evidence/{created.json()['id']}/status",
        json={"status": "VERIFIED"},
        headers=headers,
    )
    assert response.status_code == 422


def test_owner_can_still_retract_evidence(client, monkeypatch):
    headers = _auth_headers(client, "retract-evidence@example.com")
    cap = client.post(
        "/api/v1/capabilities",
        json={"name": "Retractable Evidence"},
        headers=headers,
    ).json()
    created = client.post(
        "/api/v1/evidence",
        json={
            "capability_id": cap["id"],
            "type": "PRACTICAL",
            "title": "Owner claim",
            "strength": 80.0,
            "verification_status": "VERIFIED",
        },
        headers=headers,
    ).json()
    assert created["verification_status"] == "VERIFIED"

    monkeypatch.setattr(settings, "ALLOW_SELF_VERIFIED_EVIDENCE", False)
    response = client.patch(
        f"/api/v1/evidence/{created['id']}/status",
        json={"status": "REJECTED"},
        headers=headers,
    )
    assert response.status_code == 200
    assert response.json()["verification_status"] == "REJECTED"
