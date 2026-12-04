from pydantic import BaseModel, EmailStr, Field


class EmailTokenRequest(BaseModel):
    token: str = Field(min_length=20, max_length=200)


class EmailRequest(BaseModel):
    email: EmailStr


class GoogleLoginRequest(BaseModel):
    """ID token (JWT) returned by Google Identity Services in the browser."""

    credential: str = Field(min_length=20, max_length=10000)


class PasswordResetRequest(EmailTokenRequest):
    new_password: str = Field(min_length=8, max_length=128)
