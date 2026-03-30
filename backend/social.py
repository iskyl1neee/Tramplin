from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database import get_db
from models import FavoriteItem, FavoriteShare, SeekerContact, SeekerProfile, User
from schemas import (
    ContactCreateRequest,
    ContactListResponse,
    ContactResponse,
    ErrorResponse,
    FavoriteCreateRequest,
    FavoriteListResponse,
    FavoriteResponse,
    FavoriteShareCreateRequest,
    FavoriteShareListResponse,
    FavoriteShareResponse,
    UserResponse,
)
from security import get_display_name, require_role

router = APIRouter(prefix="/social", tags=["social"])

def split_tags(value: str) -> list[str]:
    return [item.strip() for item in value.split(",") if item.strip()]

def join_tags(values: list[str]) -> str:
    return ",".join(value.strip() for value in values if value.strip())

def ensure_seeker(user_id: int, db: Session) -> User:
    user = db.query(User).filter(User.id == user_id).first()
    if not user or user.role != "seeker":
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Seeker was not found.",
        )
    return user


def get_seeker_profile(user_id: int, db: Session) -> SeekerProfile | None:
    return db.query(SeekerProfile).filter(SeekerProfile.user_id == user_id).first()

def contact_exists(owner_id: int, friend_id: int, db: Session) -> bool:
    return (
        db.query(SeekerContact)
        .filter(
            SeekerContact.owner_user_id == owner_id,
            SeekerContact.friend_user_id == friend_id,
        )
        .first()
        is not None
    )

def serialize_favorite(item: FavoriteItem, db: Session) -> FavoriteResponse:
    owner = db.query(User).filter(User.id == item.owner_user_id).first()
    owner_name = get_display_name(owner, db) if owner else f"user-{item.owner_user_id}"
    return FavoriteResponse(
        id=item.id,
        owner_user_id=item.owner_user_id,
        owner_display_name=owner_name,
        opportunity_key=item.opportunity_key,
        title=item.title,
        company_name=item.company_name or "",
        location=item.location or "",
        type=item.type or "vacancy",
        tags=split_tags(item.tags_text or ""),
        created_at=item.created_at.isoformat(),
    )

def serialize_share(item: FavoriteShare, db: Session) -> FavoriteShareResponse:
    from_user = db.query(User).filter(User.id == item.from_user_id).first()
    from_name = get_display_name(from_user, db) if from_user else f"user-{item.from_user_id}"

    favorite = db.query(FavoriteItem).filter(FavoriteItem.id == item.favorite_item_id).first()
    if not favorite:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Favorite item was not found.",
        )

    return FavoriteShareResponse(
        id=item.id,
        from_user_id=item.from_user_id,
        from_display_name=from_name,
        to_user_id=item.to_user_id,
        comment=item.comment or "",
        created_at=item.created_at.isoformat(),
        favorite=serialize_favorite(favorite, db),
    )

@router.post(
    "/contacts",
    response_model=ContactResponse,
    responses={400: {"model": ErrorResponse}},
)
def add_contact(
    payload: ContactCreateRequest,
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    friend = db.query(User).filter(User.email == payload.friend_email).first()
    if not friend or friend.role != "seeker":
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Seeker with this email was not found.",
        )

    if friend.id == user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You cannot add yourself as contact.",
        )

    if not contact_exists(user.id, friend.id, db):
        db.add(SeekerContact(owner_user_id=user.id, friend_user_id=friend.id))
    if not contact_exists(friend.id, user.id, db):
        db.add(SeekerContact(owner_user_id=friend.id, friend_user_id=user.id))
    db.commit()

    profile = get_seeker_profile(friend.id, db)

    return ContactResponse(
        id=friend.id,
        user_id=friend.id,
        display_name=get_display_name(friend, db),
        email=friend.email,
        headline=profile.headline if profile and profile.headline else "",
        university=profile.university if profile and profile.university else "",
        course=profile.course if profile and profile.course else "",
        skills=[item.strip() for item in (profile.skills or "").split(",") if item.strip()] if profile else [],
    )

@router.get("/contacts/my", response_model=ContactListResponse)
def list_contacts(
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(SeekerContact)
        .filter(SeekerContact.owner_user_id == user.id)
        .order_by(SeekerContact.id.desc())
        .all()
    )

    items: list[ContactResponse] = []
    for row in rows:
        friend = ensure_seeker(row.friend_user_id, db)
        profile = get_seeker_profile(friend.id, db)
        items.append(
            ContactResponse(
                id=row.id,
                user_id=friend.id,
                display_name=get_display_name(friend, db),
                email=friend.email,
                headline=profile.headline if profile and profile.headline else "",
                university=profile.university if profile and profile.university else "",
                course=profile.course if profile and profile.course else "",
                skills=[item.strip() for item in (profile.skills or "").split(",") if item.strip()] if profile else [],
            )
        )

    return ContactListResponse(items=items, total=len(items))

@router.post(
    "/favorites",
    response_model=FavoriteResponse,
    responses={400: {"model": ErrorResponse}},
)
def add_favorite(
    payload: FavoriteCreateRequest,
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    existing = (
        db.query(FavoriteItem)
        .filter(
            FavoriteItem.owner_user_id == user.id,
            FavoriteItem.opportunity_key == payload.opportunity_key,
        )
        .first()
    )
    if existing:
        return serialize_favorite(existing, db)

    item = FavoriteItem(
        owner_user_id=user.id,
        opportunity_key=payload.opportunity_key,
        title=payload.title,
        company_name=payload.company_name,
        location=payload.location,
        type=payload.type,
        tags_text=join_tags(payload.tags),
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return serialize_favorite(item, db)

@router.delete("/favorites/by-key/{opportunity_key}", status_code=status.HTTP_204_NO_CONTENT)
def remove_favorite(
    opportunity_key: str,
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    item = (
        db.query(FavoriteItem)
        .filter(
            FavoriteItem.owner_user_id == user.id,
            FavoriteItem.opportunity_key == opportunity_key,
        )
        .first()
    )
    if not item:
        return

    db.query(FavoriteShare).filter(FavoriteShare.favorite_item_id == item.id).delete()
    db.delete(item)
    db.commit()

@router.get("/favorites/my", response_model=FavoriteListResponse)
def list_my_favorites(
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    items = (
        db.query(FavoriteItem)
        .filter(FavoriteItem.owner_user_id == user.id)
        .order_by(FavoriteItem.id.desc())
        .all()
    )
    serialized = [serialize_favorite(item, db) for item in items]
    return FavoriteListResponse(items=serialized, total=len(serialized))

@router.get("/favorites/feed", response_model=FavoriteListResponse)
def favorites_from_contacts(
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    contact_ids = [
        row.friend_user_id
        for row in db.query(SeekerContact)
        .filter(SeekerContact.owner_user_id == user.id)
        .all()
    ]
    if not contact_ids:
        return FavoriteListResponse(items=[], total=0)

    items = (
        db.query(FavoriteItem)
        .filter(FavoriteItem.owner_user_id.in_(contact_ids))
        .order_by(FavoriteItem.id.desc())
        .all()
    )
    serialized = [serialize_favorite(item, db) for item in items]
    return FavoriteListResponse(items=serialized, total=len(serialized))

@router.post(
    "/favorites/{favorite_id}/share",
    response_model=FavoriteShareResponse,
    responses={400: {"model": ErrorResponse}},
)
def share_favorite(
    favorite_id: int,
    payload: FavoriteShareCreateRequest,
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    favorite = (
        db.query(FavoriteItem)
        .filter(
            FavoriteItem.id == favorite_id,
            FavoriteItem.owner_user_id == user.id,
        )
        .first()
    )
    if not favorite:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Favorite item was not found.",
        )

    ensure_seeker(payload.to_user_id, db)
    if not contact_exists(user.id, payload.to_user_id, db):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You can share only with your contacts.",
        )

    share = FavoriteShare(
        from_user_id=user.id,
        to_user_id=payload.to_user_id,
        favorite_item_id=favorite.id,
        comment=payload.comment.strip(),
    )
    db.add(share)
    db.commit()
    db.refresh(share)
    return serialize_share(share, db)

@router.get("/favorites/shared-with-me", response_model=FavoriteShareListResponse)
def shares_for_current_user(
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    shares = (
        db.query(FavoriteShare)
        .filter(FavoriteShare.to_user_id == user.id)
        .order_by(FavoriteShare.id.desc())
        .all()
    )
    serialized = [serialize_share(item, db) for item in shares]
    return FavoriteShareListResponse(items=serialized, total=len(serialized))
