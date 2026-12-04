"""Store user provided GitHub and LinkedIn profile URLs."""

from alembic import op
import sqlalchemy as sa


revision = "m3_user_social_profiles"
down_revision = "m2_auth_verification_reset"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("users", sa.Column("github_profile_url", sa.String(length=500), nullable=True))
    op.add_column("users", sa.Column("linkedin_profile_url", sa.String(length=500), nullable=True))


def downgrade() -> None:
    op.drop_column("users", "linkedin_profile_url")
    op.drop_column("users", "github_profile_url")
