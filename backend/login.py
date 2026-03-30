from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database import get_db
from models import User
from schemas import AuthResponse, ErrorResponse, LoginEmailRequest
from security import build_user_response, create_access_token, verify_password

router = APIRouter(tags=["auth"])

@router.post(
    "/login/email",
    response_model=AuthResponse,
    responses={400: {"model": ErrorResponse}},
)
def login_with_email(data: LoginEmailRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == data.email).first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User with this email was not found.",
        )

    if not verify_password(data.password, user.password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Incorrect password.",
        )

    response_user = build_user_response(user, db)
    token = create_access_token({"sub": str(user.id), "role": response_user.role})

    return AuthResponse(
        access_token=token,
        token_type="bearer",
        user=response_user,
    )
