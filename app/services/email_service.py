import logging

import httpx

from app.core.config import settings

logger = logging.getLogger("qudra.email")


async def send_account_email(*, to: str, subject: str, action_url: str, action_label: str) -> None:
    if not settings.RESEND_API_KEY:
        raise RuntimeError("Email delivery is not configured (RESEND_API_KEY is missing).")

    html = (
        "<div dir='rtl' style='font-family:Arial,sans-serif;max-width:560px;margin:auto'>"
        f"<h2>قُدرة</h2><p>{subject}</p>"
        f"<p><a href='{action_url}' style='display:inline-block;padding:12px 20px;background:#00787a;"
        f"color:white;text-decoration:none;border-radius:6px'>{action_label}</a></p>"
        "<p>إذا لم تطلب هذا الإجراء، يمكنك تجاهل الرسالة.</p></div>"
    )
    async with httpx.AsyncClient(timeout=15) as client:
        response = await client.post(
            "https://api.resend.com/emails",
            headers={"Authorization": f"Bearer {settings.RESEND_API_KEY}"},
            json={"from": settings.MAIL_FROM, "to": [to], "subject": subject, "html": html},
        )
    if response.is_error:
        logger.error("Resend rejected account email (status %s)", response.status_code)
        raise RuntimeError("Email provider rejected the message.")
