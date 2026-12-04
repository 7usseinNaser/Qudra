<<<<<<< HEAD
import hashlib
import secrets
from datetime import datetime, timedelta, timezone

=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
from sqlalchemy.orm import Session

from app.core.exceptions import (
    EmailAlreadyRegisteredError,
<<<<<<< HEAD
    EmailNotVerifiedError,
=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
    InactiveUserError,
    InvalidCredentialsError,
)
from app.core.security import (
    create_access_token,
    hash_password,
    verify_password,
)
from app.db.models.user import User
from app.repositories.user_repository import UserRepository
from app.schemas.user import UserCreate


class AuthService:
    def __init__(self, db: Session):
        self.db = db
        self.repo = UserRepository(db)

    def register(self, data: UserCreate) -> User:
        if self.repo.get_by_email(data.email):
            raise EmailAlreadyRegisteredError()

        return self.repo.create(
<<<<<<< HEAD
            email=data.email.lower(),
            hashed_password=hash_password(data.password),
            full_name=data.full_name,
            email_verified=False,
=======
            email=data.email,
            hashed_password=hash_password(data.password),
            full_name=data.full_name,
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
        )

    def authenticate(self, email: str, password: str) -> User:
        user = self.repo.get_by_email(email)
        if not user or not verify_password(password, user.hashed_password):
            raise InvalidCredentialsError()
        if not user.is_active:
            raise InactiveUserError()
<<<<<<< HEAD
        if not user.email_verified:
            raise EmailNotVerifiedError()
=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
        return user

    def create_token_for_user(self, user: User) -> str:
        return create_access_token(subject=str(user.id))
<<<<<<< HEAD

    @staticmethod
    def _token_pair() -> tuple[str, str]:
        raw = secrets.token_urlsafe(32)
        return raw, hashlib.sha256(raw.encode()).hexdigest()

    def issue_email_verification(self, user: User) -> str:
        raw, digest = self._token_pair()
        user.email_verification_token = digest
        user.email_verification_expires_at = datetime.now(timezone.utc) + timedelta(hours=24)
        self.db.commit()
        return raw

    def verify_email(self, raw_token: str) -> None:
        digest = hashlib.sha256(raw_token.encode()).hexdigest()
        user = self.db.query(User).filter(User.email_verification_token == digest).one_or_none()
        if not user or not user.email_verification_expires_at or self._expired(user.email_verification_expires_at):
            raise InvalidCredentialsError("رابط تأكيد البريد غير صالح أو انتهت صلاحيته.")
        user.email_verified = True
        user.email_verification_token = None
        user.email_verification_expires_at = None
        self.db.commit()

    def issue_password_reset(self, user: User) -> str:
        raw, digest = self._token_pair()
        user.password_reset_token = digest
        user.password_reset_expires_at = datetime.now(timezone.utc) + timedelta(hours=1)
        self.db.commit()
        return raw

    def reset_password(self, raw_token: str, new_password: str) -> None:
        digest = hashlib.sha256(raw_token.encode()).hexdigest()
        user = self.db.query(User).filter(User.password_reset_token == digest).one_or_none()
        if not user or not user.password_reset_expires_at or self._expired(user.password_reset_expires_at):
            raise InvalidCredentialsError("رابط إعادة التعيين غير صالح أو انتهت صلاحيته.")
        user.hashed_password = hash_password(new_password)
        user.password_reset_token = None
        user.password_reset_expires_at = None
        self.db.commit()

    @staticmethod
    def _expired(expiry: datetime) -> bool:
        if expiry.tzinfo is None:
            expiry = expiry.replace(tzinfo=timezone.utc)
        return expiry <= datetime.now(timezone.utc)
=======
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
