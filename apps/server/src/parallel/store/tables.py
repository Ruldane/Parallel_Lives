"""The database holds rendered books, stories being written and their jobs. Never a readable link."""

from sqlalchemy import (
    Boolean,
    CheckConstraint,
    Column,
    DateTime,
    ForeignKey,
    Integer,
    LargeBinary,
    MetaData,
    Numeric,
    String,
    Table,
    Text,
    func,
)
from sqlalchemy.dialects.postgresql import JSONB, UUID

metadata = MetaData()
NOW = func.now()


def _moment(name: str, nullable: bool = True) -> Column[object]:
    return Column(name, DateTime(timezone=True), nullable=nullable)


gifts = Table(
    "gifts",
    metadata,
    Column("id", UUID(as_uuid=True), primary_key=True),
    Column("owner_hash", LargeBinary(32), nullable=False, unique=True),
    Column("card", JSONB, nullable=False),
    Column("names", JSONB, nullable=False),
    Column("coda", JSONB, nullable=False),
    Column("created_at", DateTime(timezone=True), nullable=False, server_default=NOW),
    _moment("expires_at", nullable=False),
    _moment("unlocked_at"),
)

volumes = Table(
    "volumes",
    metadata,
    Column("gift_id", ForeignKey("gifts.id", ondelete="CASCADE"), primary_key=True),
    Column("side", String(1), CheckConstraint("side IN ('A', 'B')"), primary_key=True),
    Column("token_hash", LargeBinary(32), nullable=False, unique=True),
    Column("body", JSONB, nullable=False),
    Column("chapters", Integer, nullable=False),
    Column("chapters_read", Integer, nullable=False, server_default="0"),
    _moment("opened_at"),
    _moment("finished_at"),
)

stories = Table(
    "stories",
    metadata,
    Column("id", UUID(as_uuid=True), primary_key=True),
    Column("key_hash", LargeBinary(32), nullable=False, unique=True),
    Column("draft", JSONB, nullable=False),
    Column("document", JSONB),
    Column("created_at", DateTime(timezone=True), nullable=False, server_default=NOW),
    _moment("expires_at", nullable=False),
)

jobs = Table(
    "jobs",
    metadata,
    Column("story_id", ForeignKey("stories.id", ondelete="CASCADE"), primary_key=True),
    Column("engine", String(20), nullable=False),
    Column("status", String(12), nullable=False, index=True),
    Column("budget_usd", Numeric(8, 4), nullable=False),
    Column("calls", JSONB, nullable=False, server_default="[]"),
    Column("error", Text),
    Column("queued_at", DateTime(timezone=True), nullable=False, server_default=NOW),
    _moment("lease_until"),
)

engines = Table(
    "engines",
    metadata,
    Column("id", String(20), primary_key=True),
    Column("ready", Boolean, nullable=False),
    Column("model", String(80), nullable=False),
    _moment("seen_at", nullable=False),
)
