import uuid
from datetime import datetime

<<<<<<< HEAD
from urllib.parse import urlsplit

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator
=======
<<<<<<< HEAD
from urllib.parse import urlsplit

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator
=======
from pydantic import BaseModel, ConfigDict, EmailStr, Field
>>>>>>> 66e35f0773688226e2c1600a4e3aec4150aa1a84
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8


class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    full_name: str = Field(min_length=1, max_length=255)


class UserRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    email: EmailStr
    full_name: str
    is_active: bool
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
    email_verified: bool = False
    created_at: datetime


class UserSocialProfilesUpdate(BaseModel):
    github_profile_url: str | None = Field(default=None, max_length=500)
    linkedin_profile_url: str | None = Field(default=None, max_length=500)

    @field_validator("github_profile_url")
    @classmethod
    def validate_github_profile_url(cls, value: str | None) -> str | None:
        if value is None:
            return value
        parsed = urlsplit(value)
        path = parsed.path.strip("/").split("/")
        username = path[0] if len(path) == 1 else ""
        if (
            parsed.scheme != "https"
            or parsed.hostname not in {"github.com", "www.github.com"}
            or parsed.username is not None
            or parsed.password is not None
            or len(path) != 1
            or not username
            or len(username) > 39
            or not username.isascii()
            or not username[0].isalnum()
            or not username[-1].isalnum()
            or "--" in username
            or not username.replace("-", "").isalnum()
        ):
            raise ValueError("Enter a valid public GitHub profile URL.")
        return f"https://github.com/{username}"

    @field_validator("linkedin_profile_url")
    @classmethod
    def validate_linkedin_profile_url(cls, value: str | None) -> str | None:
        if value is None:
            return value
        parsed = urlsplit(value)
        path = parsed.path.strip("/").split("/")
        if (
            parsed.scheme != "https"
            or parsed.hostname not in {"linkedin.com", "www.linkedin.com"}
            or parsed.username is not None
            or parsed.password is not None
            or len(path) != 2
            or path[0].lower() != "in"
            or not path[1]
        ):
            raise ValueError("Enter a valid LinkedIn public profile URL (/in/...).")
        return f"https://www.linkedin.com/in/{path[1]}"


class UserSocialProfilesRead(BaseModel):
    github_profile_url: str | None
    linkedin_profile_url: str | None
<<<<<<< HEAD
=======
=======
    created_at: datetime
>>>>>>> 66e35f0773688226e2c1600a4e3aec4150aa1a84
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
