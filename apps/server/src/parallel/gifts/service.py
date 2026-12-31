"""Use cases of a gift: create, read one volume, open the ending together."""

from datetime import datetime
from typing import Any, Literal

from pydantic import Field

from ..catalog import catalog
from ..domain.document import SIDES, Personal, Side, Story, Strict
from ..domain.render import Rendered, StoryCard, Volume, card, render_coda, render_volume
from ..errors import Problem
from ..settings import settings
from ..store import gifts as rows
from ..store.db import new_token, transaction
from ..store.stories import story_by_key


class GiftRequest(Strict):
    """Either a story of the catalog or the private key of a story you had written."""

    story_id: int | None = Field(default=None, ge=1)
    story_key: str | None = Field(default=None, min_length=20, max_length=100)
    personal: Personal


class Links(Strict):
    owner: str
    A: str
    B: str


class CreatedGift(Strict):
    links: Links
    expires_at: datetime


class Progress(Strict):
    side: Side
    chapters: int
    chapters_read: int
    opened_at: datetime | None
    finished_at: datetime | None


class GiftStatus(Strict):
    story: StoryCard
    names: dict[Literal["A", "B"], str]
    created_at: datetime
    expires_at: datetime
    unlocked: bool
    progress: list[Progress]


class OpenVolume(Strict):
    volume: Volume
    chapters_read: int
    finished: bool
    ending_open: bool
    expires_at: datetime


class Together(Strict):
    A: Volume
    B: Volume
    coda: list[Rendered]


def _find_story(request: GiftRequest) -> Story:
    if request.story_id and not request.story_key:
        story = catalog().stories.get(request.story_id)
        if story is None:
            raise Problem("unknown_story", 404)
        return story
    if not request.story_key or request.story_id:
        raise Problem("choose_one_story", 422)
    with transaction() as db:
        row = story_by_key(db, request.story_key)
    if row is None or row.document is None:
        raise Problem("story_not_ready", 409)
    return Story.model_validate(row.document)


def create_gift(request: GiftRequest) -> CreatedGift:
    story, personal = _find_story(request), request.personal
    tokens = {"owner": new_token(), "A": new_token(), "B": new_token()}
    parts: dict[str, Any] = {s: render_volume(story, personal, s).model_dump(mode="json") for s in SIDES}
    parts["card"] = card(story).model_dump(mode="json")
    parts["names"] = {"A": personal.a, "B": personal.b}
    parts["coda"] = [b.model_dump(mode="json") for b in render_coda(story, personal)]
    with transaction() as db:
        rows.purge(db)
        expires = rows.insert_gift(db, settings().gift_days, tokens, parts)
    return CreatedGift(links=Links(**tokens), expires_at=expires)


def _volume(row: Any, ending_open: bool) -> OpenVolume:
    return OpenVolume(
        volume=Volume.model_validate(row.body),
        chapters_read=row.chapters_read,
        finished=row.finished_at is not None,
        ending_open=ending_open,
        expires_at=row.expires_at,
    )


def read_volume(token: str) -> OpenVolume:
    with transaction() as db:
        row = rows.volume_by_token(db, token)
        if row is None:
            raise Problem("unknown_link", 404)
        rows.mark_opened(db, row.gift_id, row.side)
        return _volume(row, bool(row.unlocked_at) or rows.both_finished(db, row.gift_id))


def record_progress(token: str, chapters_read: int) -> OpenVolume:
    with transaction() as db:
        row = rows.volume_by_token(db, token)
        if row is None:
            raise Problem("unknown_link", 404)
        rows.save_progress(db, row.gift_id, row.side, chapters_read)
    return read_volume(token)


def read_together(token: str) -> Together:
    """Readers pass when both books are finished, or when the buyer opened the ending."""
    with transaction() as db:
        row = rows.volume_by_token(db, token)
        if row is None:
            raise Problem("unknown_link", 404)
        if not row.unlocked_at and not rows.both_finished(db, row.gift_id):
            raise Problem("ending_closed", 423)
        return Together.model_validate(rows.whole_gift(db, row.gift_id))


def _owned(db: Any, token: str) -> Any:
    row = rows.gift_by_owner(db, token)
    if row is None:
        raise Problem("unknown_link", 404)
    return row


def gift_status(token: str) -> GiftStatus:
    with transaction() as db:
        row = _owned(db, token)
        progress = [Progress.model_validate(dict(p._mapping)) for p in rows.progress_of(db, row.id)]
    return GiftStatus(
        story=StoryCard.model_validate(row.card),
        names=row.names,
        created_at=row.created_at,
        expires_at=row.expires_at,
        unlocked=row.unlocked_at is not None,
        progress=progress,
    )


def open_ending(token: str) -> GiftStatus:
    with transaction() as db:
        rows.unlock(db, _owned(db, token).id)
    return gift_status(token)


def replace_link(token: str, side: Side) -> str:
    fresh = new_token()
    with transaction() as db:
        rows.rotate(db, _owned(db, token).id, side, fresh)
    return fresh


def delete_gift(token: str) -> None:
    with transaction() as db:
        rows.remove(db, _owned(db, token).id)
