import hashlib
import secrets
from collections.abc import Iterator
from contextlib import contextmanager
from functools import lru_cache

from sqlalchemy import Connection, Engine, create_engine

from ..settings import settings


@lru_cache
def engine() -> Engine:
    return create_engine(settings().database_url, pool_pre_ping=True, pool_size=5, max_overflow=5)


@contextmanager
def transaction() -> Iterator[Connection]:
    with engine().begin() as connection:
        yield connection


def new_token() -> str:
    """256 random bits. The caller shows it once and stores only its digest."""
    return secrets.token_urlsafe(32)


def digest(token: str) -> bytes:
    return hashlib.sha256(token.encode()).digest()
