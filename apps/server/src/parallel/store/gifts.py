"""Queries for gifts. A volume query never selects the other side or the ending."""

from datetime import datetime, timedelta
from typing import Any
from uuid import UUID, uuid4

from sqlalchemy import Connection, delete, func, insert, select, text, update

from ..domain.document import SIDES, Side
from .db import digest
from .tables import gifts, volumes

Record = Any
ALIVE = gifts.c.expires_at > func.now()
_progress = (volumes.c.side, volumes.c.chapters, volumes.c.chapters_read, volumes.c.finished_at)


def insert_gift(db: Connection, days: int, tokens: dict[str, str], parts: dict[str, Any]) -> datetime:
    """Store one frozen edition: two separate books and an ending."""
    gift_id = uuid4()
    row = db.execute(
        insert(gifts)
        .values(
            id=gift_id,
            owner_hash=digest(tokens["owner"]),
            card=parts["card"],
            names=parts["names"],
            coda=parts["coda"],
            expires_at=func.now() + timedelta(days=days),
        )
        .returning(gifts.c.expires_at)
    ).one()
    for side in SIDES:
        body = parts[side]
        db.execute(
            insert(volumes).values(
                gift_id=gift_id,
                side=side,
                token_hash=digest(tokens[side]),
                body=body,
                chapters=len(body["chapters"]),
            )
        )
    expires: datetime = row.expires_at
    return expires


def volume_by_token(db: Connection, token: str) -> Record | None:
    columns = (volumes.c.gift_id, volumes.c.body, *_progress, gifts.c.expires_at, gifts.c.unlocked_at)
    query = select(*columns).join(gifts).where(volumes.c.token_hash == digest(token), ALIVE)
    return db.execute(query).one_or_none()


def mark_opened(db: Connection, gift_id: UUID, side: str) -> None:
    where = (volumes.c.gift_id == gift_id, volumes.c.side == side, volumes.c.opened_at.is_(None))
    db.execute(update(volumes).where(*where).values(opened_at=func.now()))


def save_progress(db: Connection, gift_id: UUID, side: str, read: int) -> None:
    """Progress only moves forward, so a repeated or late request changes nothing."""
    reached = func.least(func.greatest(volumes.c.chapters_read, read), volumes.c.chapters)
    where = (volumes.c.gift_id == gift_id, volumes.c.side == side)
    db.execute(update(volumes).where(*where).values(chapters_read=reached))
    done = (volumes.c.chapters_read >= volumes.c.chapters, volumes.c.finished_at.is_(None))
    db.execute(update(volumes).where(*where, *done).values(finished_at=func.now()))


def both_finished(db: Connection, gift_id: UUID) -> bool:
    query = select(func.count()).where(volumes.c.gift_id == gift_id, volumes.c.finished_at.is_not(None))
    return db.execute(query).scalar_one() == len(SIDES)


def gift_by_owner(db: Connection, token: str) -> Record | None:
    columns = (
        gifts.c.id,
        gifts.c.card,
        gifts.c.names,
        gifts.c.created_at,
        gifts.c.expires_at,
        gifts.c.unlocked_at,
    )
    return db.execute(select(*columns).where(gifts.c.owner_hash == digest(token), ALIVE)).one_or_none()


def progress_of(db: Connection, gift_id: UUID) -> list[Record]:
    query = (
        select(*_progress, volumes.c.opened_at).where(volumes.c.gift_id == gift_id).order_by(volumes.c.side)
    )
    return list(db.execute(query))


def whole_gift(db: Connection, gift_id: UUID) -> dict[str, Any]:
    """Both books and the ending. Callers must have checked the gate."""
    bodies = {r.side: r.body for r in db.execute(select(volumes).where(volumes.c.gift_id == gift_id))}
    coda = db.execute(select(gifts.c.coda).where(gifts.c.id == gift_id)).scalar_one()
    return {**bodies, "coda": coda}


def unlock(db: Connection, gift_id: UUID) -> None:
    db.execute(
        update(gifts)
        .where(gifts.c.id == gift_id, gifts.c.unlocked_at.is_(None))
        .values(unlocked_at=func.now())
    )


def rotate(db: Connection, gift_id: UUID, side: Side, token: str) -> None:
    where = (volumes.c.gift_id == gift_id, volumes.c.side == side)
    db.execute(update(volumes).where(*where).values(token_hash=digest(token)))


def remove(db: Connection, gift_id: UUID) -> None:
    db.execute(delete(gifts).where(gifts.c.id == gift_id))


def purge(db: Connection) -> None:
    """Forget everything past its date."""
    db.execute(delete(gifts).where(gifts.c.expires_at <= func.now()))
    db.execute(text("DELETE FROM stories WHERE expires_at <= now()"))
