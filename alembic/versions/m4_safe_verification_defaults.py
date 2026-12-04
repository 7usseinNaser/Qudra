"""Default new accounts and evidence to unverified states."""

from alembic import op
import sqlalchemy as sa


revision = "m4_safe_verification_defaults"
down_revision = "m3_user_social_profiles"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.alter_column(
        "users",
        "email_verified",
        existing_type=sa.Boolean(),
        server_default=sa.text("false"),
    )
    op.alter_column(
        "evidence",
        "verification_status",
        existing_type=sa.Enum(name="verification_status"),
        server_default=sa.text("'PENDING'"),
    )


def downgrade() -> None:
    op.alter_column(
        "evidence",
        "verification_status",
        existing_type=sa.Enum(name="verification_status"),
        server_default=sa.text("'VERIFIED'"),
    )
    op.alter_column(
        "users",
        "email_verified",
        existing_type=sa.Boolean(),
        server_default=sa.text("true"),
    )
