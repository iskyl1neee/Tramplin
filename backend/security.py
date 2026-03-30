from datetime import datetime, timedelta, timezone

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from passlib.context import CryptContext
from sqlalchemy.orm import Session

from config import settings
from database import get_db
from models import CuratorProfile, EmployerProfile, SeekerProfile, User
from schemas import UserResponse

pwd_context = CryptContext(schemes=["pbkdf2_sha256"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login/email")

def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def normalize_role(role: str) -> str:
    if role == "student":
        return "seeker"
    return role

def get_display_name(user: User, db: Session) -> str:
    role = normalize_role(user.role)

    if role == "seeker":
        profile = db.query(SeekerProfile).filter(SeekerProfile.user_id == user.id).first()
        if profile:
            return profile.name

    if role == "employer":
        profile = db.query(EmployerProfile).filter(EmployerProfile.user_id == user.id).first()
        if profile:
            return profile.display_name or profile.company_name

    if role == "curator":
        profile = db.query(CuratorProfile).filter(CuratorProfile.user_id == user.id).first()
        if profile:
            return profile.display_name

    return user.email

def get_is_admin(user: User, db: Session) -> bool:
    if normalize_role(user.role) != "curator":
        return False

    profile = db.query(CuratorProfile).filter(CuratorProfile.user_id == user.id).first()
    return bool(profile and profile.is_admin)

def get_verification_status(user: User, db: Session) -> str | None:
    if normalize_role(user.role) != "employer":
        return None

    profile = db.query(EmployerProfile).filter(EmployerProfile.user_id == user.id).first()
    if not profile:
        return None

    return profile.verification_status

def build_user_response(user: User, db: Session) -> UserResponse:
    return UserResponse(
        id=user.id,
        email=user.email,
        role=normalize_role(user.role),
        display_name=get_display_name(user, db),
        is_admin=get_is_admin(user, db),
        verification_status=get_verification_status(user, db),
    )

def create_access_token(data: dict, expires_delta: timedelta | None = None) -> str:
    expire = datetime.now(timezone.utc) + (
        expires_delta or timedelta(minutes=settings.access_token_expire_minutes)
    )
    to_encode = data.copy()
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.secret_key, algorithm=settings.algorithm)

def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
) -> UserResponse:
    credentials_error = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate user.",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = jwt.decode(token, settings.secret_key, algorithms=[settings.algorithm])
        user_id = payload.get("sub")
        if user_id is None:
            raise credentials_error
    except JWTError as exc:
        raise credentials_error from exc

    user = db.query(User).filter(User.id == int(user_id)).first()
    if user is None:
        raise credentials_error

    return build_user_response(user, db)

def require_role(role: str):
    def checker(user: UserResponse = Depends(get_current_user)) -> UserResponse:
        if normalize_role(user.role) != normalize_role(role):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access denied.",
            )
        return user

    return checker

def require_admin(user: UserResponse = Depends(get_current_user)) -> UserResponse:
    if user.role != "curator" or not user.is_admin:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only the platform administrator can perform this action.",
        )
    return user
