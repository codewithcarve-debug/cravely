from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session
from app.core.db import get_db
from app.core.dependencies import get_current_user
from app.schema.common import APIResponse
from app.schema.user import EmailUserCreate, MobileUserCreate, AuthResponse, OTPResponse
from app.services.user import create_or_fetch_or_login_user, generate_otp
from app.models.user_md import UserPII
from app.schema.user import UserResponse

router = APIRouter()


@router.post("/", response_model=APIResponse[AuthResponse])
def user(user: EmailUserCreate | MobileUserCreate, db: Session = Depends(get_db)) -> APIResponse[AuthResponse]:
    return create_or_fetch_or_login_user(user, db)


@router.get("/me", response_model=UserResponse)
def get_profile(current_user: UserPII = Depends(get_current_user)):
    return current_user

@router.get("/otp", response_model=APIResponse[OTPResponse])
def send_otp():
    return generate_otp()