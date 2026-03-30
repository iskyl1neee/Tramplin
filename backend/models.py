from datetime import datetime, timezone

from sqlalchemy import Column, DateTime, ForeignKey, Integer, String, Text, UniqueConstraint

from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    email = Column(String, unique=True, nullable=False)
    password = Column(String, nullable=False)
    role = Column(String, nullable=False)

class SeekerProfile(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    university = Column(String, nullable=False)
    faculty = Column(String, nullable=False)
    course = Column(String, nullable=False)
    skills = Column(String, nullable=False)
    headline = Column(String, nullable=False, default="")
    about = Column(Text, nullable=False, default="")
    location = Column(String, nullable=False, default="")
    location_type = Column(String, nullable=False, default="remote")
    experience = Column(String, nullable=False, default="junior")
    projects = Column(Text, nullable=False, default="")
    repos = Column(Text, nullable=False, default="")
    phone = Column(String, nullable=False, default="")
    telegram = Column(String, nullable=False, default="")
    github = Column(String, nullable=False, default="")
    moderation_status = Column(String, nullable=False, default="approved")
    moderation_note = Column(String, nullable=False, default="")
    is_public_profile = Column(Integer, nullable=False, default=1)
    is_resume_visible = Column(Integer, nullable=False, default=0)
    is_responses_visible = Column(Integer, nullable=False, default=0)
    is_favorites_visible = Column(Integer, nullable=False, default=0)
    is_contacts_visible = Column(Integer, nullable=False, default=1)
    email_notifications_enabled = Column(Integer, nullable=False, default=1)
    response_notifications_enabled = Column(Integer, nullable=False, default=1)

class EmployerProfile(Base):
    __tablename__ = "employers"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    display_name = Column(String, nullable=False)
    company_name = Column(String, nullable=False)
    website = Column(String, nullable=False)
    inn = Column(String, nullable=False)
    company_email = Column(String, nullable=False)
    verification_method = Column(String, nullable=False, default="email")
    verification_value = Column(String, nullable=False, default="")
    verification_status = Column(String, nullable=False, default="pending")
    verification_note = Column(String, nullable=False, default="")
    moderation_status = Column(String, nullable=False, default="approved")
    moderation_note = Column(String, nullable=False, default="")
    is_public_profile = Column(Integer, nullable=False, default=1)
    email_notifications_enabled = Column(Integer, nullable=False, default=1)
    response_notifications_enabled = Column(Integer, nullable=False, default=1)

class CuratorProfile(Base):
    __tablename__ = "curators"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    display_name = Column(String, nullable=False)
    is_admin = Column(Integer, nullable=False, default=0)

def utc_now():
    return datetime.now(timezone.utc)

class Opportunity(Base):
    __tablename__ = "opportunities"

    id = Column(Integer, primary_key=True)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    company_name = Column(String, nullable=False)
    salary_text = Column(String, nullable=True)
    description = Column(Text, nullable=False)
    requirements_text = Column(Text, nullable=False, default="")
    conditions_text = Column(Text, nullable=False, default="")
    tags_text = Column(Text, nullable=False, default="")
    end_date = Column(String, nullable=True)
    event_date = Column(String, nullable=True)
    media_content_json = Column(Text, nullable=False, default="[]")
    info_resources_json = Column(Text, nullable=False, default="[]")
    organizer_contacts_json = Column(Text, nullable=False, default="[]")
    structured_tags_json = Column(Text, nullable=False, default="[]")
    employment_formats_json = Column(Text, nullable=False, default="[]")
    type = Column(String, nullable=False)
    location = Column(String, nullable=False)
    location_type = Column(String, nullable=False)
    experience = Column(String, nullable=False)
    latitude = Column(String, nullable=True)
    longitude = Column(String, nullable=True)
    status = Column(String, nullable=False, default="active")
    moderation_status = Column(String, nullable=False, default="approved")
    moderation_note = Column(String, nullable=False, default="")
    created_at = Column(DateTime, nullable=False, default=utc_now)

class SeekerContact(Base):
    __tablename__ = "seeker_contacts"
    __table_args__ = (
        UniqueConstraint("owner_user_id", "friend_user_id", name="uq_seeker_contact_pair"),
    )

    id = Column(Integer, primary_key=True)
    owner_user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    friend_user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    created_at = Column(DateTime, nullable=False, default=utc_now)

class FavoriteItem(Base):
    __tablename__ = "favorite_items"
    __table_args__ = (
        UniqueConstraint("owner_user_id", "opportunity_key", name="uq_favorite_owner_key"),
    )

    id = Column(Integer, primary_key=True)
    owner_user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    opportunity_key = Column(String, nullable=False)
    title = Column(String, nullable=False)
    company_name = Column(String, nullable=False, default="")
    location = Column(String, nullable=False, default="")
    type = Column(String, nullable=False, default="vacancy")
    tags_text = Column(Text, nullable=False, default="")
    created_at = Column(DateTime, nullable=False, default=utc_now)

class FavoriteShare(Base):
    __tablename__ = "favorite_shares"

    id = Column(Integer, primary_key=True)
    from_user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    to_user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    favorite_item_id = Column(Integer, ForeignKey("favorite_items.id"), nullable=False)
    comment = Column(Text, nullable=False, default="")
    created_at = Column(DateTime, nullable=False, default=utc_now)

class OpportunityApplication(Base):
    __tablename__ = "opportunity_applications"
    __table_args__ = (
        UniqueConstraint("seeker_user_id", "opportunity_id", name="uq_application_seeker_opportunity"),
    )

    id = Column(Integer, primary_key=True)
    seeker_user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    opportunity_id = Column(Integer, ForeignKey("opportunities.id"), nullable=False)
    status = Column(String, nullable=False, default="pending")
    created_at = Column(DateTime, nullable=False, default=utc_now)

class ChatThread(Base):
    __tablename__ = "chat_threads"
    __table_args__ = (
        UniqueConstraint("seeker_user_id", "employer_user_id", name="uq_chat_thread_pair"),
    )

    id = Column(Integer, primary_key=True)
    seeker_user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    employer_user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    opportunity_id = Column(Integer, ForeignKey("opportunities.id"), nullable=True)
    subject = Column(String, nullable=False, default="")
    created_at = Column(DateTime, nullable=False, default=utc_now)
    updated_at = Column(DateTime, nullable=False, default=utc_now)

class ChatMessage(Base):
    __tablename__ = "chat_messages"

    id = Column(Integer, primary_key=True)
    thread_id = Column(Integer, ForeignKey("chat_threads.id"), nullable=False)
    sender_user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    body = Column(Text, nullable=False)
    created_at = Column(DateTime, nullable=False, default=utc_now)
