from sqlalchemy import create_engine, inspect, text
from sqlalchemy.orm import declarative_base, sessionmaker

from config import settings

engine = create_engine(
    settings.database_url,
    connect_args={"check_same_thread": False},
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def ensure_sqlite_schema() -> None:
    with engine.begin() as connection:
        inspector = inspect(connection)
        table_names = set(inspector.get_table_names())

        if "employers" in table_names:
            employer_columns = {
                column["name"] for column in inspector.get_columns("employers")
            }
            if "verification_method" not in employer_columns:
                connection.execute(
                    text(
                        "ALTER TABLE employers "
                        "ADD COLUMN verification_method VARCHAR NOT NULL DEFAULT 'email'"
                    )
                )
            if "verification_value" not in employer_columns:
                connection.execute(
                    text(
                        "ALTER TABLE employers "
                        "ADD COLUMN verification_value VARCHAR NOT NULL DEFAULT ''"
                    )
                )
            if "verification_status" not in employer_columns:
                connection.execute(
                    text(
                        "ALTER TABLE employers "
                        "ADD COLUMN verification_status VARCHAR NOT NULL DEFAULT 'pending'"
                    )
                )
            if "verification_note" not in employer_columns:
                connection.execute(
                    text(
                        "ALTER TABLE employers "
                        "ADD COLUMN verification_note VARCHAR NOT NULL DEFAULT ''"
                    )
                )
            employer_moderation_specs = {
                "moderation_status": "ALTER TABLE employers ADD COLUMN moderation_status VARCHAR NOT NULL DEFAULT 'approved'",
                "moderation_note": "ALTER TABLE employers ADD COLUMN moderation_note VARCHAR NOT NULL DEFAULT ''",
            }
            for column_name, statement in employer_moderation_specs.items():
                if column_name not in employer_columns:
                    connection.execute(text(statement))
            employer_column_specs = {
                "is_public_profile": "ALTER TABLE employers ADD COLUMN is_public_profile INTEGER NOT NULL DEFAULT 1",
                "email_notifications_enabled": "ALTER TABLE employers ADD COLUMN email_notifications_enabled INTEGER NOT NULL DEFAULT 1",
                "response_notifications_enabled": "ALTER TABLE employers ADD COLUMN response_notifications_enabled INTEGER NOT NULL DEFAULT 1",
            }
            for column_name, statement in employer_column_specs.items():
                if column_name not in employer_columns:
                    connection.execute(text(statement))
            connection.execute(
                text(
                    "UPDATE employers "
                    "SET verification_value = CASE "
                    "WHEN verification_method = 'email' AND TRIM(COALESCE(verification_value, '')) = '' THEN company_email "
                    "WHEN verification_method = 'inn' AND TRIM(COALESCE(verification_value, '')) = '' THEN inn "
                    "ELSE COALESCE(verification_value, '') "
                    "END"
                )
            )

        if "students" in table_names:
            seeker_columns = {
                column["name"] for column in inspector.get_columns("students")
            }
            seeker_column_specs = {
                "headline": "ALTER TABLE students ADD COLUMN headline VARCHAR NOT NULL DEFAULT ''",
                "about": "ALTER TABLE students ADD COLUMN about TEXT NOT NULL DEFAULT ''",
                "location": "ALTER TABLE students ADD COLUMN location VARCHAR NOT NULL DEFAULT ''",
                "location_type": "ALTER TABLE students ADD COLUMN location_type VARCHAR NOT NULL DEFAULT 'remote'",
                "experience": "ALTER TABLE students ADD COLUMN experience VARCHAR NOT NULL DEFAULT 'junior'",
                "projects": "ALTER TABLE students ADD COLUMN projects TEXT NOT NULL DEFAULT ''",
                "repos": "ALTER TABLE students ADD COLUMN repos TEXT NOT NULL DEFAULT ''",
                "phone": "ALTER TABLE students ADD COLUMN phone VARCHAR NOT NULL DEFAULT ''",
                "telegram": "ALTER TABLE students ADD COLUMN telegram VARCHAR NOT NULL DEFAULT ''",
                "github": "ALTER TABLE students ADD COLUMN github VARCHAR NOT NULL DEFAULT ''",
                "moderation_status": "ALTER TABLE students ADD COLUMN moderation_status VARCHAR NOT NULL DEFAULT 'approved'",
                "moderation_note": "ALTER TABLE students ADD COLUMN moderation_note VARCHAR NOT NULL DEFAULT ''",
                "is_public_profile": "ALTER TABLE students ADD COLUMN is_public_profile INTEGER NOT NULL DEFAULT 1",
                "is_resume_visible": "ALTER TABLE students ADD COLUMN is_resume_visible INTEGER NOT NULL DEFAULT 0",
                "is_responses_visible": "ALTER TABLE students ADD COLUMN is_responses_visible INTEGER NOT NULL DEFAULT 0",
                "is_favorites_visible": "ALTER TABLE students ADD COLUMN is_favorites_visible INTEGER NOT NULL DEFAULT 0",
                "is_contacts_visible": "ALTER TABLE students ADD COLUMN is_contacts_visible INTEGER NOT NULL DEFAULT 1",
                "email_notifications_enabled": "ALTER TABLE students ADD COLUMN email_notifications_enabled INTEGER NOT NULL DEFAULT 1",
                "response_notifications_enabled": "ALTER TABLE students ADD COLUMN response_notifications_enabled INTEGER NOT NULL DEFAULT 1",
            }
            for column_name, statement in seeker_column_specs.items():
                if column_name not in seeker_columns:
                    connection.execute(text(statement))

        if "opportunities" in table_names:
            opportunity_columns = {
                column["name"] for column in inspector.get_columns("opportunities")
            }
            opportunity_column_specs = {
                "created_at": "ALTER TABLE opportunities ADD COLUMN created_at DATETIME",
                "end_date": "ALTER TABLE opportunities ADD COLUMN end_date VARCHAR",
                "event_date": "ALTER TABLE opportunities ADD COLUMN event_date VARCHAR",
                "media_content_json": "ALTER TABLE opportunities ADD COLUMN media_content_json TEXT NOT NULL DEFAULT '[]'",
                "info_resources_json": "ALTER TABLE opportunities ADD COLUMN info_resources_json TEXT NOT NULL DEFAULT '[]'",
                "organizer_contacts_json": "ALTER TABLE opportunities ADD COLUMN organizer_contacts_json TEXT NOT NULL DEFAULT '[]'",
                "structured_tags_json": "ALTER TABLE opportunities ADD COLUMN structured_tags_json TEXT NOT NULL DEFAULT '[]'",
                "employment_formats_json": "ALTER TABLE opportunities ADD COLUMN employment_formats_json TEXT NOT NULL DEFAULT '[]'",
                "moderation_status": "ALTER TABLE opportunities ADD COLUMN moderation_status VARCHAR NOT NULL DEFAULT 'approved'",
                "moderation_note": "ALTER TABLE opportunities ADD COLUMN moderation_note VARCHAR NOT NULL DEFAULT ''",
            }
            for column_name, statement in opportunity_column_specs.items():
                if column_name not in opportunity_columns:
                    connection.execute(text(statement))
            connection.execute(
                text(
                    "UPDATE opportunities "
                    "SET created_at = CURRENT_TIMESTAMP "
                    "WHERE created_at IS NULL"
                )
            )

        if "curators" not in table_names:
            connection.execute(
                text(
                    "CREATE TABLE curators ("
                    "id INTEGER NOT NULL PRIMARY KEY, "
                    "user_id INTEGER NOT NULL, "
                    "display_name VARCHAR NOT NULL, "
                    "is_admin INTEGER NOT NULL DEFAULT 0, "
                    "FOREIGN KEY(user_id) REFERENCES users (id)"
                    ")"
                )
            )
