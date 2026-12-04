import uuid

<<<<<<< HEAD
from sqlalchemy import func, select
=======
<<<<<<< HEAD
from sqlalchemy import func, select
=======
from sqlalchemy import select
>>>>>>> 66e35f0773688226e2c1600a4e3aec4150aa1a84
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
from sqlalchemy.orm import Session

from app.db.models.user import User


class UserRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_by_id(self, user_id: uuid.UUID) -> User | None:
        return self.db.get(User, user_id)

    def get_by_email(self, email: str) -> User | None:
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
        stmt = select(User).where(func.lower(User.email) == email.lower())
        return self.db.execute(stmt).scalar_one_or_none()

    def create(self, *, email: str, hashed_password: str, full_name: str, email_verified: bool = False) -> User:
        user = User(email=email, hashed_password=hashed_password, full_name=full_name, email_verified=email_verified)
<<<<<<< HEAD
=======
=======
        stmt = select(User).where(User.email == email)
        return self.db.execute(stmt).scalar_one_or_none()

    def create(self, *, email: str, hashed_password: str, full_name: str) -> User:
        user = User(email=email, hashed_password=hashed_password, full_name=full_name)
>>>>>>> 66e35f0773688226e2c1600a4e3aec4150aa1a84
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user
