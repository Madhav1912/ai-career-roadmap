from pydantic_settings import BaseSettings
import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()

# Resolve absolute path for SQLite DB to avoid Windows [Errno 22] Invalid argument
# config.py is at app/core/config.py → parent.parent = app/ → parent = backend root
_BASE_DIR = Path(__file__).resolve().parent.parent
_DEFAULT_DB_URL = "sqlite:///" + (_BASE_DIR / "roadmap.db").as_posix()

class Settings(BaseSettings):
    """
    Application Configuration
    Uses pydantic_settings to load from .env file or environment variables.
    """
    PROJECT_NAME: str = "AI Career Roadmap Generator API"
    API_V1_STR: str = "/api/v1"
    
    # LLM Settings
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "")
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY", "")
    
    # DB Settings (Using SQLite for easy local dev, swap to PostgreSQL url for production)
    DATABASE_URL: str = os.getenv("DATABASE_URL", _DEFAULT_DB_URL)

    class Config:
        env_file = ".env"

settings = Settings()
