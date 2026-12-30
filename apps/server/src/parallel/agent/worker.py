"""The only process that talks to a model. It takes one job at a time from PostgreSQL."""

import logging
import time
from typing import Any
from uuid import UUID

from sqlalchemy import func

from ..store import stories as rows
from ..store.db import transaction
from ..stories.service import finished_story
from .engines import BUILDERS, announce
from .pipeline import Meter, advance
from .writer import Writer, WriterError

log = logging.getLogger("parallel.worker")
IDLE_SECONDS = 2.0


def _save_calls(story_id: UUID, calls: list[dict[str, Any]]) -> None:
    with transaction() as db:
        rows.set_job(db, story_id, calls=calls, lease_until=func.now() + rows.LEASE)


def write_story(job: Any, writer: Writer) -> None:
    """Every piece is saved as soon as it exists, so a relaunch never pays for it twice."""
    story_id: UUID = job.story_id
    meter = Meter(float(job.budget_usd), list(job.calls), lambda calls: _save_calls(story_id, calls))
    with transaction() as db:
        draft = rows.draft_of(db, story_id)
    while (following := advance(draft, writer, meter)) is not None:
        draft = following
        with transaction() as db:
            rows.save_draft(db, story_id, draft)
    with transaction() as db:
        rows.save_document(db, story_id, finished_story(draft))
        rows.set_job(db, story_id, status="done", error=None)


def _fail(story_id: UUID, code: str, uncertain: bool) -> None:
    with transaction() as db:
        rows.set_job(db, story_id, status="interrupted" if uncertain else "failed", error=code)


def run_one(ready: list[str]) -> bool:
    with transaction() as db:
        rows.expire_leases(db)
        job = rows.claim_job(db, ready)
    if job is None:
        return False
    try:
        write_story(job, BUILDERS[job.engine]())
    except WriterError as error:
        _fail(job.story_id, error.code, error.uncertain)
    except Exception:
        # The traceback names the code path. Story text and reader details are never logged.
        log.error("job %s stopped", job.story_id, exc_info=False)
        _fail(job.story_id, "internal", uncertain=True)
    return True


def main() -> None:
    logging.basicConfig(level=logging.INFO)
    announced, ready = 0.0, list[str]()
    while True:
        if time.monotonic() - announced > 15 or not announced:
            ready, announced = announce(), time.monotonic()
        if not run_one(ready):
            time.sleep(IDLE_SECONDS)


if __name__ == "__main__":
    main()
