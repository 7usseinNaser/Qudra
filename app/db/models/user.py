import uuid
from datetime import datetime

<<<<<<< HEAD
from sqlalchemy import Boolean, DateTime, String, false, func
=======
<<<<<<< HEAD
from sqlalchemy import Boolean, DateTime, String, func, true
=======
from sqlalchemy import Boolean, DateTime, String, func
>>>>>>> 66e35f0773688226e2c1600a4e3aec4150aa1a84
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    email: Mapped[str] = mapped_column(
        String(255), unique=True, index=True, nullable=False
    )
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    full_name: Mapped[str] = mapped_column(String(255), nullable=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
<<<<<<< HEAD
    # New accounts stay unverified until the email token is confirmed.
    email_verified: Mapped[bool] = mapped_column(Boolean, default=False, server_default=false(), nullable=False)
=======
<<<<<<< HEAD
    # New ORM-created accounts are unverified unless the verification flow succeeds.
    # Keep the database server default for pre-existing deployments/migration compatibility.
    email_verified: Mapped[bool] = mapped_column(Boolean, default=False, server_default=true(), nullable=False)
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
    email_verification_token: Mapped[str | None] = mapped_column(String(64), nullable=True)
    email_verification_expires_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    password_reset_token: Mapped[str | None] = mapped_column(String(64), nullable=True)
    password_reset_expires_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    github_profile_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    linkedin_profile_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
<<<<<<< HEAD
=======
=======
>>>>>>> 66e35f0773688226e2c1600a4e3aec4150aa1a84
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )
