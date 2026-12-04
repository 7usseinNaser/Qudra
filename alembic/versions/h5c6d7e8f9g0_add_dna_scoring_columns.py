"""add dna scoring and project detail columns

Revision ID: h5c6d7e8f9g0
Revises: g4b5c6d7e8f9
Create Date: 2026-09-12
"""
from alembic import op
import sqlalchemy as sa

revision = "h5c6d7e8f9g0"
down_revision = "g4b5c6d7e8f9"
branch_labels = None
depends_on = None


def upgrade() -> None:
    bind = op.get_bind()
    op.add_column("projects", sa.Column("technologies", sa.Text(), nullable=True))
    op.add_column("projects", sa.Column("contribution", sa.Text(), nullable=True))

    if bind.dialect.name == "postgresql":
        op.execute("ALTER TABLE user_capabilities ADD COLUMN IF NOT EXISTS evidence_strength FLOAT NOT NULL DEFAULT 0.0")
        op.execute("ALTER TABLE user_capabilities ADD COLUMN IF NOT EXISTS evidence_count INTEGER NOT NULL DEFAULT 0")
        op.execute("ALTER TABLE user_capabilities ADD COLUMN IF NOT EXISTS breakdown TEXT")


def downgrade() -> None:
    op.drop_column("user_capabilities", "breakdown")
    op.drop_column("user_capabilities", "evidence_count")
    op.drop_column("user_capabilities", "evidence_strength")
    op.drop_column("projects", "contribution")
    op.drop_column("projects", "technologies")
