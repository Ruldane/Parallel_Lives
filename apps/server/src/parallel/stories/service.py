"""Use cases of a story being written. The MCP server and the writing agent both go through here."""

from collections.abc import Iterator
from contextlib import contextmanager
from typing import Any

from sqlalchemy import Connection

from ..domain.canon import Finding, check
from ..domain.document import Block, Personal, Side, Story, Strict
from ..domain.draft import Draft, Packet, Plan, Step, WrittenScene, assemble, findings, packet, plan_findings
from ..errors import Problem
from ..settings import settings
from ..store import stories as rows
from ..store.db import new_token, transaction

BUSY = ("queued", "running")


class Review(Strict):
    """The deterministic verdict returned after every submission."""

    accepted: bool
    next_step: Step
    findings: list[Finding]


class StoryView(Strict):
    next_step: Step
    published: bool
    personal: Personal
    prompt: str
    findings: list[Finding]
    story: Story | None


def start(prompt: str, personal: Personal) -> str:
    key = new_token()
    with transaction() as db:
        rows.insert_story(db, settings().story_days, key, Draft(prompt=prompt, personal=personal))
    return key


def _row(db: Connection, key: str, lock: bool = False) -> Any:
    row = rows.story_by_key(db, key, lock)
    if row is None:
        raise Problem("unknown_story", 404)
    return row


@contextmanager
def _editing(key: str) -> Iterator[tuple[Connection, Any, Draft]]:
    """Lock the story. A published story and a story held by the agent cannot change."""
    with transaction() as db:
        row = _row(db, key, lock=True)
        job = rows.job_of(db, row.id)
        if row.document is not None:
            raise Problem("already_published", 409)
        if job is not None and job.status in BUSY:
            raise Problem("agent_is_writing", 409)
        yield db, row, Draft.model_validate(row.draft)


def review(draft: Draft, side: Side | None = None) -> Review:
    found = [f for f in findings(draft) if side is None or f.side in (side, None)]
    return Review(accepted=not found, next_step=draft.next_step(), findings=found)


def submit_plan(key: str, plan: Plan) -> Review:
    """A plan that leaks is not stored. A new plan restarts the writing."""
    with _editing(key) as (db, row, draft):
        found = plan_findings(plan, draft.personal)
        if found:
            return Review(accepted=False, next_step="plan", findings=found)
        fresh = Draft(prompt=draft.prompt, personal=draft.personal, plan=plan)
        rows.save_draft(db, row.id, fresh)
        return review(fresh)


def _planned(draft: Draft) -> Plan:
    if draft.plan is None:
        raise Problem("plan_missing", 409)
    return draft.plan


def writing_packet(key: str, side: Side) -> Packet:
    with transaction() as db:
        draft = Draft.model_validate(_row(db, key).draft)
    return packet(_planned(draft), draft.personal, side)


def with_scenes(draft: Draft, side: Side, scenes: list[WrittenScene]) -> Draft:
    if len(scenes) != len(_planned(draft).beats):
        raise Problem("wrong_scene_count", 422)
    return draft.model_copy(update={side: scenes})


def submit_volume(key: str, side: Side, scenes: list[WrittenScene]) -> Review:
    with _editing(key) as (db, row, draft):
        draft = with_scenes(draft, side, scenes)
        rows.save_draft(db, row.id, draft)
        return review(draft, side)


def submit_coda(key: str, blocks: list[Block]) -> Review:
    with _editing(key) as (db, row, draft):
        _planned(draft)
        draft = draft.model_copy(update={"coda": blocks})
        rows.save_draft(db, row.id, draft)
        return review(draft)


def view(key: str) -> StoryView:
    with transaction() as db:
        row = _row(db, key)
    draft = Draft.model_validate(row.draft)
    return StoryView(
        next_step=draft.next_step(),
        published=row.document is not None,
        personal=draft.personal,
        prompt=draft.prompt,
        findings=findings(draft),
        story=Story.model_validate(row.document) if row.document else None,
    )


def finished_story(draft: Draft) -> Story:
    """The only door to publication: every part written, no finding left."""
    if draft.next_step() != "review":
        raise Problem("story_incomplete", 409, draft.next_step())
    story = assemble(draft)
    remaining = check(story, draft.personal) + plan_findings(_planned(draft), draft.personal)
    if remaining:
        raise Problem("findings_remain", 409, [f.model_dump() for f in remaining])
    return story


def publish(key: str) -> Story:
    with _editing(key) as (db, row, draft):
        story = finished_story(draft)
        rows.save_document(db, row.id, story)
        return story


def delete(key: str) -> None:
    with transaction() as db:
        rows.remove_story(db, _row(db, key).id)
