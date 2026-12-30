"""Queries for stories being written and the jobs of the writing agent."""

from datetime import timedelta
from typing import Any
from uuid import UUID, uuid4

from sqlalchemy import Connection, delete, func, insert, select, update
from sqlalchemy.dialects.postgresql import insert as upsert

from ..domain.document import Story
from ..domain.draft import Draft
from .db import digest
from .tables import engines, jobs, stories

Record = Any
ALIVE = stories.c.expires_at > func.now()
LEASE = timedelta(minutes=12)


def insert_story(db: Connection, days: int, key: str, draft: Draft) -> UUID:
    story_id = uuid4()
    values = {"draft": draft.model_dump(mode="json"), "expires_at": func.now() + timedelta(days=days)}
    db.execute(insert(stories).values(id=story_id, key_hash=digest(key), **values))
    return story_id


def story_by_key(db: Connection, key: str, lock: bool = False) -> Record | None:
    query = select(stories).where(stories.c.key_hash == digest(key), ALIVE)
    return db.execute(query.with_for_update() if lock else query).one_or_none()


def draft_of(db: Connection, story_id: UUID) -> Draft:
    return Draft.model_validate(
        db.execute(select(stories.c.draft).where(stories.c.id == story_id)).scalar_one()
    )


def save_draft(db: Connection, story_id: UUID, draft: Draft) -> None:
    db.execute(update(stories).where(stories.c.id == story_id).values(draft=draft.model_dump(mode="json")))


def save_document(db: Connection, story_id: UUID, story: Story) -> None:
    db.execute(update(stories).where(stories.c.id == story_id).values(document=story.model_dump(mode="json")))


def remove_story(db: Connection, story_id: UUID) -> None:
    db.execute(delete(stories).where(stories.c.id == story_id))


def queue_job(db: Connection, story_id: UUID, engine: str, budget: float) -> None:
    db.execute(insert(jobs).values(story_id=story_id, engine=engine, status="queued", budget_usd=budget))


def job_of(db: Connection, story_id: UUID, lock: bool = False) -> Record | None:
    query = select(jobs).where(jobs.c.story_id == story_id)
    return db.execute(query.with_for_update() if lock else query).one_or_none()


def set_job(db: Connection, story_id: UUID, **values: Any) -> None:
    db.execute(update(jobs).where(jobs.c.story_id == story_id).values(**values))


def expire_leases(db: Connection) -> None:
    """A worker that vanished may have left a billed call behind. Nothing restarts by itself."""
    lost = (jobs.c.status == "running", jobs.c.lease_until < func.now())
    db.execute(update(jobs).where(*lost).values(status="interrupted", error="interrupted"))


def claim_job(db: Connection, ready: list[str]) -> Record | None:
    waiting = select(jobs.c.story_id).where(jobs.c.status == "queued", jobs.c.engine.in_(ready))
    first = waiting.order_by(jobs.c.queued_at).limit(1).with_for_update(skip_locked=True).scalar_subquery()
    taken = update(jobs).where(jobs.c.story_id == first)
    return db.execute(
        taken.values(status="running", lease_until=func.now() + LEASE).returning(jobs)
    ).one_or_none()


def announce_engine(db: Connection, name: str, ready: bool, model: str) -> None:
    values = {"ready": ready, "model": model, "seen_at": func.now()}
    row = upsert(engines).values(id=name, **values)
    db.execute(row.on_conflict_do_update(index_elements=[engines.c.id], set_=values))


def live_engines(db: Connection) -> list[Record]:
    fresh = engines.c.seen_at > func.now() - timedelta(seconds=45)
    return list(db.execute(select(engines).where(fresh).order_by(engines.c.id)))
