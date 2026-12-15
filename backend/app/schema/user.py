from uuid import UUID
from datetime import datetime
from pydantic import BaseModel, EmailStr

class UserRoleResponse(BaseModel):
    id: int
    name: str
    description: str | None

    class Config:
        from_attributes = True

class MobileUserCreate(BaseModel):
    mobile_no: str
    region: str

class OTPResponse(BaseModel):
    otp: str
    expire_at: datetime

class EmailUserCreate(BaseModel):
    email: EmailStr
    password: str | None = None

class UserResponse(BaseModel):
    id: UUID
    username: str | None
    image: str | None
    first_name: str | None
    last_name: str | None
    email: EmailStr | None
    mobile_no: str | None
    phone_verified: bool
    email_verified: bool
    is_active: bool
    role_id: int | None
    role: UserRoleResponse | None
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True


class AuthResponse(BaseModel):
    user: UserResponse
    access_token: str
    token_type: str = "bearer"