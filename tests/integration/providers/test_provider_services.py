"""Provider integration: configured services select the real provider class."""

from app.ai.provider import GeminiAIProvider
from app.core.config import settings
from app.services.challenge_service import ChallengeService
from app.services.oral_evidence_service import OralEvidenceService


def test_services_use_gemini_when_configured(db_session, monkeypatch):
    monkeypatch.setattr(settings, "ALLOW_MOCK_AI", False)
    monkeypatch.setattr(settings, "GEMINI_API_KEY", "configured-key-not-used-for-network")

    assert isinstance(ChallengeService(db_session).ai_provider, GeminiAIProvider)
    assert isinstance(OralEvidenceService(db_session).ai_provider, GeminiAIProvider)
