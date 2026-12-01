"""End-to-end backend journey from account creation to capability profile."""

from uuid import uuid4


def _headers(client, email: str) -> dict[str, str]:
    registered = client.post(
        "/api/v1/auth/register",
        json={"email": email, "password": "strongpass123", "full_name": "E2E Owner"},
    )
    assert registered.status_code == 201
    response = client.post(
        "/api/v1/auth/login",
        data={"username": email, "password": "strongpass123"},
    )
    assert response.status_code == 200
    return {"Authorization": f"Bearer {response.json()['access_token']}"}


def test_account_project_evidence_capability_profile(client):
    email = f"e2e-{uuid4().hex}@example.com"
    headers = _headers(client, email)

    capability = client.post(
        "/api/v1/capabilities",
        json={"name": "E2E Backend Development", "category": "Software Engineering"},
        headers=headers,
    )
    assert capability.status_code == 201
    capability_id = capability.json()["id"]

    project = client.post(
        "/api/v1/projects",
        json={
            "title": "E2E Portfolio Project",
            "description": "A project created by the end-to-end regression test.",
            "status": "COMPLETED",
            "technologies": ["FastAPI", "PostgreSQL"],
            "contribution": ["Built the API", "Designed the schema"],
        },
        headers=headers,
    )
    assert project.status_code == 201
    project_id = project.json()["id"]
    assert project.json()["technologies"] == ["FastAPI", "PostgreSQL"]

    tagged = client.post(
        f"/api/v1/projects/{project_id}/capabilities",
        json={"capability_id": capability_id},
        headers=headers,
    )
    assert tagged.status_code == 201

    evidence = client.get("/api/v1/evidence", headers=headers)
    assert evidence.status_code == 200
    assert any(item["project_id"] == project_id for item in evidence.json())

    recalculated = client.post(
        f"/api/v1/users/me/capabilities/{capability_id}/recalculate",
        headers=headers,
    )
    assert recalculated.status_code == 200

    profile = client.get("/api/v1/users/me/capability-profile", headers=headers)
    assert profile.status_code == 200
    assert profile.json()["full_name"] == "E2E Owner"
    assert any(
        item["capability_id"] == capability_id
        for item in profile.json()["capabilities"]
    )
