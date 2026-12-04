<<<<<<< HEAD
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
=======
from fastapi import APIRouter, Depends, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.token import Token
from app.schemas.user import UserCreate, UserRead
from app.services.auth_service import AuthService
>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=UserRead, status_code=status.HTTP_201_CREATED)
<<<<<<< HEAD
async def register(payload: UserCreate, db: Session = Depends(get_db)) -> UserRead:
    service = AuthService(db)
    user = service.register(payload)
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


=======
def register(payload: UserCreate, db: Session = Depends(get_db)) -> UserRead:
    service = AuthService(db)
    user = service.register(payload)
    return user


>>>>>>> 8fe9ce392b68033cd5e0e3787cda5995683302a8
@router.post("/login", response_model=Token)
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db),
) -> Token:
    service = AuthService(db)
    user = service.authenticate(form_data.username, form_data.password)
    access_token = service.create_token_for_user(user)
    return Token(access_token=access_token)
