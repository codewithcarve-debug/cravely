import jwt
from uuid import UUID
from fastapi import Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from app.core.config import SECRET_KEY, ALGORITHM
from app.core.db import get_db
from app.models.user_md import UserPII

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/users")

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> UserPII:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])

        if payload.get("type") != "access":
            raise HTTPException(status_code=401, detail="Invalid access token")

        user_id = UUID(payload.get("sub"))

        user = db.query(UserPII).filter(UserPII.id == user_id).first()

        if not user or not user.is_active:
            raise HTTPException(status_code=401, detail="User not found or inactive")

        return user

    except HTTPException:
        raise
    except (jwt.InvalidTokenError, ValueError, TypeError):
        raise HTTPException(status_code=401, detail="Invalid or expired token")