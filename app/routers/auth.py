import logging

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from app.core.config import settings
from app.db.session import get_db
from app.repositories.user_repository import UserRepository
from app.schemas.auth import EmailRequest, EmailTokenRequest, PasswordResetRequest
from app.schemas.token import Token
from app.schemas.user import UserCreate, UserRead
from app.services.auth_service import AuthService
from app.services.email_service import send_account_email

logger = logging.getLogger("qudra.auth")
router = APIRouter(prefix="/auth", tags=["auth"])


async def _deliver_account_email(
    *,
    to: str,
    subject: str,
    action_url: str,
    action_label: str,
    failure_detail: str,
) -> None:
    """Deliver an account email, failing hard only in production.

    Local/test environments can run without RESEND_API_KEY. They must not
    report a false success to a caller who actually needs the emailed token,
    so the token endpoint remains available and the failure is logged.
    """
    try:
        await send_account_email(
            to=to,
            subject=subject,
            action_url=action_url,
            action_label=action_label,
        )
    except Exception as exc:
        if settings.ENVIRONMENT.lower() == "production":
            raise HTTPException(status_code=503, detail=failure_detail) from exc
        logger.warning(
            "Account email delivery not available in %s environment: %s",
            settings.ENVIRONMENT,
            exc,
        )


@router.post("/register", response_model=UserRead, status_code=status.HTTP_201_CREATED)
async def register(payload: UserCreate, db: Session = Depends(get_db)) -> UserRead:
    service = AuthService(db)
    user = service.register(payload)
    if settings.REQUIRE_EMAIL_VERIFICATION:
        token = service.issue_email_verification(user)
        await _deliver_account_email(
            to=user.email,
            subject="أكد بريدك الإلكتروني للبدء في قُدرة",
            action_url=f"{settings.FRONTEND_BASE_URL.rstrip('/')}/verify-email?token={token}",
            action_label="تأكيد البريد الإلكتروني",
            failure_detail="تم إنشاء الحساب، لكن تعذر إرسال رسالة التفعيل. استخدم إعادة الإرسال بعد إعداد البريد.",
        )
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
    if settings.REQUIRE_EMAIL_VERIFICATION and user and not user.email_verified:
        token = AuthService(db).issue_email_verification(user)
        await _deliver_account_email(
            to=user.email,
            subject="أكد بريدك الإلكتروني للبدء في قُدرة",
            action_url=f"{settings.FRONTEND_BASE_URL.rstrip('/')}/verify-email?token={token}",
            action_label="تأكيد البريد الإلكتروني",
            failure_detail="تعذر إرسال البريد حالياً.",
        )
    return {"message": "إذا كان البريد مسجلاً وغير مؤكد فستصلك رسالة تأكيد."}


@router.post("/forgot-password")
async def forgot_password(
    payload: EmailRequest, db: Session = Depends(get_db)
) -> dict[str, str]:
    user = UserRepository(db).get_by_email(payload.email.lower())
    if user:
        token = AuthService(db).issue_password_reset(user)
        await _deliver_account_email(
            to=user.email,
            subject="إعادة تعيين كلمة مرور قُدرة",
            action_url=f"{settings.FRONTEND_BASE_URL.rstrip('/')}/reset-password?token={token}",
            action_label="تعيين كلمة مرور جديدة",
            failure_detail="تعذر إرسال البريد حالياً.",
        )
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
