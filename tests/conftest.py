import os

os.environ.setdefault("JWT_SECRET_KEY", "test-secret-key")
os.environ.setdefault("REQUIRE_EMAIL_VERIFICATION", "false")
os.environ.setdefault("ALLOW_SELF_VERIFIED_EVIDENCE", "true")
os.environ.setdefault("ALLOW_MOCK_AI", "true")
os.environ.setdefault(
    "DATABASE_URL", os.getenv("TEST_DATABASE_URL", "sqlite:///./test.db")
)

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

from app.core.config import settings
from app.db.base import Base
from app.db.session import get_db
from app.main import app
from app.schemas.problem import ProblemAnalysisResponse, RequiredCapabilityAnalysis

engine = create_engine(settings.DATABASE_URL, future=True)
TestingSessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)


@pytest.fixture(scope="session", autouse=True)
def _create_schema():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)


@pytest.fixture()
def db_session():
    connection = engine.connect()
    transaction = connection.begin()
    session: Session = TestingSessionLocal(bind=connection)

    yield session

    session.close()
    transaction.rollback()
    connection.close()


@pytest.fixture()
def client(db_session: Session):
    def _override_get_db():
        yield db_session

    app.dependency_overrides[get_db] = _override_get_db
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()


@pytest.fixture(autouse=True)
def stub_gemini_provider(monkeypatch):
    """Explicit test double for all tests that exercise problem analysis.

    The application no longer contains a keyword-based AI fallback. Tests must
    inject a clearly labelled stub; no test result is evidence of real Gemini
    success unless a real GEMINI_API_KEY is supplied separately.
    """

    async def fake_gemini(*, description: str, title: str | None, domain: str | None):
        lower = description.lower()
        capabilities = [
            RequiredCapabilityAnalysis(
                name="Backend Development",
                category="Software Engineering",
                importance=85,
                required_level="HIGH",
                reason="Test-double requirement.",
            )
        ]
        if "speech" in lower or "audio" in lower or "voice" in lower:
            capabilities.insert(
                0,
                RequiredCapabilityAnalysis(
                    name="Speech Processing",
                    category="Artificial Intelligence",
                    importance=95,
                    required_level="HIGH",
                    reason="Test-double requirement.",
                ),
            )
        return ProblemAnalysisResponse(
            project_type="Stubbed Analysis Project",
            domain=domain or "Technology",
            target_users=["End Users"],
            problem_summary=f"Test-double summary for {title or 'project'}.",
            solution_direction="Test-double solution direction.",
            required_capabilities=capabilities,
            technical_requirements=["RESTful API"],
            potential_features=["Dashboard"],
            constraints=["Data Privacy"],
        )

    monkeypatch.setattr(
        "app.services.problem_analysis_service.analyze_problem_with_gemini",
        fake_gemini,
    )
    monkeypatch.setattr(
        "app.services.problem_analysis_service.settings.GEMINI_API_KEY",
        "stub-key-for-tests",
    )
