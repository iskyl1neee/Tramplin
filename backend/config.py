from pathlib import Path
import os

BASE_DIR = Path(__file__).resolve().parent.parent
BACKEND_DIR = BASE_DIR / "backend"
ENV_FILE = BASE_DIR / ".env"

def load_dotenv_file() -> None:
    if not ENV_FILE.exists():
        return

    for raw_line in ENV_FILE.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue

        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")

        if key and key not in os.environ:
            os.environ[key] = value

load_dotenv_file()

class Settings:
    database_url = os.getenv("DATABASE_URL", f"sqlite:///{BACKEND_DIR / 'database.db'}")
    secret_key = os.getenv("SECRET_KEY", "CHANGE_ME_FOR_PRODUCTION")
    algorithm = os.getenv("JWT_ALGORITHM", "HS256")
    access_token_expire_minutes = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60"))
    admin_email = os.getenv("ADMIN_EMAIL", "admin@tramplin.local")
    admin_password = os.getenv("ADMIN_PASSWORD", "Admin12345")
    admin_name = os.getenv("ADMIN_NAME", "Administrator")

settings = Settings()
