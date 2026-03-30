from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database import get_db
from models import EmployerProfile, SeekerProfile, User
from schemas import (
    AuthResponse,
    EmployerRegisterRequest,
    ErrorResponse,
    SeekerRegisterRequest,
)
from security import build_user_response, create_access_token, hash_password

router = APIRouter(tags=["auth"])

def ensure_email_is_unique(email: str, db: Session) -> None:
    existing_user = db.query(User).filter(User.email == email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A user with this email already exists.",
        )

@router.post(
    "/register/seeker",
    response_model=AuthResponse,
    responses={400: {"model": ErrorResponse}},
)
def register_seeker(data: SeekerRegisterRequest, db: Session = Depends(get_db)):
    ensure_email_is_unique(data.email, db)

    user = User(
        email=data.email,
        password=hash_password(data.password),
        role="seeker",
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    profile = SeekerProfile(
        user_id=user.id,
        name=data.display_name,
        university=data.university,
        faculty=data.faculty,
        course=data.course,
        skills=data.skills,
    )
    db.add(profile)
    db.commit()

    response_user = build_user_response(user, db)
    token = create_access_token({"sub": str(user.id), "role": response_user.role})
    return AuthResponse(access_token=token, token_type="bearer", user=response_user)

@router.post(
    "/register/employer",
    response_model=AuthResponse,
    responses={400: {"model": ErrorResponse}},
)
def register_employer(data: EmployerRegisterRequest, db: Session = Depends(get_db)):
    ensure_email_is_unique(data.email, db)

    user = User(
        email=data.email,
        password=hash_password(data.password),
        role="employer",
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    profile = EmployerProfile(
        user_id=user.id,
        display_name=data.display_name,
        company_name=data.company_name,
        website=data.website,
        inn=data.inn,
        company_email=data.company_email,
        verification_method=data.verification_method,
        verification_value=data.verification_value,
        verification_status="pending",
        verification_note="Awaiting curator review.",
    )
    db.add(profile)
    db.commit()

    response_user = build_user_response(user, db)
    token = create_access_token({"sub": str(user.id), "role": response_user.role})
    return AuthResponse(access_token=token, token_type="bearer", user=response_user)
