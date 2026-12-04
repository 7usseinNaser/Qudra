from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from app.core.config import settings
from app.db.session import get_db
from app.repositories.user_repository import UserRepository
from app.schemas.auth import (
    EmailRequest,
    EmailTokenRequest,
    GoogleLoginRequest,
    PasswordResetRequest,
)
from app.schemas.token import Token
from app.schemas.user import UserCreate, UserRead
from app.services.auth_service import AuthService
from app.services.email_service import send_account_email

router = APIRouter(prefix="/auth", tags=["auth"])


def _auto_verify_local_account() -> bool:
    """Allow local/demo signup to work without an email provider.

    Production (or any environment with Resend configured) always follows the
    real verification flow; this branch only applies when email delivery is
    unavailable and the environment is explicitly non-production.
    """

    environment = settings.ENVIRONMENT.strip().lower()
    return bool(
        settings.DEV_AUTO_VERIFY_EMAILS
        and not settings.RESEND_API_KEY
        and environment not in {"production", "prod"}
    )


@router.post("/register", response_model=UserRead, status_code=status.HTTP_201_CREATED)
async def register(payload: UserCreate, db: Session = Depends(get_db)) -> UserRead:
    service = AuthService(db)
    user = service.register(payload)
    if _auto_verify_local_account():
        return service.mark_email_verified(user)
    token = service.issue_email_verification(user)
    try:
        await send_account_email(
            to=user.email,
            subject="أكد بريدك الإلكتروني للبدء في قُدرة",
            action_url=f"{settings.FRONTEND_BASE_URL.rstrip('/')}/verify-email?token={token}",
            action_label="تأكيد البريد الإلكتروني",
        )
    except Exception as exc:
        raise HTTPException(
            status_code=503,
            detail="تم إنشاء الحساب، لكن تعذر إرسال رسالة التفعيل. استخدم إعادة الإرسال بعد إعداد البريد.",
        ) from exc
    return user


@router.post("/verify-email")
def verify_email(payload: EmailTokenRequest, db: Session = Depends(get_db)) -> dict[str, str]:
    AuthService(db).verify_email(payload.token)
    return {"message": "تم تأكيد البريد الإلكتروني."}


@router.post("/resend-verification")
async def resend_verification(
    payload: EmailRequest, db: Session = Depends(get_db)
) -> dict[str, str]:
    user = UserRepository(db).get_by_email(payload.email.lower())
    if user and not user.email_verified:
        token = AuthService(db).issue_email_verification(user)
        try:
            await send_account_email(
                to=user.email,
                subject="أكد بريدك الإلكتروني للبدء في قُدرة",
                action_url=f"{settings.FRONTEND_BASE_URL.rstrip('/')}/verify-email?token={token}",
                action_label="تأكيد البريد الإلكتروني",
            )
        except Exception as exc:
            raise HTTPException(status_code=503, detail="تعذر إرسال البريد حالياً.") from exc
    return {"message": "إذا كان البريد مسجلاً وغير مؤكد فستصلك رسالة تأكيد."}


@router.post("/forgot-password")
async def forgot_password(
    payload: EmailRequest, db: Session = Depends(get_db)
) -> dict[str, str]:
    user = UserRepository(db).get_by_email(payload.email.lower())
    if user:
        token = AuthService(db).issue_password_reset(user)
        try:
            await send_account_email(
                to=user.email,
                subject="إعادة تعيين كلمة مرور قُدرة",
                action_url=f"{settings.FRONTEND_BASE_URL.rstrip('/')}/reset-password?token={token}",
                action_label="تعيين كلمة مرور جديدة",
            )
        except Exception as exc:
            raise HTTPException(status_code=503, detail="تعذر إرسال البريد حالياً.") from exc
    return {"message": "إذا كان البريد مسجلاً فستصلك رسالة إعادة التعيين."}


@router.post("/reset-password")
def reset_password(
    payload: PasswordResetRequest, db: Session = Depends(get_db)
) -> dict[str, str]:
    AuthService(db).reset_password(payload.token, payload.new_password)
    return {"message": "تم تحديث كلمة المرور. يمكنك تسجيل الدخول الآن."}


@router.post("/login", response_model=Token)
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db),
) -> Token:
    service = AuthService(db)
    user = service.authenticate(form_data.username, form_data.password)
    access_token = service.create_token_for_user(user)
    return Token(access_token=access_token)


@router.post("/google", response_model=Token)
def google_login(
    payload: GoogleLoginRequest,
    db: Session = Depends(get_db),
) -> Token:
    service = AuthService(db)
    user = service.authenticate_google(payload.credential)
    access_token = service.create_token_for_user(user)
    return Token(access_token=access_token)
