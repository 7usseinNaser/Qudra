"""Revision kept for migration-chain compatibility.

The DNA scoring columns were already added by f5_cap_score, and the project
detail columns are added with their final JSONB types by
m4_project_evidence_fields. The original body of this revision duplicated
those columns and indexes, which made a fresh PostgreSQL upgrade fail with
"column already exists" / "type already exists". This revision is therefore
intentionally a no-op; the revision id is preserved so existing migration
histories remain valid.
"""

revision = "h5c6d7e8f9g0"
down_revision = "g4b5c6d7e8f9"
branch_labels = None
depends_on = None


def upgrade() -> None:
    """No schema change: superseded by f5_cap_score and m4_project_evidence_fields."""


def downgrade() -> None:
    """No schema change: Alembic handles the branch split automatically."""
