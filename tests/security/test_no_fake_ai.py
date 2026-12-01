"""Regression tests: the API must never present deterministic text as AI analysis."""

import pytest

from app.ai.provider import GeminiAIProvider
from app.core.config import settings
from app.core.exceptions import AIServiceUnavailableError
from app.services.challenge_service import ChallengeService
from app.services.oral_evidence_service import OralEvidenceService
from app.services.problem_analysis_service import ProblemAnalysisService


def test_keyword_fallback_has_been_removed():
    assert not hasattr(ProblemAnalysisService, "_generate_analysis")


def test_missing_gemini_key_fails_closed(client, monkeypatch):
    monkeypatch.setattr(settings, "GEMINI_API_KEY", None)
    client.post(
        "/api/v1/auth/register",
        json={
            "email": "ai-no-key@example.com",
            "password": "strongpass123",
            "full_name": "No Key Owner",
        },
    )
    token = client.post(
        "/api/v1/auth/login",
        data={"username": "ai-no-key@example.com", "password": "strongpass123"},
    ).json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}
    problem = client.post(
        "/api/v1/problems",
        json={
            "title": "No provider configured",
            "description": "A problem description that is long enough to analyze.",
        },
        headers=headers,
    ).json()

    response = client.post(f"/api/v1/problems/{problem['id']}/analyze", headers=headers)
    assert response.status_code == 422
    analysis = client.get(f"/api/v1/problems/{problem['id']}/analysis", headers=headers)
    assert analysis.status_code == 404


def test_assessment_services_never_default_to_mock(db_session, monkeypatch):
    monkeypatch.setattr(settings, "ALLOW_MOCK_AI", False)
    monkeypatch.setattr(settings, "GEMINI_API_KEY", None)

    with pytest.raises(AIServiceUnavailableError):
        ChallengeService(db_session)
    with pytest.raises(AIServiceUnavailableError):
        OralEvidenceService(db_session)


def test_assessment_services_use_real_provider_when_configured(db_session, monkeypatch):
    monkeypatch.setattr(settings, "ALLOW_MOCK_AI", False)
    monkeypatch.setattr(settings, "GEMINI_API_KEY", "test-key-not-used-for-network")

    assert isinstance(ChallengeService(db_session).ai_provider, GeminiAIProvider)
    assert isinstance(OralEvidenceService(db_session).ai_provider, GeminiAIProvider)
