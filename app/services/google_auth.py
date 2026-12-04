"""Verification of Google Identity Services ID tokens.

The browser obtains a signed ID token (JWT) from Google and posts it to the
backend. We verify it with Google's public keys, checking the signature,
issuer, expiry, audience (our client ID), and that the email is verified.
"""

import logging
from dataclasses import dataclass

from google.auth.transport import requests as google_requests
from google.oauth2 import id_token as google_id_token

from app.core.config import settings
from app.core.exceptions import GoogleAuthNotConfiguredError, InvalidGoogleTokenError

logger = logging.getLogger("qudra.google_auth")

_request = google_requests.Request()


@dataclass(frozen=True)
class GoogleIdentity:
    subject: str
    email: str
    full_name: str
    email_verified: bool


def verify_google_id_token(credential: str) -> GoogleIdentity:
    """Return the trusted identity encoded in a Google ID token.

    Raises GoogleAuthNotConfiguredError when the server has no client ID and
    InvalidGoogleTokenError for any invalid, expired, or unverified token.
    """

    client_id = (settings.GOOGLE_CLIENT_ID or "").strip()
    if not client_id:
        raise GoogleAuthNotConfiguredError()

    try:
        claims = google_id_token.verify_oauth2_token(
            credential,
            _request,
            audience=client_id,
        )
    except Exception as exc:  # google-auth raises several concrete types
        logger.warning("Google ID token verification failed: %s", type(exc).__name__)
        raise InvalidGoogleTokenError() from exc

    subject = str(claims.get("sub") or "").strip()
    email = str(claims.get("email") or "").strip().lower()
    email_verified = claims.get("email_verified") is True

    if not subject or not email:
        raise InvalidGoogleTokenError("لم يحتوي رمز Google على هوية صالحة.")
    if not email_verified:
        raise InvalidGoogleTokenError("يجب أن يكون بريد حساب Google مؤكداً.")

    full_name = str(claims.get("name") or "").strip() or email.split("@", 1)[0]

    return GoogleIdentity(
        subject=subject[:255],
        email=email[:255],
        full_name=full_name[:255],
        email_verified=True,
    )
