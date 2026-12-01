"""Regression tests: on-disk routers must be reachable through the API."""

from app.main import app


def test_all_expected_router_prefixes_are_registered():
    paths = set(app.openapi()["paths"])
    for prefix in (
        "/api/v1/challenges",
        "/api/v1/gaps",
        "/api/v1/opportunities",
        "/api/challenges",
        "/api/gaps",
        "/api/opportunities",
    ):
        assert any(path.startswith(prefix) for path in paths), prefix
