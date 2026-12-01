"""Static regression checks for browser-side secret handling."""

from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
GITHUB_SERVICE = ROOT / "qudra-final" / "src" / "services" / "github.service.ts"
ROUTES = ROOT / "qudra-final" / "src" / "app" / "router" / "routes.tsx"


def test_github_pat_is_not_persisted_to_browser_storage():
    source = GITHUB_SERVICE.read_text(encoding="utf-8")
    assert "localStorage.setItem" not in source
    assert "sessionStorage.setItem" not in source
    assert "qudra_github_pat" in source  # legacy key is consumed and removed
    assert "localStorage.removeItem(LEGACY_TOKEN_STORAGE_KEY)" in source


def test_router_does_not_import_unshipped_page_modules():
    source = ROUTES.read_text(encoding="utf-8")
    missing_prefixes = (
        "../../pages/company/m18/",
        "../../pages/next/m09/",
        "../../pages/import/m04/",
        "../../pages/home/m02/",
        "../../pages/learning/m10/",
        "../../pages/oral/m12/",
        "../../pages/trust/m22/",
        "../../pages/pipeline/m19/",
        "../../pages/community/m23/",
        "../../pages/settings/m26/",
        "../../pages/challenges/m11/",
        "../../pages/projects/m13/",
        "../../pages/assistant/m24/",
        "../../pages/problem/m15/",
        "../../pages/matching/m16/",
        "../../pages/privacy/m25/",
        "../../pages/opportunities/m17/",
        "../../pages/teams/m20/",
        "../../pages/workspace/m21/",
    )
    for prefix in missing_prefixes:
        assert prefix not in source, prefix
