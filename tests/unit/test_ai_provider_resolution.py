"""Provider selection must be explicit and must never hide a mock fallback."""

import pytest

from app.ai.provider import GeminiAIProvider, MockAIProvider, resolve_ai_provider
from app.core.config import settings
from app.core.exceptions import AIServiceUnavailableError


def test_missing_provider_configuration_fails_closed(monkeypatch):
    monkeypatch.setattr(settings, "ALLOW_MOCK_AI", False)
    monkeypatch.setattr(settings, "GEMINI_API_KEY", None)

    with pytest.raises(AIServiceUnavailableError):
        resolve_ai_provider(None)


def test_mock_provider_requires_explicit_opt_in(monkeypatch):
    monkeypatch.setattr(settings, "ALLOW_MOCK_AI", True)
    monkeypatch.setattr(settings, "GEMINI_API_KEY", None)

    assert isinstance(resolve_ai_provider(None), MockAIProvider)


def test_configured_gemini_is_selected_when_mock_is_not_enabled(monkeypatch):
    monkeypatch.setattr(settings, "ALLOW_MOCK_AI", False)
    monkeypatch.setattr(settings, "GEMINI_API_KEY", "configured-key-not-used-for-network")

    assert isinstance(resolve_ai_provider(None), GeminiAIProvider)


def test_explicit_mock_opt_in_takes_precedence(monkeypatch):
    monkeypatch.setattr(settings, "ALLOW_MOCK_AI", True)
    monkeypatch.setattr(settings, "GEMINI_API_KEY", "configured-key-not-used-for-network")

    assert isinstance(resolve_ai_provider(None), MockAIProvider)


def test_explicit_provider_wins(monkeypatch):
    monkeypatch.setattr(settings, "ALLOW_MOCK_AI", False)
    monkeypatch.setattr(settings, "GEMINI_API_KEY", None)
    explicit = MockAIProvider()

    assert resolve_ai_provider(explicit) is explicit
