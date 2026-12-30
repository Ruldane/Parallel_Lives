from functools import lru_cache
from pathlib import Path
from typing import Literal

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Every process reads only what its container received. Keys reach the worker and nothing else."""

    database_url: str = "postgresql+psycopg://parallel:parallel@db:5432/parallel"
    content_dir: Path = Path("/content")
    public_url: str = "http://localhost:4370"
    discovery_url: str = ""
    mcp_allowed_hosts: str = "localhost:*,127.0.0.1:*"

    gift_days: int = 365
    story_days: int = 365

    anthropic_api_key: str = ""
    anthropic_model: str = "claude-opus-5-6"
    anthropic_effort: Literal["low", "medium", "high", "xhigh", "max"] = "medium"
    claude_code_oauth_token: str = ""
    claude_code_model: str = "opus"
    enable_rehearsal: bool = False


@lru_cache
def settings() -> Settings:
    return Settings()
