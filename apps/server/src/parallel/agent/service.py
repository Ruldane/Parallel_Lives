"""Use cases of the in-app agent. Nothing is written until the user asks for it."""

from typing import Any, Literal

from pydantic import Field
from sqlalchemy import func

from ..domain.document import Personal, Strict
from ..domain.draft import Draft, Notes
from ..errors import Problem
from ..settings import settings
from ..store import stories as rows
from ..store.db import new_token, transaction
from ..stories.service import StoryView, view

EngineId = Literal["anthropic", "claude-code", "rehearsal"]


class EngineState(Strict):
    id: EngineId
    ready: bool
    model: str


class Commission(Strict):
    prompt: Notes
    personal: Personal
    engine: EngineId
    budget_usd: float = Field(default=1.5, ge=0.5, le=5)


class CallView(Strict):
    name: str
    state: Literal["sent", "done", "failed", "uncertain"]
    input_tokens: int = 0
    output_tokens: int = 0
    cost_usd: float = 0


class JobView(Strict):
    engine: EngineId
    status: Literal["queued", "running", "done", "failed", "interrupted"]
    error: str | None
    budget_usd: float
    spent_usd: float
    calls: list[CallView]


class StoryPage(StoryView):
    job: JobView | None


def list_engines() -> list[EngineState]:
    """An engine that has not reported for 45 seconds is absent: the worker is off."""
    with transaction() as db:
        return [EngineState(id=e.id, ready=e.ready, model=e.model) for e in rows.live_engines(db)]


def _require(engine: str) -> None:
    if not any(e.id == engine and e.ready for e in list_engines()):
        raise Problem("engine_unavailable", 409)


def commission(request: Commission) -> str:
    _require(request.engine)
    key = new_token()
    draft = Draft(prompt=request.prompt, personal=request.personal)
    with transaction() as db:
        story_id = rows.insert_story(db, settings().story_days, key, draft)
        rows.queue_job(db, story_id, request.engine, request.budget_usd)
    return key


def relaunch(key: str) -> None:
    """The user restarts a stopped job. Pieces already written are kept."""
    with transaction() as db:
        row = rows.story_by_key(db, key)
        job = rows.job_of(db, row.id, lock=True) if row else None
        if row is None or job is None:
            raise Problem("unknown_story", 404)
        if job.status not in ("failed", "interrupted"):
            raise Problem("agent_is_writing", 409)
        _require(job.engine)
        rows.set_job(db, row.id, status="queued", error=None, queued_at=func.now())


def _job(job: Any) -> JobView:
    calls = [CallView.model_validate(call) for call in job.calls]
    return JobView(
        engine=job.engine,
        status=job.status,
        error=job.error,
        budget_usd=float(job.budget_usd),
        spent_usd=round(sum(call.cost_usd for call in calls), 4),
        calls=calls,
    )


def story_page(key: str) -> StoryPage:
    page = view(key)
    with transaction() as db:
        row = rows.story_by_key(db, key)
        job = rows.job_of(db, row.id) if row else None
    return StoryPage(**page.model_dump(), job=_job(job) if job else None)
