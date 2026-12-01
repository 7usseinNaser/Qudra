"""Migration graph and cross-database portability checks."""

from pathlib import Path

from alembic.config import Config
from alembic.script import ScriptDirectory

ROOT = Path(__file__).resolve().parents[3]
VERSIONS = ROOT / "alembic" / "versions"


def test_migration_graph_has_single_head():
    config = Config(str(ROOT / "alembic.ini"))
    config.set_main_option("script_location", str(ROOT / "alembic"))
    script = ScriptDirectory.from_config(config)

    assert script.get_heads() == ["m4_project_evidence_fields"]


def test_migrations_use_portable_timestamp_defaults():
    offenders = []
    for path in VERSIONS.glob("*.py"):
        source = path.read_text(encoding="utf-8")
        if "sa.text('now()')" in source or 'sa.text("now()")' in source:
            offenders.append(path.name)

    assert not offenders, f"Use sa.func.now() instead of raw now(): {offenders}"


def test_legacy_duplicate_revision_is_a_noop():
    source = (VERSIONS / "h5c6d7e8f9g0_add_dna_scoring_columns.py").read_text(
        encoding="utf-8"
    )
    assert "op.add_column" not in source
    assert "op.drop_column" not in source
