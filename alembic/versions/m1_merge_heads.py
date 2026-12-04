"""merge multiple heads

Revision ID: m1_merge_heads
Revises: ('h5c6d7e8f9g0', 'f10_workspace')
Create Date: 2026-11-23

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = "m1_merge_heads"
down_revision: Union[str, Sequence[str], None] = ("h5c6d7e8f9g0", "f10_workspace")
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    pass


def downgrade() -> None:
    pass
