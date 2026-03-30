from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import and_, or_
from sqlalchemy.orm import Session

from database import get_db
from models import ChatMessage, ChatThread, EmployerProfile, Opportunity, SeekerProfile, User
from schemas import (
    ChatDirectoryItem,
    ChatDirectoryResponse,
    ChatMessageCreateRequest,
    ChatMessageResponse,
    ChatThreadCreateRequest,
    ChatThreadListResponse,
    ChatThreadResponse,
    ErrorResponse,
    UserResponse,
)
from security import get_current_user, get_display_name, require_role

router = APIRouter(prefix="/chat", tags=["chat"])

def get_user_or_404(user_id: int, db: Session) -> User:
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User was not found.",
        )
    return user

def get_thread_or_404(thread_id: int, db: Session) -> ChatThread:
    thread = db.query(ChatThread).filter(ChatThread.id == thread_id).first()
    if not thread:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Chat thread was not found.",
        )
    return thread

def ensure_thread_access(thread: ChatThread, user: UserResponse) -> None:
    if user.id not in {thread.seeker_user_id, thread.employer_user_id}:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied.",
        )

def build_headline(user: User, db: Session) -> str:
    if user.role == "employer":
        profile = db.query(EmployerProfile).filter(EmployerProfile.user_id == user.id).first()
        if profile:
            return f"{profile.company_name} • {profile.verification_status}"
    if user.role == "seeker":
        profile = db.query(SeekerProfile).filter(SeekerProfile.user_id == user.id).first()
        if profile:
            skills = [item.strip() for item in profile.skills.split(",") if item.strip()]
            primary = ", ".join(skills[:3]) if skills else "Open to opportunities"
            return f"{profile.university} • {primary}"
    return user.email

def serialize_directory_item(user: User, db: Session) -> ChatDirectoryItem:
    employer_profile = None
    seeker_profile = None

    if user.role == "employer":
        employer_profile = db.query(EmployerProfile).filter(EmployerProfile.user_id == user.id).first()
    if user.role == "seeker":
        seeker_profile = db.query(SeekerProfile).filter(SeekerProfile.user_id == user.id).first()

    return ChatDirectoryItem(
        user_id=user.id,
        display_name=get_display_name(user, db),
        role=user.role,
        email=user.email,
        company_name=employer_profile.company_name if employer_profile else None,
        university=seeker_profile.university if seeker_profile else None,
        headline=build_headline(user, db),
    )

def serialize_message(message: ChatMessage, viewer_id: int, db: Session) -> ChatMessageResponse:
    sender = get_user_or_404(message.sender_user_id, db)
    return ChatMessageResponse(
        id=message.id,
        thread_id=message.thread_id,
        sender_user_id=message.sender_user_id,
        sender_display_name=get_display_name(sender, db),
        body=message.body,
        created_at=message.created_at.isoformat(),
        is_own=message.sender_user_id == viewer_id,
    )

def build_subject(thread: ChatThread, db: Session) -> str:
    if thread.subject:
        return thread.subject

    if thread.opportunity_id:
        opportunity = db.query(Opportunity).filter(Opportunity.id == thread.opportunity_id).first()
        if opportunity:
            return opportunity.title

    return "Hiring conversation"

def serialize_thread(thread: ChatThread, viewer_id: int, db: Session) -> ChatThreadResponse:
    participant_id = (
        thread.employer_user_id if viewer_id == thread.seeker_user_id else thread.seeker_user_id
    )
    participant = get_user_or_404(participant_id, db)
    last_message = (
        db.query(ChatMessage)
        .filter(ChatMessage.thread_id == thread.id)
        .order_by(ChatMessage.created_at.desc(), ChatMessage.id.desc())
        .first()
    )
    message_count = db.query(ChatMessage).filter(ChatMessage.thread_id == thread.id).count()

    return ChatThreadResponse(
        id=thread.id,
        subject=build_subject(thread, db),
        created_at=thread.created_at.isoformat(),
        updated_at=thread.updated_at.isoformat(),
        participant=serialize_directory_item(participant, db),
        last_message=serialize_message(last_message, viewer_id, db) if last_message else None,
        unread_count=0,
        message_count=message_count,
    )

def validate_counterpart(current_user: UserResponse, other_user: User) -> tuple[int, int]:
    if other_user.id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You cannot create a chat with yourself.",
        )

    if current_user.role == "employer" and other_user.role == "employer":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Employers can only start chats with seekers.",
        )

    if current_user.role == "seeker" and other_user.role == "seeker":
        first_id, second_id = sorted([current_user.id, other_user.id])
        return first_id, second_id

    if current_user.role == "seeker":
        return current_user.id, other_user.id

    return other_user.id, current_user.id

@router.get("/directory", response_model=ChatDirectoryResponse)
def list_directory(
    search: str = Query(default="", max_length=120),
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    return _list_directory("employer", search, db)

@router.get("/directory/employers", response_model=ChatDirectoryResponse)
def list_employers(
    search: str = Query(default="", max_length=120),
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    return _list_directory("employer", search, db)

@router.get("/directory/seekers", response_model=ChatDirectoryResponse)
def list_seekers(
    search: str = Query(default="", max_length=120),
    user: UserResponse = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return _list_directory("seeker", search, db)

def _list_directory(target_role: str, search: str, db: Session) -> ChatDirectoryResponse:
    normalized = search.strip()
    query = db.query(User).filter(User.role == target_role)
    if target_role == "employer":
        query = query.join(EmployerProfile, EmployerProfile.user_id == User.id).filter(
            EmployerProfile.moderation_status == "approved",
            EmployerProfile.is_public_profile == 1,
        )
    else:
        query = query.join(SeekerProfile, SeekerProfile.user_id == User.id).filter(
            SeekerProfile.moderation_status == "approved",
            SeekerProfile.is_public_profile == 1,
        )

    if normalized:
        pattern = f"%{normalized}%"
        if target_role == "employer":
            query = query.filter(
                or_(
                    User.email.ilike(pattern),
                    EmployerProfile.display_name.ilike(pattern),
                    EmployerProfile.company_name.ilike(pattern),
                )
            )
        else:
            query = query.filter(
                or_(
                    User.email.ilike(pattern),
                    SeekerProfile.name.ilike(pattern),
                    SeekerProfile.university.ilike(pattern),
                    SeekerProfile.skills.ilike(pattern),
                )
            )

    users = query.order_by(User.id.desc()).limit(20).all()
    items = [serialize_directory_item(item, db) for item in users]
    return ChatDirectoryResponse(items=items, total=len(items))

@router.get("/threads", response_model=ChatThreadListResponse)
def list_threads(
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    return _list_threads(user, db)

@router.get("/threads/seeker", response_model=ChatThreadListResponse)
def list_threads_for_seeker(
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    return _list_threads(user, db)

@router.get("/threads/employer", response_model=ChatThreadListResponse)
def list_threads_for_employer(
    user: UserResponse = Depends(require_role("employer")),
    db: Session = Depends(get_db),
):
    return _list_threads(user, db)

def _list_threads(user: UserResponse, db: Session) -> ChatThreadListResponse:
    filters = (
        or_(ChatThread.seeker_user_id == user.id, ChatThread.employer_user_id == user.id)
        if user.role == "seeker"
        else ChatThread.employer_user_id == user.id
    )
    threads = (
        db.query(ChatThread)
        .filter(filters)
        .order_by(ChatThread.updated_at.desc(), ChatThread.id.desc())
        .all()
    )
    items = [serialize_thread(thread, user.id, db) for thread in threads]
    return ChatThreadListResponse(items=items, total=len(items))

@router.post(
    "/threads",
    response_model=ChatThreadResponse,
    responses={400: {"model": ErrorResponse}},
)
def create_thread_for_seeker(
    payload: ChatThreadCreateRequest,
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    return _create_thread(payload, user, db)

@router.post(
    "/threads/employer",
    response_model=ChatThreadResponse,
    responses={400: {"model": ErrorResponse}},
)
def create_thread_for_employer(
    payload: ChatThreadCreateRequest,
    user: UserResponse = Depends(require_role("employer")),
    db: Session = Depends(get_db),
):
    return _create_thread(payload, user, db)

def _create_thread(
    payload: ChatThreadCreateRequest,
    user: UserResponse,
    db: Session,
) -> ChatThreadResponse:
    other_user = get_user_or_404(payload.participant_user_id, db)
    seeker_id, employer_id = validate_counterpart(user, other_user)

    existing = (
        db.query(ChatThread)
        .filter(
            and_(
                ChatThread.seeker_user_id == seeker_id,
                ChatThread.employer_user_id == employer_id,
            )
        )
        .first()
    )
    if existing:
        existing_message = ChatMessage(
            thread_id=existing.id,
            sender_user_id=user.id,
            body=payload.opening_message,
        )
        db.add(existing_message)
        db.flush()
        existing.updated_at = existing_message.created_at
        db.commit()
        db.refresh(existing)
        return serialize_thread(existing, user.id, db)

    subject = "Hiring conversation"
    if payload.opportunity_id:
        opportunity = db.query(Opportunity).filter(Opportunity.id == payload.opportunity_id).first()
        if opportunity:
            subject = opportunity.title

    thread = ChatThread(
        seeker_user_id=seeker_id,
        employer_user_id=employer_id,
        opportunity_id=payload.opportunity_id,
        subject=subject,
    )
    db.add(thread)
    db.flush()

    message = ChatMessage(
        thread_id=thread.id,
        sender_user_id=user.id,
        body=payload.opening_message,
    )
    db.add(message)
    db.flush()

    thread.updated_at = message.created_at
    db.commit()
    db.refresh(thread)
    return serialize_thread(thread, user.id, db)

@router.get("/threads/{thread_id}/messages", response_model=list[ChatMessageResponse])
def list_messages(
    thread_id: int,
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    return _list_messages(thread_id, user, db)

@router.get("/threads/employer/{thread_id}/messages", response_model=list[ChatMessageResponse])
def list_messages_for_employer(
    thread_id: int,
    user: UserResponse = Depends(require_role("employer")),
    db: Session = Depends(get_db),
):
    return _list_messages(thread_id, user, db)

def _list_messages(thread_id: int, user: UserResponse, db: Session) -> list[ChatMessageResponse]:
    thread = get_thread_or_404(thread_id, db)
    ensure_thread_access(thread, user)
    messages = (
        db.query(ChatMessage)
        .filter(ChatMessage.thread_id == thread.id)
        .order_by(ChatMessage.created_at.asc(), ChatMessage.id.asc())
        .all()
    )
    return [serialize_message(message, user.id, db) for message in messages]

@router.post(
    "/threads/{thread_id}/messages",
    response_model=ChatMessageResponse,
    responses={400: {"model": ErrorResponse}},
)
def send_message(
    thread_id: int,
    payload: ChatMessageCreateRequest,
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    return _send_message(thread_id, payload, user, db)

@router.post(
    "/threads/employer/{thread_id}/messages",
    response_model=ChatMessageResponse,
    responses={400: {"model": ErrorResponse}},
)
def send_message_for_employer(
    thread_id: int,
    payload: ChatMessageCreateRequest,
    user: UserResponse = Depends(require_role("employer")),
    db: Session = Depends(get_db),
):
    return _send_message(thread_id, payload, user, db)

def _send_message(
    thread_id: int,
    payload: ChatMessageCreateRequest,
    user: UserResponse,
    db: Session,
) -> ChatMessageResponse:
    thread = get_thread_or_404(thread_id, db)
    ensure_thread_access(thread, user)

    message = ChatMessage(
        thread_id=thread.id,
        sender_user_id=user.id,
        body=payload.body,
    )
    db.add(message)
    db.flush()

    thread.updated_at = message.created_at
    db.commit()
    db.refresh(message)

    return serialize_message(message, user.id, db)

@router.delete("/threads/{thread_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_thread_for_seeker(
    thread_id: int,
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    _delete_thread(thread_id, user, db)

@router.delete("/threads/employer/{thread_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_thread_for_employer(
    thread_id: int,
    user: UserResponse = Depends(require_role("employer")),
    db: Session = Depends(get_db),
):
    _delete_thread(thread_id, user, db)

def _delete_thread(thread_id: int, user: UserResponse, db: Session) -> None:
    thread = get_thread_or_404(thread_id, db)
    ensure_thread_access(thread, user)
    db.query(ChatMessage).filter(ChatMessage.thread_id == thread.id).delete()
    db.delete(thread)
    db.commit()

@router.delete("/threads/{thread_id}/messages", status_code=status.HTTP_204_NO_CONTENT)
def clear_thread_for_seeker(
    thread_id: int,
    user: UserResponse = Depends(require_role("seeker")),
    db: Session = Depends(get_db),
):
    _clear_thread_messages(thread_id, user, db)

@router.delete("/threads/employer/{thread_id}/messages", status_code=status.HTTP_204_NO_CONTENT)
def clear_thread_for_employer(
    thread_id: int,
    user: UserResponse = Depends(require_role("employer")),
    db: Session = Depends(get_db),
):
    _clear_thread_messages(thread_id, user, db)

def _clear_thread_messages(thread_id: int, user: UserResponse, db: Session) -> None:
    thread = get_thread_or_404(thread_id, db)
    ensure_thread_access(thread, user)
    db.query(ChatMessage).filter(ChatMessage.thread_id == thread.id).delete()
    thread.updated_at = thread.created_at
    db.commit()
