from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session

from database import get_db
from models import (
    ChatMessage,
    ChatThread,
    EmployerProfile,
    Opportunity,
    OpportunityApplication,
    SeekerProfile,
    User,
)
from schemas import (
    ApplicationCreateRequest,
    ApplicationListResponse,
    ApplicationResponse,
    ApplicationStatusUpdateRequest,
    EmployerCandidateListResponse,
    EmployerCandidateResponse,
    ErrorResponse,
    UserResponse,
)
from security import get_display_name, require_role

router = APIRouter(prefix="/applications", tags=["applications"])

def split_csv(value: str | None) -> list[str]:
    return [item.strip() for item in (value or "").split(",") if item.strip()]

def split_multiline(value: str | None) -> list[str]:
    return [item.strip() for item in (value or "").splitlines() if item.strip()]

def serialize_application(
    item: OpportunityApplication,
    opportunity: Opportunity | None = None,
    company_name: str = "",
    profile_company_name: str = "",
) -> ApplicationResponse:
    resolved_company_name = (company_name or "").strip()
    if not resolved_company_name and opportunity is not None:
        resolved_company_name = (opportunity.company_name or "").strip()
    if profile_company_name.strip():
        normalized = resolved_company_name.lower()
        if (not resolved_company_name) or normalized.startswith("id ") or normalized.startswith("user "):
            resolved_company_name = profile_company_name.strip()

    return ApplicationResponse(
        id=item.id,
        opportunity_id=item.opportunity_id,
        seeker_user_id=item.seeker_user_id,
        status=item.status,
        created_at=item.created_at.isoformat(),
        company_name=resolved_company_name,
        opportunity_title=opportunity.title if opportunity else "",
        opportunity_type=opportunity.type if opportunity else "",
    )

@router.post(
    "",
    response_model=ApplicationResponse,
    responses={400: {"model": ErrorResponse}},
)
def create_application(
    payload: ApplicationCreateRequest,
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    opportunity = db.query(Opportunity).filter(Opportunity.id == payload.opportunity_id).first()
    if not opportunity:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Opportunity was not found.",
        )
    if opportunity.moderation_status != "approved" or opportunity.status != "active":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You can respond only to active approved opportunities.",
        )

    existing = (
        db.query(OpportunityApplication)
        .filter(
            OpportunityApplication.seeker_user_id == user.id,
            OpportunityApplication.opportunity_id == payload.opportunity_id,
        )
        .first()
    )
    if existing:
        return serialize_application(existing, opportunity, opportunity.company_name)

    item = OpportunityApplication(
        seeker_user_id=user.id,
        opportunity_id=payload.opportunity_id,
        status="pending",
    )
    db.add(item)
    db.flush()

    thread = (
        db.query(ChatThread)
        .filter(
            ChatThread.seeker_user_id == user.id,
            ChatThread.employer_user_id == opportunity.owner_id,
        )
        .first()
    )
    if not thread:
        thread = ChatThread(
            seeker_user_id=user.id,
            employer_user_id=opportunity.owner_id,
            opportunity_id=opportunity.id,
            subject=opportunity.title,
        )
        db.add(thread)
        db.flush()

    seeker_user = db.query(User).filter(User.id == user.id).first()
    seeker_name = get_display_name(seeker_user, db) if seeker_user else f"User {user.id}"
    employer_profile = db.query(EmployerProfile).filter(EmployerProfile.user_id == opportunity.owner_id).first()
    company_name = employer_profile.company_name if employer_profile else (opportunity.company_name or "Компания")
    assistant_body = (
        f"HireChat Assistant: новый отклик на вакансию '{opportunity.title}'. "
        f"Кандидат: {seeker_name} ({user.email}). Компания: {company_name}."
    )
    message = ChatMessage(
        thread_id=thread.id,
        sender_user_id=opportunity.owner_id,
        body=assistant_body,
    )
    db.add(message)
    db.flush()
    thread.updated_at = message.created_at

    db.commit()
    db.refresh(item)
    return serialize_application(item, opportunity, opportunity.company_name)

@router.get("/me", response_model=ApplicationListResponse)
def list_my_applications(
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    items = (
        db.query(OpportunityApplication)
        .filter(OpportunityApplication.seeker_user_id == user.id)
        .order_by(OpportunityApplication.id.desc())
        .all()
    )
    opportunity_ids = [item.opportunity_id for item in items]
    opportunities = (
        db.query(Opportunity)
        .filter(Opportunity.id.in_(opportunity_ids))
        .all()
        if opportunity_ids
        else []
    )
    opportunities_by_id = {item.id: item for item in opportunities}
    owner_ids = [item.owner_id for item in opportunities if item.owner_id]
    employer_profiles = (
        db.query(EmployerProfile)
        .filter(EmployerProfile.user_id.in_(owner_ids))
        .all()
        if owner_ids
        else []
    )
    employer_company_by_owner = {item.user_id: item.company_name for item in employer_profiles}
    serialized = [
        serialize_application(
            item,
            opportunities_by_id.get(item.opportunity_id),
            opportunities_by_id.get(item.opportunity_id).company_name if opportunities_by_id.get(item.opportunity_id) else "",
            employer_company_by_owner.get(opportunities_by_id.get(item.opportunity_id).owner_id, "")
            if opportunities_by_id.get(item.opportunity_id)
            else "",
        )
        for item in items
    ]
    return ApplicationListResponse(items=serialized, total=len(serialized))

@router.post(
    "/{application_id}/withdraw",
    response_model=ApplicationResponse,
    responses={400: {"model": ErrorResponse}},
)
def withdraw_my_application(
    application_id: int,
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    item = (
        db.query(OpportunityApplication)
        .filter(
            OpportunityApplication.id == application_id,
            OpportunityApplication.seeker_user_id == user.id,
        )
        .first()
    )
    if not item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Application was not found.",
        )

    opportunity = db.query(Opportunity).filter(Opportunity.id == item.opportunity_id).first()
    if not opportunity:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Opportunity was not found.",
        )

    item.status = "withdrawn"
    db.commit()
    db.refresh(item)

    return serialize_application(item, opportunity, opportunity.company_name)

@router.get("/employer/candidates", response_model=EmployerCandidateListResponse)
def list_employer_candidates(
    user: UserResponse = Depends(require_role("employer")),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(
            OpportunityApplication.seeker_user_id.label("user_id"),
            func.count(OpportunityApplication.id).label("applications_count"),
            func.max(OpportunityApplication.created_at).label("last_applied_at"),
        )
        .join(Opportunity, Opportunity.id == OpportunityApplication.opportunity_id)
        .filter(Opportunity.owner_id == user.id)
        .group_by(OpportunityApplication.seeker_user_id)
        .order_by(func.max(OpportunityApplication.created_at).desc())
        .all()
    )
    application_stats = {
        int(row.user_id): {
            "applications_count": int(row.applications_count or 0),
            "last_applied_at": row.last_applied_at.isoformat() if row.last_applied_at else "",
        }
        for row in rows
    }

    items: list[EmployerCandidateResponse] = []
    seeker_rows = (
        db.query(User, SeekerProfile)
        .join(SeekerProfile, SeekerProfile.user_id == User.id)
        .filter(User.role == "seeker")
        .order_by(User.id.desc())
        .all()
    )
    for seeker_user, seeker_profile in seeker_rows:
        stats = application_stats.get(seeker_user.id, {})
        has_catalog_data = any(
            [
                seeker_profile.headline,
                seeker_profile.about,
                seeker_profile.location,
                seeker_profile.phone,
                seeker_profile.telegram,
                seeker_profile.github,
                seeker_profile.skills,
                seeker_profile.projects,
                seeker_profile.repos,
            ]
        )
        if not has_catalog_data and int(stats.get("applications_count", 0)) <= 0:
            continue

        items.append(
            EmployerCandidateResponse(
                user_id=seeker_user.id,
                display_name=get_display_name(seeker_user, db),
                email=seeker_user.email,
                university=seeker_profile.university,
                faculty=seeker_profile.faculty,
                course=seeker_profile.course,
                headline=seeker_profile.headline or "",
                about=seeker_profile.about or "",
                location=seeker_profile.location or "",
                location_type=seeker_profile.location_type or "remote",
                experience=seeker_profile.experience or "junior",
                skills=split_csv(seeker_profile.skills),
                projects=split_multiline(seeker_profile.projects),
                repos=split_multiline(seeker_profile.repos),
                phone=seeker_profile.phone or "",
                telegram=seeker_profile.telegram or "",
                github=seeker_profile.github or "",
                is_contacts_visible=bool(getattr(seeker_profile, "is_contacts_visible", 1)),
                applications_count=int(stats.get("applications_count", 0)),
                last_applied_at=str(stats.get("last_applied_at", "")),
            )
        )

    items.sort(
        key=lambda item: (
            -item.applications_count,
            item.display_name.lower(),
            item.user_id,
        )
    )
    return EmployerCandidateListResponse(items=items, total=len(items))

@router.get("/employer/opportunity/{opportunity_id}")
def list_applications_for_employer_opportunity(
    opportunity_id: int,
    user: UserResponse = Depends(require_role("employer")),
    db: Session = Depends(get_db),
):
    opportunity = db.query(Opportunity).filter(Opportunity.id == opportunity_id).first()
    if not opportunity:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Opportunity was not found.",
        )
    if opportunity.owner_id != user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied.",
        )

    items = (
        db.query(OpportunityApplication)
        .filter(OpportunityApplication.opportunity_id == opportunity_id)
        .order_by(OpportunityApplication.created_at.desc(), OpportunityApplication.id.desc())
        .all()
    )
    seeker_ids = [item.seeker_user_id for item in items]
    seekers = db.query(User).filter(User.id.in_(seeker_ids)).all() if seeker_ids else []
    seeker_map = {item.id: item for item in seekers}

    result = []
    for item in items:
        seeker = seeker_map.get(item.seeker_user_id)
        result.append(
            {
                "application_id": item.id,
                "seeker_user_id": item.seeker_user_id,
                "seeker_name": get_display_name(seeker, db) if seeker else f"User {item.seeker_user_id}",
                "seeker_email": seeker.email if seeker else "",
                "status": item.status,
                "created_at": item.created_at.isoformat(),
            }
        )

    return {"items": result, "total": len(result)}

@router.patch(
    "/{application_id}/status",
    response_model=ApplicationResponse,
    responses={400: {"model": ErrorResponse}},
)
def update_application_status(
    application_id: int,
    payload: ApplicationStatusUpdateRequest,
    user: UserResponse = Depends(require_role("employer")),
    db: Session = Depends(get_db),
):
    item = db.query(OpportunityApplication).filter(OpportunityApplication.id == application_id).first()
    if not item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Application was not found.",
        )

    opportunity = db.query(Opportunity).filter(Opportunity.id == item.opportunity_id).first()
    if not opportunity:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Opportunity was not found.",
        )

    if opportunity.owner_id != user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied.",
        )

    item.status = payload.status
    db.commit()
    db.refresh(item)

    return serialize_application(item, opportunity, opportunity.company_name)
