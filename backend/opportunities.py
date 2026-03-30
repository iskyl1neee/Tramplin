from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from datetime import datetime, timezone
import json

from database import get_db
from models import ChatMessage, ChatThread, EmployerProfile, Opportunity, OpportunityApplication, User
from schemas import (
    ErrorResponse,
    OpportunityCreateRequest,
    OpportunityListResponse,
    OpportunityResponse,
    UserResponse,
)
from security import require_role

router = APIRouter(prefix="/opportunities", tags=["opportunities"])

def split_multiline(value: str) -> list[str]:
    return [item.strip() for item in value.split("\n") if item.strip()]

def join_multiline(values: list[str]) -> str:
    return "\n".join(value.strip() for value in values if value.strip())

def join_tags(values: list[str]) -> str:
    return ",".join(value.strip() for value in values if value.strip())

def split_tags(value: str) -> list[str]:
    return [item.strip() for item in value.split(",") if item.strip()]


def dumps_json(value: list[dict]) -> str:
    return json.dumps(value, ensure_ascii=False)


def loads_json(value: str | None) -> list[dict]:
    if not value:
        return []
    try:
        parsed = json.loads(value)
    except json.JSONDecodeError:
        return []
    return parsed if isinstance(parsed, list) else []

def serialize_opportunity(opportunity: Opportunity, contact_email: str = "") -> OpportunityResponse:
    coords = None
    if opportunity.latitude and opportunity.longitude:
        coords = [float(opportunity.latitude), float(opportunity.longitude)]

    created_at = opportunity.created_at or datetime.now(timezone.utc)

    structured_tags = loads_json(opportunity.structured_tags_json)
    legacy_tags = split_tags(opportunity.tags_text)
    tags = [item.get("name", "").strip() for item in structured_tags if isinstance(item, dict) and item.get("name")]
    if not tags:
        tags = legacy_tags

    return OpportunityResponse(
        id=opportunity.id,
        type=opportunity.type,
        title=opportunity.title,
        company=opportunity.company_name,
        contact_email=contact_email,
        salary=opportunity.salary_text or "",
        fullDesc=opportunity.description,
        requirements=split_multiline(opportunity.requirements_text),
        conditions=split_multiline(opportunity.conditions_text),
        tags=tags,
        endDate=opportunity.end_date,
        eventDate=opportunity.event_date,
        mediaContent=loads_json(opportunity.media_content_json),
        infoResources=loads_json(opportunity.info_resources_json),
        organizerContacts=loads_json(opportunity.organizer_contacts_json),
        structuredTags=structured_tags,
        employment=loads_json(opportunity.employment_formats_json),
        location=opportunity.location,
        locationType=opportunity.location_type,
        experience=opportunity.experience,
        coords=coords,
        status=opportunity.status,
        moderation_status=opportunity.moderation_status or "approved",
        moderation_note=opportunity.moderation_note or "",
        owner_id=opportunity.owner_id,
        created_at=created_at.isoformat(),
    )

def get_employer_profile(user_id: int, db: Session) -> EmployerProfile:
    profile = db.query(EmployerProfile).filter(EmployerProfile.user_id == user_id).first()
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employer profile was not found.",
        )
    return profile

def ensure_verified_employer(profile: EmployerProfile) -> None:
    if profile.verification_status != "approved":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Company verification is required before publishing opportunities.",
        )

@router.get("", response_model=OpportunityListResponse)
def list_opportunities(
    type: str | None = Query(default=None),
    status_filter: str | None = Query(default="active", alias="status"),
    db: Session = Depends(get_db),
):
    query = db.query(Opportunity).filter(Opportunity.moderation_status == "approved")

    if type:
        query = query.filter(Opportunity.type == type)

    if status_filter:
        query = query.filter(Opportunity.status == status_filter)

    items = query.order_by(Opportunity.id.desc()).all()
    owner_ids = {item.owner_id for item in items}
    users = db.query(User).filter(User.id.in_(owner_ids)).all() if owner_ids else []
    email_by_user_id = {user.id: user.email for user in users}
    serialized = [serialize_opportunity(item, email_by_user_id.get(item.owner_id, "")) for item in items]
    return OpportunityListResponse(items=serialized, total=len(serialized))

@router.get("/employer/my", response_model=OpportunityListResponse)
def list_my_opportunities(
    user: UserResponse = Depends(require_role("employer")),
    db: Session = Depends(get_db),
):
    items = (
        db.query(Opportunity)
        .filter(Opportunity.owner_id == user.id)
        .order_by(Opportunity.id.desc())
        .all()
    )
    serialized = [serialize_opportunity(item, user.email) for item in items]
    return OpportunityListResponse(items=serialized, total=len(serialized))


@router.get("/employer/my/{opportunity_id}", response_model=OpportunityResponse)
def get_my_opportunity(
    opportunity_id: int,
    user: UserResponse = Depends(require_role("employer")),
    db: Session = Depends(get_db),
):
    opportunity = (
        db.query(Opportunity)
        .filter(
            Opportunity.id == opportunity_id,
            Opportunity.owner_id == user.id,
        )
        .first()
    )
    if not opportunity:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Opportunity was not found.",
        )

    employer_profile = get_employer_profile(user.id, db)
    return serialize_opportunity(opportunity, employer_profile.company_email)

@router.get("/{opportunity_id}", response_model=OpportunityResponse)
def get_opportunity(opportunity_id: int, db: Session = Depends(get_db)):
    opportunity = (
        db.query(Opportunity)
        .filter(
            Opportunity.id == opportunity_id,
            Opportunity.moderation_status == "approved",
        )
        .first()
    )
    if not opportunity:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Opportunity was not found.",
        )
    owner = db.query(User).filter(User.id == opportunity.owner_id).first()
    return serialize_opportunity(opportunity, owner.email if owner else "")

@router.post(
    "",
    response_model=OpportunityResponse,
    responses={400: {"model": ErrorResponse}},
)
def create_opportunity(
    payload: OpportunityCreateRequest,
    user: UserResponse = Depends(require_role("employer")),
    db: Session = Depends(get_db),
):
    employer_profile = get_employer_profile(user.id, db)
    ensure_verified_employer(employer_profile)

    latitude = None
    longitude = None
    if payload.coords:
        latitude = str(payload.coords[0])
        longitude = str(payload.coords[1])

    opportunity = Opportunity(
        owner_id=user.id,
        title=payload.title,
        company_name=employer_profile.company_name,
        salary_text=payload.salary,
        description=payload.fullDesc,
        requirements_text=join_multiline(payload.requirements),
        conditions_text=join_multiline(payload.conditions),
        tags_text=join_tags([item.name for item in payload.structuredTags] or payload.tags),
        end_date=payload.endDate,
        event_date=payload.eventDate,
        media_content_json=dumps_json([item.model_dump() for item in payload.mediaContent]),
        info_resources_json=dumps_json([item.model_dump() for item in payload.infoResources]),
        organizer_contacts_json=dumps_json([item.model_dump() for item in payload.organizerContacts]),
        structured_tags_json=dumps_json([item.model_dump() for item in payload.structuredTags]),
        employment_formats_json=dumps_json([item.model_dump() for item in payload.employment]),
        type=payload.type,
        location=payload.location,
        location_type=payload.locationType,
        experience=payload.experience,
        latitude=latitude,
        longitude=longitude,
        status=payload.status,
        moderation_status="pending",
        moderation_note="Awaiting curator review.",
    )
    db.add(opportunity)
    db.commit()
    db.refresh(opportunity)

    return serialize_opportunity(opportunity, employer_profile.company_email)

@router.put(
    "/{opportunity_id}",
    response_model=OpportunityResponse,
    responses={400: {"model": ErrorResponse}},
)
def update_opportunity(
    opportunity_id: int,
    payload: OpportunityCreateRequest,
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
            detail="You can edit only your own opportunities.",
        )

    employer_profile = get_employer_profile(user.id, db)
    ensure_verified_employer(employer_profile)

    opportunity.title = payload.title
    opportunity.company_name = employer_profile.company_name
    opportunity.salary_text = payload.salary
    opportunity.description = payload.fullDesc
    opportunity.requirements_text = join_multiline(payload.requirements)
    opportunity.conditions_text = join_multiline(payload.conditions)
    opportunity.tags_text = join_tags([item.name for item in payload.structuredTags] or payload.tags)
    opportunity.end_date = payload.endDate
    opportunity.event_date = payload.eventDate
    opportunity.media_content_json = dumps_json([item.model_dump() for item in payload.mediaContent])
    opportunity.info_resources_json = dumps_json([item.model_dump() for item in payload.infoResources])
    opportunity.organizer_contacts_json = dumps_json([item.model_dump() for item in payload.organizerContacts])
    opportunity.structured_tags_json = dumps_json([item.model_dump() for item in payload.structuredTags])
    opportunity.employment_formats_json = dumps_json([item.model_dump() for item in payload.employment])
    opportunity.type = payload.type
    opportunity.location = payload.location
    opportunity.location_type = payload.locationType
    opportunity.experience = payload.experience
    opportunity.status = payload.status
    opportunity.moderation_status = "pending"
    opportunity.moderation_note = "Updated by employer and sent for re-review."
    if payload.coords:
        opportunity.latitude = str(payload.coords[0])
        opportunity.longitude = str(payload.coords[1])
    else:
        opportunity.latitude = None
        opportunity.longitude = None

    db.commit()
    db.refresh(opportunity)

    return serialize_opportunity(opportunity, employer_profile.company_email)

@router.delete(
    "/{opportunity_id}",
    responses={400: {"model": ErrorResponse}},
)
def delete_opportunity(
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
            detail="You can delete only your own opportunities.",
        )

    thread_ids = [
        item.id
        for item in db.query(ChatThread.id)
        .filter(ChatThread.opportunity_id == opportunity_id)
        .all()
    ]
    if thread_ids:
        db.query(ChatMessage).filter(ChatMessage.thread_id.in_(thread_ids)).delete(synchronize_session=False)
        db.query(ChatThread).filter(ChatThread.id.in_(thread_ids)).delete(synchronize_session=False)

    db.query(OpportunityApplication).filter(
        OpportunityApplication.opportunity_id == opportunity_id
    ).delete(synchronize_session=False)
    db.delete(opportunity)
    db.commit()

    return {"message": "Opportunity deleted."}
