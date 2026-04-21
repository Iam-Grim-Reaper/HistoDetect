from pydantic_settings import BaseSettings
from pydantic import Field
from typing import List

class Settings(BaseSettings):
    ARTIFACTS_DIR: str = Field(default="artifacts")
    MODEL_WEIGHTS: str = Field(default="convnext_small_best.pt")
    CLASS_MAP: str = Field(default="class_to_idx.json")

    # read as comma-separated string from .env, convert to list
    ALLOW_ORIGINS: str = Field(default="http://localhost:3000")

    @property
    def allow_origins_list(self) -> List[str]:
        return [o.strip() for o in self.ALLOW_ORIGINS.split(",") if o.strip()]

    class Config:
        env_file = ".env"

settings = Settings()
