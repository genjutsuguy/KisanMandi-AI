from __future__ import annotations

import os
from functools import lru_cache
from typing import Optional

import jwt
from fastapi import Header, HTTPException
from jwt import PyJWKClient

DEFAULT_CLERK_JWKS_URL = "https://ace-kite-3157.clerk.accounts.dev/.well-known/jwks.json"
CLERK_JWKS_URL = os.environ.get("CLERK_JWKS_URL", DEFAULT_CLERK_JWKS_URL)


@lru_cache(maxsize=1)
def _get_jwks_client() -> PyJWKClient:
    return PyJWKClient(CLERK_JWKS_URL, cache_keys=True, lifespan=3600)


def verify_clerk_token(token: str) -> str:
    """Verify a Clerk session JWT and return the user_id (`sub` claim)."""
    try:
        jwks_client = _get_jwks_client()
        signing_key = jwks_client.get_signing_key_from_jwt(token)
        payload = jwt.decode(
            token,
            signing_key.key,
            algorithms=["RS256"],
            options={"verify_aud": False},
        )
        user_id = payload.get("sub")
        if not user_id:
            raise HTTPException(status_code=401, detail="Invalid token: missing subject.")
        return str(user_id)
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=401, detail="Invalid or expired Clerk token.") from exc


def get_optional_user(authorization: Optional[str] = Header(default=None)) -> Optional[str]:
    """Return verified Clerk user_id if Bearer token is sent, otherwise None."""
    if not authorization:
        return None
    parts = authorization.split(" ", 1)
    if len(parts) != 2 or parts[0].lower() != "bearer" or not parts[1].strip():
        return None
    return verify_clerk_token(parts[1].strip())


def get_required_user(authorization: Optional[str] = Header(default=None)) -> str:
    """Strictly require a valid Clerk Bearer token."""
    user_id = get_optional_user(authorization)
    if not user_id:
        raise HTTPException(status_code=401, detail="Authentication required. Please sign in.")
    return user_id