from functools import lru_cache
from pathlib import Path

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Aegis AI"
    app_env: str = "development"
    api_cors_origins: str = "http://localhost:3000,http://127.0.0.1:3000"
    upload_dir: Path = Path("uploads")
    max_upload_mb: int = Field(default=25, ge=1, le=250)

    model_config = SettingsConfigDict(env_file="../.env", env_file_encoding="utf-8")

    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.api_cors_origins.split(",") if origin.strip()]

    @property
    def max_upload_bytes(self) -> int:
        return self.max_upload_mb * 1024 * 1024


@lru_cache
def get_settings() -> Settings:
    settings = Settings()
    settings.upload_dir.mkdir(parents=True, exist_ok=True)
    return settings
