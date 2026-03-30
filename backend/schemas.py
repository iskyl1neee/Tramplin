import re

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

EMAIL_PATTERN = r"^[^@\s]+@[^@\s]+\.[^@\s]+$"
PASSWORD_MIN_LENGTH = 8
PASSWORD_MAX_LENGTH = 128
OPPORTUNITY_TYPES = {"vacancy", "internship", "mentorship", "career_event"}
OPPORTUNITY_STATUSES = {"draft", "active", "closed"}
LOCATION_TYPES = {"remote", "office", "hybrid"}
EXPERIENCE_LEVELS = {"noexp", "junior", "middle", "senior"}
VERIFICATION_METHODS = {"email", "inn", "linkedin"}
MODERATION_STATUSES = {"approved", "rejected", "pending"}
APPLICATION_STATUSES = {"pending", "accepted", "rejected", "reserve", "withdrawn"}


class OpportunityMediaItem(BaseModel):
    kind: str = Field(min_length=2, max_length=50)
    url: str = Field(min_length=3, max_length=2000000)
    title: str = Field(min_length=2, max_length=255)
    isPrimary: bool = False

    @field_validator("kind", "url", "title")
    @classmethod
    def strip_media_fields(cls, value: str) -> str:
        return value.strip()


class OpportunityInfoResourceItem(BaseModel):
    resourceType: str = Field(min_length=2, max_length=50)
    title: str = Field(min_length=2, max_length=255)
    url: str = Field(min_length=3, max_length=2048)

    @field_validator("resourceType", "title", "url")
    @classmethod
    def strip_resource_fields(cls, value: str) -> str:
        return value.strip()


class OpportunityOrganizerContactItem(BaseModel):
    contactType: str = Field(min_length=2, max_length=50)
    value: str = Field(min_length=2, max_length=255)
    label: str = Field(min_length=2, max_length=255)

    @field_validator("contactType", "value", "label")
    @classmethod
    def strip_contact_fields(cls, value: str) -> str:
        return value.strip()


class OpportunityTagItem(BaseModel):
    category: str = Field(min_length=2, max_length=100)
    name: str = Field(min_length=1, max_length=100)
    priority: int = Field(default=1, ge=1, le=10)

    @field_validator("category", "name")
    @classmethod
    def strip_tag_fields(cls, value: str) -> str:
        return value.strip()


class OpportunityEmploymentItem(BaseModel):
    code: str = Field(min_length=2, max_length=50)
    label: str = Field(min_length=2, max_length=100)

    @field_validator("code", "label")
    @classmethod
    def strip_employment_fields(cls, value: str) -> str:
        return value.strip()

def validate_password_strength(password: str) -> str:
    if len(password) < PASSWORD_MIN_LENGTH:
        raise ValueError("Password must be at least 8 characters long.")
    if len(password) > PASSWORD_MAX_LENGTH:
        raise ValueError("Password must not be longer than 128 characters.")
    if not re.search(r"[A-ZА-ЯЁ]", password):
        raise ValueError("Password must contain at least one uppercase letter.")
    if not re.search(r"[a-zа-яё]", password):
        raise ValueError("Password must contain at least one lowercase letter.")
    if not re.search(r"\d", password):
        raise ValueError("Password must contain at least one digit.")
    return password

class ErrorResponse(BaseModel):
    detail: str

class LoginEmailRequest(BaseModel):
    email: str = Field(pattern=EMAIL_PATTERN)
    password: str = Field(min_length=PASSWORD_MIN_LENGTH, max_length=PASSWORD_MAX_LENGTH)

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        if not re.match(EMAIL_PATTERN, value):
            raise ValueError("Enter a valid email address.")
        return value.strip()

class SeekerRegisterRequest(BaseModel):
    display_name: str = Field(min_length=2, max_length=100)
    email: str = Field(pattern=EMAIL_PATTERN)
    password: str = Field(min_length=PASSWORD_MIN_LENGTH, max_length=PASSWORD_MAX_LENGTH)
    password_confirmation: str = Field(
        min_length=PASSWORD_MIN_LENGTH,
        max_length=PASSWORD_MAX_LENGTH,
    )
    university: str = Field(min_length=2, max_length=255)
    faculty: str = Field(min_length=2, max_length=255)
    course: str = Field(min_length=1, max_length=100)
    skills: str = Field(min_length=1, max_length=1000)

    @field_validator("display_name")
    @classmethod
    def validate_display_name(cls, value: str) -> str:
        if len(value.strip()) < 2:
            raise ValueError("Display name must be at least 2 characters long.")
        return value.strip()

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        if not re.match(EMAIL_PATTERN, value):
            raise ValueError("Enter a valid email address.")
        return value.strip()

    @field_validator("password", "password_confirmation")
    @classmethod
    def validate_password_fields(cls, value: str) -> str:
        return validate_password_strength(value)

    @field_validator("university")
    @classmethod
    def validate_university(cls, value: str) -> str:
        if len(value.strip()) < 2:
            raise ValueError("University must be at least 2 characters long.")
        return value.strip()

    @field_validator("faculty")
    @classmethod
    def validate_faculty(cls, value: str) -> str:
        if len(value.strip()) < 2:
            raise ValueError("Faculty must be at least 2 characters long.")
        return value.strip()

    @field_validator("course")
    @classmethod
    def validate_course(cls, value: str) -> str:
        if len(value.strip()) < 1:
            raise ValueError("Enter course or graduation year.")
        return value.strip()

    @field_validator("skills")
    @classmethod
    def validate_skills(cls, value: str) -> str:
        if len(value.strip()) < 1:
            raise ValueError("Enter at least one skill.")
        return value.strip()

    @model_validator(mode="after")
    def validate_passwords_match(self):
        if self.password != self.password_confirmation:
            raise ValueError("Passwords do not match.")
        return self

class EmployerRegisterRequest(BaseModel):
    display_name: str = Field(min_length=2, max_length=100)
    email: str = Field(pattern=EMAIL_PATTERN)
    password: str = Field(min_length=PASSWORD_MIN_LENGTH, max_length=PASSWORD_MAX_LENGTH)
    password_confirmation: str = Field(
        min_length=PASSWORD_MIN_LENGTH,
        max_length=PASSWORD_MAX_LENGTH,
    )
    company_name: str = Field(min_length=2, max_length=255)
    website: str = Field(min_length=3, max_length=255)
    inn: str = Field(min_length=10, max_length=12)
    company_email: str = Field(pattern=EMAIL_PATTERN)
    verification_method: str = Field(pattern="^(email|inn|linkedin)$")
    verification_value: str = Field(default="", max_length=2048)

    @field_validator("display_name")
    @classmethod
    def validate_display_name(cls, value: str) -> str:
        if len(value.strip()) < 2:
            raise ValueError("Display name must be at least 2 characters long.")
        return value.strip()

    @field_validator("email", "company_email")
    @classmethod
    def validate_email_fields(cls, value: str) -> str:
        if not re.match(EMAIL_PATTERN, value):
            raise ValueError("Enter a valid email address.")
        return value.strip()

    @field_validator("password", "password_confirmation")
    @classmethod
    def validate_password_fields(cls, value: str) -> str:
        return validate_password_strength(value)

    @field_validator("verification_method")
    @classmethod
    def validate_verification_method(cls, value: str) -> str:
        cleaned = value.strip().lower()
        if cleaned not in VERIFICATION_METHODS:
            raise ValueError("Unsupported verification method.")
        return cleaned

    @field_validator("company_name")
    @classmethod
    def validate_company_name(cls, value: str) -> str:
        if len(value.strip()) < 2:
            raise ValueError("Company name must be at least 2 characters long.")
        return value.strip()

    @field_validator("website")
    @classmethod
    def validate_website(cls, value: str) -> str:
        cleaned = value.strip()
        if len(cleaned) < 3:
            raise ValueError("Enter a company website.")
        if not (cleaned.startswith("http://") or cleaned.startswith("https://")):
            raise ValueError("Website must start with http:// or https://.")
        return cleaned

    @field_validator("inn")
    @classmethod
    def validate_inn(cls, value: str) -> str:
        cleaned = value.strip()
        if not re.fullmatch(r"\d{10}|\d{12}", cleaned):
            raise ValueError("INN must contain 10 or 12 digits.")
        return cleaned

    @field_validator("verification_value")
    @classmethod
    def strip_verification_value(cls, value: str) -> str:
        return value.strip()

    @model_validator(mode="after")
    def validate_passwords_match(self):
        if self.password != self.password_confirmation:
            raise ValueError("Passwords do not match.")
        if self.verification_method == "email":
            resolved_value = self.verification_value or self.company_email
            if not re.match(EMAIL_PATTERN, resolved_value):
                raise ValueError("Enter a valid verification email address.")
            self.verification_value = resolved_value
        elif self.verification_method == "inn":
            resolved_value = self.verification_value or self.inn
            if not re.fullmatch(r"\d{10}|\d{12}", resolved_value):
                raise ValueError("Verification INN must contain 10 or 12 digits.")
            self.verification_value = resolved_value
        elif self.verification_method == "linkedin":
            if not self.verification_value:
                raise ValueError("Enter a company LinkedIn or HH.ru profile URL.")
            if not (
                self.verification_value.startswith("http://")
                or self.verification_value.startswith("https://")
            ):
                raise ValueError("Verification URL must start with http:// or https://.")
        else:
            raise ValueError("Unsupported verification method.")
        return self

class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    email: str = Field(pattern=EMAIL_PATTERN)
    role: str
    display_name: str
    is_admin: bool = False
    verification_status: str | None = None

class OpportunityCreateRequest(BaseModel):
    title: str = Field(min_length=2, max_length=255)
    salary: str = Field(default="", max_length=100)
    fullDesc: str = Field(min_length=10, max_length=5000)
    requirements: list[str] = Field(default_factory=list)
    conditions: list[str] = Field(default_factory=list)
    tags: list[str] = Field(default_factory=list)
    endDate: str | None = None
    eventDate: str | None = None
    mediaContent: list[OpportunityMediaItem] = Field(default_factory=list)
    infoResources: list[OpportunityInfoResourceItem] = Field(default_factory=list)
    organizerContacts: list[OpportunityOrganizerContactItem] = Field(default_factory=list)
    structuredTags: list[OpportunityTagItem] = Field(default_factory=list)
    employment: list[OpportunityEmploymentItem] = Field(default_factory=list)
    type: str
    location: str = Field(min_length=2, max_length=255)
    locationType: str
    experience: str
    coords: list[float] | None = None
    status: str = "active"

    @field_validator("type")
    @classmethod
    def validate_type(cls, value: str) -> str:
        if value not in OPPORTUNITY_TYPES:
            raise ValueError("Unsupported opportunity type.")
        return value

    @field_validator("locationType")
    @classmethod
    def validate_location_type(cls, value: str) -> str:
        if value not in LOCATION_TYPES:
            raise ValueError("Unsupported location type.")
        return value

    @field_validator("experience")
    @classmethod
    def validate_experience(cls, value: str) -> str:
        if value not in EXPERIENCE_LEVELS:
            raise ValueError("Unsupported experience level.")
        return value

    @field_validator("status")
    @classmethod
    def validate_status(cls, value: str) -> str:
        if value not in OPPORTUNITY_STATUSES:
            raise ValueError("Unsupported opportunity status.")
        return value

    @field_validator("requirements", "conditions", "tags")
    @classmethod
    def strip_list_items(cls, values: list[str]) -> list[str]:
        return [value.strip() for value in values if value.strip()]

    @field_validator("endDate", "eventDate")
    @classmethod
    def strip_optional_dates(cls, value: str | None) -> str | None:
        if value is None:
            return None
        cleaned = value.strip()
        return cleaned or None

    @field_validator("coords")
    @classmethod
    def validate_coords(cls, value: list[float] | None) -> list[float] | None:
        if value is None:
            return value
        if len(value) != 2:
            raise ValueError("Coords must contain latitude and longitude.")
        return value

    @model_validator(mode="after")
    def validate_rich_opportunity_fields(self):
        if self.type == "career_event":
            if not self.eventDate:
                raise ValueError("Career event must contain eventDate.")
        elif not self.endDate:
            raise ValueError("Opportunity must contain endDate.")

        if not self.mediaContent:
            raise ValueError("Opportunity must contain at least one mediaContent item.")
        if not self.infoResources:
            raise ValueError("Opportunity must contain at least one infoResources item.")
        if not self.organizerContacts:
            raise ValueError("Opportunity must contain at least one organizerContacts item.")
        if not self.structuredTags:
            raise ValueError("Opportunity must contain at least one structuredTags item.")
        if not self.employment:
            raise ValueError("Opportunity must contain at least one employment item.")
        return self

class OpportunityResponse(BaseModel):
    id: int
    type: str
    title: str
    company: str
    contact_email: str
    salary: str
    fullDesc: str
    requirements: list[str]
    conditions: list[str]
    tags: list[str]
    endDate: str | None
    eventDate: str | None
    mediaContent: list[OpportunityMediaItem]
    infoResources: list[OpportunityInfoResourceItem]
    organizerContacts: list[OpportunityOrganizerContactItem]
    structuredTags: list[OpportunityTagItem]
    employment: list[OpportunityEmploymentItem]
    location: str
    locationType: str
    experience: str
    coords: list[float] | None
    status: str
    moderation_status: str = "approved"
    moderation_note: str = ""
    owner_id: int
    created_at: str

class OpportunityListResponse(BaseModel):
    items: list[OpportunityResponse]
    total: int

class ApplicationCreateRequest(BaseModel):
    opportunity_id: int

class ApplicationStatusUpdateRequest(BaseModel):
    status: str = Field(min_length=2, max_length=20)

    @field_validator("status")
    @classmethod
    def validate_application_status(cls, value: str) -> str:
        cleaned = value.strip().lower()
        if cleaned not in APPLICATION_STATUSES:
            raise ValueError("Unsupported application status.")
        return cleaned

class ApplicationResponse(BaseModel):
    id: int
    opportunity_id: int
    seeker_user_id: int
    status: str
    created_at: str
    company_name: str
    opportunity_title: str
    opportunity_type: str

class ApplicationListResponse(BaseModel):
    items: list[ApplicationResponse]
    total: int

class EmployerCandidateResponse(BaseModel):
    user_id: int
    display_name: str
    email: str
    university: str
    faculty: str
    course: str
    headline: str
    about: str
    location: str
    location_type: str
    experience: str
    skills: list[str]
    projects: list[str]
    repos: list[str]
    phone: str
    telegram: str
    github: str
    is_contacts_visible: bool
    applications_count: int
    last_applied_at: str

class EmployerCandidateListResponse(BaseModel):
    items: list[EmployerCandidateResponse]
    total: int

class SeekerDashboardResponse(BaseModel):
    user: UserResponse
    university: str
    faculty: str
    course: str
    headline: str
    about: str
    location: str
    location_type: str
    experience: str
    skills: list[str]
    projects: list[str]
    repos: list[str]
    phone: str
    telegram: str
    github: str
    moderation_status: str = "approved"
    moderation_note: str = ""
    profile_completion: int
    resume_status: str
    applications_count: int
    favorites_count: int
    contacts_count: int
    recommendations: list[str]

class EmployerDashboardResponse(BaseModel):
    user: UserResponse
    company_name: str
    website: str
    inn: str
    company_email: str
    verification_method: str
    verification_value: str
    verification_status: str
    verification_note: str
    moderation_status: str = "approved"
    moderation_note: str = ""
    active_opportunities: int
    planned_opportunities: int
    response_count: int
    recommendations: list[str]

class SeekerProfileUpdateRequest(BaseModel):
    display_name: str = Field(min_length=2, max_length=100)
    university: str = Field(min_length=2, max_length=255)
    faculty: str = Field(min_length=2, max_length=255)
    course: str = Field(min_length=1, max_length=100)
    headline: str = Field(default="", max_length=255)
    about: str = Field(default="", max_length=5000)
    location: str = Field(default="", max_length=255)
    location_type: str = Field(default="remote")
    experience: str = Field(default="junior")
    skills: list[str] = Field(default_factory=list)
    projects: list[str] = Field(default_factory=list)
    repos: list[str] = Field(default_factory=list)
    phone: str = Field(default="", max_length=50)
    telegram: str = Field(default="", max_length=100)
    github: str = Field(default="", max_length=255)

    @field_validator("display_name", "university", "faculty", "course")
    @classmethod
    def strip_required_fields(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field cannot be empty.")
        return cleaned

    @field_validator("skills")
    @classmethod
    def strip_skills(cls, values: list[str]) -> list[str]:
        return [value.strip() for value in values if value.strip()]

    @field_validator("headline", "about", "location", "phone", "telegram", "github")
    @classmethod
    def strip_optional_text_fields(cls, value: str) -> str:
        return value.strip()

    @field_validator("projects", "repos")
    @classmethod
    def strip_list_values(cls, values: list[str]) -> list[str]:
        return [value.strip() for value in values if value.strip()]

    @field_validator("location_type")
    @classmethod
    def validate_profile_location_type(cls, value: str) -> str:
        if value not in LOCATION_TYPES:
            raise ValueError("Unsupported location type.")
        return value

    @field_validator("experience")
    @classmethod
    def validate_profile_experience(cls, value: str) -> str:
        if value not in EXPERIENCE_LEVELS:
            raise ValueError("Unsupported experience level.")
        return value

class EmployerProfileUpdateRequest(BaseModel):
    display_name: str = Field(min_length=2, max_length=100)
    company_name: str = Field(min_length=2, max_length=255)
    website: str = Field(min_length=3, max_length=255)
    inn: str = Field(min_length=10, max_length=12)
    company_email: str = Field(pattern=EMAIL_PATTERN)
    verification_note: str = Field(default="", max_length=500)

    @field_validator("display_name", "company_name")
    @classmethod
    def strip_named_fields(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field cannot be empty.")
        return cleaned

    @field_validator("company_email")
    @classmethod
    def validate_company_email(cls, value: str) -> str:
        cleaned = value.strip()
        if not re.match(EMAIL_PATTERN, cleaned):
            raise ValueError("Enter a valid email address.")
        return cleaned

    @field_validator("website")
    @classmethod
    def validate_website_update(cls, value: str) -> str:
        cleaned = value.strip()
        if not (cleaned.startswith("http://") or cleaned.startswith("https://")):
            raise ValueError("Website must start with http:// or https://.")
        return cleaned

    @field_validator("inn")
    @classmethod
    def validate_inn_update(cls, value: str) -> str:
        cleaned = value.strip()
        if not re.fullmatch(r"\d{10}|\d{12}", cleaned):
            raise ValueError("INN must contain 10 or 12 digits.")
        return cleaned

    @field_validator("verification_note")
    @classmethod
    def strip_note(cls, value: str) -> str:
        return value.strip()

class UserSettingsResponse(BaseModel):
    is_public_profile: bool
    is_resume_visible: bool
    is_responses_visible: bool
    is_favorites_visible: bool
    is_contacts_visible: bool
    email_notifications_enabled: bool
    response_notifications_enabled: bool

class UserSettingsUpdateRequest(BaseModel):
    is_public_profile: bool = True
    is_resume_visible: bool = False
    is_responses_visible: bool = False
    is_favorites_visible: bool = False
    is_contacts_visible: bool = True
    email_notifications_enabled: bool = True
    response_notifications_enabled: bool = True

class CuratorCreateRequest(BaseModel):
    display_name: str = Field(min_length=2, max_length=100)
    email: str = Field(pattern=EMAIL_PATTERN)
    password: str = Field(min_length=PASSWORD_MIN_LENGTH, max_length=PASSWORD_MAX_LENGTH)
    password_confirmation: str = Field(
        min_length=PASSWORD_MIN_LENGTH,
        max_length=PASSWORD_MAX_LENGTH,
    )

    @field_validator("display_name")
    @classmethod
    def validate_display_name(cls, value: str) -> str:
        if len(value.strip()) < 2:
            raise ValueError("Curator name must be at least 2 characters long.")
        return value.strip()

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        if not re.match(EMAIL_PATTERN, value):
            raise ValueError("Enter a valid email address.")
        return value.strip()

    @field_validator("password", "password_confirmation")
    @classmethod
    def validate_password_fields(cls, value: str) -> str:
        return validate_password_strength(value)

    @model_validator(mode="after")
    def validate_passwords_match(self):
        if self.password != self.password_confirmation:
            raise ValueError("Passwords do not match.")
        return self

class EmployerVerificationRequest(BaseModel):
    verification_status: str = Field(pattern="^(approved|rejected|pending)$")
    verification_note: str = Field(default="", max_length=500)

class ContentModerationRequest(BaseModel):
    moderation_status: str = Field(pattern="^(approved|rejected|pending)$")
    moderation_note: str = Field(default="", max_length=500)

    @field_validator("moderation_status")
    @classmethod
    def validate_moderation_status(cls, value: str) -> str:
        cleaned = value.strip().lower()
        if cleaned not in MODERATION_STATUSES:
            raise ValueError("Unsupported moderation status.")
        return cleaned

    @field_validator("moderation_note")
    @classmethod
    def strip_moderation_note(cls, value: str) -> str:
        return value.strip()

class ContactCreateRequest(BaseModel):
    friend_email: str = Field(pattern=EMAIL_PATTERN)

class ContactResponse(BaseModel):
    id: int
    user_id: int
    display_name: str
    email: str

class ContactListResponse(BaseModel):
    items: list[ContactResponse]
    total: int

class FavoriteCreateRequest(BaseModel):
    opportunity_key: str = Field(min_length=1, max_length=120)
    title: str = Field(min_length=2, max_length=255)
    company_name: str = Field(default="", max_length=255)
    location: str = Field(default="", max_length=255)
    type: str = Field(default="vacancy", max_length=50)
    tags: list[str] = Field(default_factory=list)

    @field_validator("tags")
    @classmethod
    def strip_tags(cls, values: list[str]) -> list[str]:
        return [value.strip() for value in values if value.strip()]

class FavoriteResponse(BaseModel):
    id: int
    owner_user_id: int
    owner_display_name: str
    opportunity_key: str
    title: str
    company_name: str
    location: str
    type: str
    tags: list[str]
    created_at: str

class FavoriteListResponse(BaseModel):
    items: list[FavoriteResponse]
    total: int

class FavoriteShareCreateRequest(BaseModel):
    to_user_id: int = Field(gt=0)
    comment: str = Field(default="", max_length=500)

class FavoriteShareResponse(BaseModel):
    id: int
    from_user_id: int
    from_display_name: str
    to_user_id: int
    comment: str
    created_at: str
    favorite: FavoriteResponse

class FavoriteShareListResponse(BaseModel):
    items: list[FavoriteShareResponse]
    total: int

class AuthResponse(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

class ChatDirectoryItem(BaseModel):
    user_id: int
    display_name: str
    role: str
    email: str
    company_name: str | None = None
    university: str | None = None
    headline: str

class ChatDirectoryResponse(BaseModel):
    items: list[ChatDirectoryItem]
    total: int

class ChatMessageCreateRequest(BaseModel):
    body: str = Field(min_length=1, max_length=4000)

    @field_validator("body")
    @classmethod
    def validate_body(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Message body cannot be empty.")
        return cleaned

class ChatThreadCreateRequest(BaseModel):
    participant_user_id: int = Field(gt=0)
    opening_message: str = Field(min_length=1, max_length=4000)
    opportunity_id: int | None = Field(default=None, gt=0)

    @field_validator("opening_message")
    @classmethod
    def validate_opening_message(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Opening message cannot be empty.")
        return cleaned

class ChatMessageResponse(BaseModel):
    id: int
    thread_id: int
    sender_user_id: int
    sender_display_name: str
    body: str
    created_at: str
    is_own: bool

class ChatThreadResponse(BaseModel):
    id: int
    subject: str
    created_at: str
    updated_at: str
    participant: ChatDirectoryItem
    last_message: ChatMessageResponse | None = None
    unread_count: int = 0
    message_count: int = 0

class ChatThreadListResponse(BaseModel):
    items: list[ChatThreadResponse]
    total: int
