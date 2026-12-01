"""API surface contracts: canonical prefix, compatibility aliases and auth."""

from app.main import app


def test_openapi_exposes_canonical_and_compatibility_prefixes():
    paths = set(app.openapi()["paths"])
    for path in (
        "/health",
        "/api/v1/auth/login",
        "/api/v1/users/me",
        "/api/v1/users/me/capability-profile",
        "/api/v1/capabilities",
        "/api/v1/projects",
        "/api/v1/evidence",
        "/api/v1/problems",
        "/api/v1/tasks/{task_id}",
        "/api/v1/workspaces/{workspace_id}",
        "/api/auth/login",
        "/api/users/me",
    ):
        assert path in paths, path


def test_health_endpoint_is_public(client):
    response = client.get("/health")
    assert response.status_code == 200


def test_protected_endpoint_rejects_missing_token(client):
    response = client.get("/api/v1/users/me")
    assert response.status_code == 401
