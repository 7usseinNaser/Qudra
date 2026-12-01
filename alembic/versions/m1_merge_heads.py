"""Merge the two pre-existing Alembic heads.

The DNA/GitHub branch (h5c6d7e8f9g0) and the workspace branch (f10_workspace)
both existed before the handoff auth migrations. Without this merge revision,
m2/m3 could not be applied because their down_revision pointed at a missing
revision and left two heads.
"""

from alembic import op  # noqa: F401

revision = "m1_merge_heads"
down_revision = ("h5c6d7e8f9g0", "f10_workspace")
branch_labels = None
depends_on = None


def upgrade() -> None:
    """No schema change: this revision only unifies the migration graph."""


def downgrade() -> None:
    """No schema change: Alembic handles the branch split automatically."""
