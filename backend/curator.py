from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from database import get_db
from models import CuratorProfile, EmployerProfile, Opportunity, SeekerProfile, User
from registration import ensure_email_is_unique
from schemas import ContentModerationRequest, CuratorCreateRequest, EmployerVerificationRequest, UserResponse
from security import build_user_response, hash_password, require_admin, require_role

router = APIRouter(prefix="/curators", tags=["curators"])

def _serialize_employer_for_curator(employer: EmployerProfile, owner: User | None, checked_by: str) -> dict:
    return {
        "id": employer.id,
        "user_id": employer.user_id,
        "company_name": employer.company_name,
        "display_name": employer.display_name,
        "website": employer.website,
        "inn": employer.inn,
        "company_email": employer.company_email,
        "verification_method": employer.verification_method,
        "verification_value": employer.verification_value,
        "verification_status": employer.verification_status,
        "verification_note": employer.verification_note,
        "moderation_status": employer.moderation_status,
        "moderation_note": employer.moderation_note,
        "is_public_profile": bool(employer.is_public_profile),
        "account_email": owner.email if owner else None,
        "checked_by": checked_by,
    }

def _serialize_seeker_for_curator(profile: SeekerProfile, owner: User | None, checked_by: str) -> dict:
    return {
        "id": profile.id,
        "user_id": profile.user_id,
        "display_name": profile.name,
        "university": profile.university,
        "faculty": profile.faculty,
        "course": profile.course,
        "headline": profile.headline,
        "about": profile.about,
        "skills": [item.strip() for item in (profile.skills or "").split(",") if item.strip()],
        "projects": [item.strip() for item in (profile.projects or "").splitlines() if item.strip()],
        "repos": [item.strip() for item in (profile.repos or "").splitlines() if item.strip()],
        "moderation_status": profile.moderation_status,
        "moderation_note": profile.moderation_note,
        "is_public_profile": bool(profile.is_public_profile),
        "account_email": owner.email if owner else None,
        "checked_by": checked_by,
    }

def _serialize_opportunity_for_curator(opportunity: Opportunity, owner: User | None, owner_profile: EmployerProfile | None, checked_by: str) -> dict:
    return {
        "id": opportunity.id,
        "owner_id": opportunity.owner_id,
        "title": opportunity.title,
        "type": opportunity.type,
        "company_name": opportunity.company_name,
        "status": opportunity.status,
        "moderation_status": opportunity.moderation_status,
        "moderation_note": opportunity.moderation_note,
        "location": opportunity.location,
        "created_at": opportunity.created_at.isoformat() if opportunity.created_at else None,
        "owner_display_name": owner_profile.display_name if owner_profile else None,
        "owner_company_name": owner_profile.company_name if owner_profile else opportunity.company_name,
        "owner_email": owner.email if owner else None,
        "checked_by": checked_by,
    }

@router.get("/profile", response_model=UserResponse)
def curator_profile(user: UserResponse = Depends(require_role("curator"))):
    return user

@router.get("/employers")
def list_employers_for_moderation(
    user: UserResponse = Depends(require_role("curator")),
    db: Session = Depends(get_db),
):
    employers = db.query(EmployerProfile).all()
    items = []
    for employer in employers:
        owner = db.query(User).filter(User.id == employer.user_id).first()
        items.append(_serialize_employer_for_curator(employer, owner, user.display_name))
    return items

@router.get("/profiles/employers")
def list_employer_profiles_for_content_moderation(
    user: UserResponse = Depends(require_role("curator")),
    db: Session = Depends(get_db),
):
    employers = db.query(EmployerProfile).order_by(EmployerProfile.id.desc()).all()
    owners = db.query(User).filter(User.id.in_([item.user_id for item in employers])).all() if employers else []
    owners_by_id = {item.id: item for item in owners}
    return [_serialize_employer_for_curator(item, owners_by_id.get(item.user_id), user.display_name) for item in employers]

@router.patch("/profiles/employers/{employer_id}/moderation")
def update_employer_content_moderation(
    employer_id: int,
    payload: ContentModerationRequest,
    user: UserResponse = Depends(require_role("curator")),
    db: Session = Depends(get_db),
):
    employer = db.query(EmployerProfile).filter(EmployerProfile.id == employer_id).first()
    if not employer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employer profile was not found.",
        )

    employer.moderation_status = payload.moderation_status
    employer.moderation_note = payload.moderation_note
    db.commit()

    return {
        "message": "Employer profile moderation updated.",
        "employer_id": employer.id,
        "moderation_status": employer.moderation_status,
        "moderation_note": employer.moderation_note,
        "updated_by": user.display_name,
    }

@router.get("/profiles/seekers")
def list_seeker_profiles_for_content_moderation(
    user: UserResponse = Depends(require_role("curator")),
    db: Session = Depends(get_db),
):
    seekers = db.query(SeekerProfile).order_by(SeekerProfile.id.desc()).all()
    owners = db.query(User).filter(User.id.in_([item.user_id for item in seekers])).all() if seekers else []
    owners_by_id = {item.id: item for item in owners}
    return [_serialize_seeker_for_curator(item, owners_by_id.get(item.user_id), user.display_name) for item in seekers]

@router.patch("/profiles/seekers/{seeker_id}/moderation")
def update_seeker_content_moderation(
    seeker_id: int,
    payload: ContentModerationRequest,
    user: UserResponse = Depends(require_role("curator")),
    db: Session = Depends(get_db),
):
    seeker = db.query(SeekerProfile).filter(SeekerProfile.id == seeker_id).first()
    if not seeker:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Seeker profile was not found.",
        )

    seeker.moderation_status = payload.moderation_status
    seeker.moderation_note = payload.moderation_note
    db.commit()

    return {
        "message": "Seeker profile moderation updated.",
        "seeker_id": seeker.id,
        "moderation_status": seeker.moderation_status,
        "moderation_note": seeker.moderation_note,
        "updated_by": user.display_name,
    }

@router.get("/opportunities")
def list_opportunities_for_content_moderation(
    user: UserResponse = Depends(require_role("curator")),
    db: Session = Depends(get_db),
):
    opportunities = db.query(Opportunity).order_by(Opportunity.id.desc()).all()
    owner_ids = [item.owner_id for item in opportunities]
    owners = db.query(User).filter(User.id.in_(owner_ids)).all() if owner_ids else []
    owner_profiles = db.query(EmployerProfile).filter(EmployerProfile.user_id.in_(owner_ids)).all() if owner_ids else []
    owners_by_id = {item.id: item for item in owners}
    owner_profiles_by_user_id = {item.user_id: item for item in owner_profiles}
    return [
        _serialize_opportunity_for_curator(
            item,
            owners_by_id.get(item.owner_id),
            owner_profiles_by_user_id.get(item.owner_id),
            user.display_name,
        )
        for item in opportunities
    ]

@router.patch("/opportunities/{opportunity_id}/moderation")
def update_opportunity_content_moderation(
    opportunity_id: int,
    payload: ContentModerationRequest,
    user: UserResponse = Depends(require_role("curator")),
    db: Session = Depends(get_db),
):
    opportunity = db.query(Opportunity).filter(Opportunity.id == opportunity_id).first()
    if not opportunity:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Opportunity was not found.",
        )

    opportunity.moderation_status = payload.moderation_status
    opportunity.moderation_note = payload.moderation_note
    db.commit()

    return {
        "message": "Opportunity moderation updated.",
        "opportunity_id": opportunity.id,
        "moderation_status": opportunity.moderation_status,
        "moderation_note": opportunity.moderation_note,
        "updated_by": user.display_name,
    }

@router.patch("/employers/{employer_id}/verification")
def update_employer_verification(
    employer_id: int,
    payload: EmployerVerificationRequest,
    user: UserResponse = Depends(require_role("curator")),
    db: Session = Depends(get_db),
):
    employer = db.query(EmployerProfile).filter(EmployerProfile.id == employer_id).first()
    if not employer:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employer was not found.",
        )

    employer.verification_status = payload.verification_status
    employer.verification_note = payload.verification_note
    db.commit()

    return {
        "message": "Employer verification status updated.",
        "employer_id": employer.id,
        "verification_status": employer.verification_status,
        "verification_note": employer.verification_note,
        "updated_by": user.display_name,
    }

@router.post("/create", response_model=UserResponse)
def create_curator(
    payload: CuratorCreateRequest,
    admin: UserResponse = Depends(require_admin),
    db: Session = Depends(get_db),
):
    ensure_email_is_unique(payload.email, db)

    user = User(
        email=payload.email,
        password=hash_password(payload.password),
        role="curator",
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    profile = CuratorProfile(
        user_id=user.id,
        display_name=payload.display_name,
        is_admin=0,
    )
    db.add(profile)
    db.commit()

    return build_user_response(user, db)
