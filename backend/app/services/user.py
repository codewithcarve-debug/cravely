from fastapi import HTTPException
from sqlalchemy.orm import Session
from passlib.context import CryptContext
from app.core.config import (
    SECRET_KEY,
    ALGORITHM,
    ACCESS_TOKEN_EXPIRE_MINUTES
)

from app.models.user_md import UserPII
from app.schema.user import UserResponse, EmailUserCreate, MobileUserCreate, AuthResponse, OTPResponse
from app.schema.common import APIResponse
from app.core import status_codes
from app.core.jwt import create_access_token
import phonenumbers
import secrets
from datetime import datetime, timedelta, timezone

def normalize_mobile_number(mobile_no: str, country: str) -> str:
    try:
        parsed_number = phonenumbers.parse(mobile_no, country)

        if not phonenumbers.is_valid_number(parsed_number):
            raise ValueError("Invalid mobile number")

        return phonenumbers.format_number(parsed_number, phonenumbers.PhoneNumberFormat.E164)

    except phonenumbers.NumberParseException:
        raise ValueError("Invalid mobile number")

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


def create_or_fetch_or_login_user(user: EmailUserCreate | MobileUserCreate, db: Session) -> APIResponse[AuthResponse]:
    try:
        if isinstance(user, MobileUserCreate):
            mobile_no = normalize_mobile_number(user.mobile_no,user.region.upper())
            print(mobile_no)
            existing_user = db.query(UserPII).filter(UserPII.mobile_no == mobile_no).first()
            new_user = UserPII(mobile_no=mobile_no)
        else:
            existing_user = db.query(UserPII).filter(UserPII.email == user.email).first()
            if existing_user and existing_user.password:
                 if not user.password or not verify_password(user.password, existing_user.password):
                     raise HTTPException(status_code=401, detail="Invalid email or password")
                 
            new_user = UserPII(email=user.email, password=hash_password(user.password) if user.password else None)

        if existing_user:
            auth_user = existing_user
            message = "User fetched successfully"
        else:
            db.add(new_user)
            db.commit()
            db.refresh(new_user)
            auth_user = new_user
            message = "User created successfully"

        if not auth_user.is_active:
            raise HTTPException(status_code=403, detail="User account is inactive")

        return APIResponse(
            status="success",
            code=status_codes.SUCCESS,
            message=message,
            data=AuthResponse(
                user=UserResponse.model_validate(auth_user),
                access_token=create_access_token(auth_user.id)
            )
        )

    except HTTPException:
        raise
    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status_codes.INTERNAL_SERVER_ERROR,
            detail="Unable to create or fetch user"
        )


def generate_otp() -> APIResponse[OTPResponse]:
    otp = str(secrets.randbelow(900000) + 100000)
    expires_at = datetime.now(timezone.utc) + timedelta(minutes=10)

    return APIResponse(
                status="success",
                code=status_codes.SUCCESS,
                message="Otp generated successfully",
                data={"otp": otp, "expire_at": expires_at}
            )